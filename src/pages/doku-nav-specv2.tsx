import React, { useState, useEffect, useRef } from "react";
import { createPortal } from "react-dom";
import {
  Star,
  ChevronRight,
  ChevronsUpDown,
  Check,
  Search,
  ChevronDown,
  GripVertical,
  Zap,
  CreditCard,
  Send,
  Wallet,
  Layers,
  Home,
  FileText,
  CreditCard as BalanceIcon,
  Users,
  Settings,
  Circle
} from "lucide-react";

// ─── types ───────────────────────────────────────────────────────────────────
interface MenuItem {
  id: string;
  label: string;
  icon?: any;
  subItems?: MenuItem[];
  category?: string;
  badge?: number;
}

interface BusinessEntity {
  id: string;
  name: string;
  brn: string;
  logo?: string;
}

// ─── constants ─────────────────────────────────────────────────────────────────
const MOCK_BUSINESSES: BusinessEntity[] = [
  { id: "1", name: "Kain Tenun Jakarta", brn: "BRN-0206-172137" },
  { id: "2", name: "Batik Solo Official", brn: "BRN-0206-172138" },
];

const SIDEBAR_MENU: { category: string; items: MenuItem[] }[] = [
  {
    category: "Menu",
    items: [
      { id: "home", label: "Home", icon: <Home size={16} /> },
      {
        id: "reports", label: "Reports", icon: <FileText size={16} />, subItems: [
          { id: "transactions", label: "Transactions" },
          { id: "settlements", label: "Settlements" },
        ]
      },
      { id: "balances", label: "Balances", icon: <BalanceIcon size={16} /> },
      { id: "customers", label: "Customers", icon: <Users size={16} /> },
      { id: "developer", label: "Developer", icon: <Circle size={16} />, badge: 3 },
      { id: "settings", label: "Settings", icon: <Settings size={16} /> },
    ]
  },
  {
    category: "No Code Payment",
    items: [
      {
        id: "payment-link", label: "Payment Link", icon: <Zap size={16} />, subItems: [
          { id: "pl-create", label: "Create Link" },
          { id: "pl-list", label: "All Links" },
          { id: "pl-settings", label: "Settings" },
        ]
      },
      { id: "digital-catalog", label: "Digital Catalog", icon: <Layers size={16} /> },
      { id: "virtual-terminal", label: "Virtual Terminal", icon: <CreditCard size={16} /> },
    ]
  },
  {
    category: "Subscription and Billing",
    items: [
      { id: "plans", label: "Plans", icon: <CreditCard size={16} /> },
      { id: "invoices", label: "Invoices", icon: <FileText size={16} /> },
      { id: "subscribers", label: "Subscribers", icon: <Users size={16} /> },
    ]
  }
];

const TABS = ["Overview", "Anatomy", "States", "Behavior", "Tokens", "Figma Guide", "Responsive"];

const IC = {
  home: <><path d="M2 7l6-5 6 5v7a1 1 0 01-1 1H9v-4H7v4H3a1 1 0 01-1-1V7z" stroke="currentColor" strokeWidth="1.5" strokeLinejoin="round" /></>,
  reports: <><rect x="2" y="2" width="12" height="12" rx="1.5" stroke="currentColor" strokeWidth="1.5" /><path d="M5 6h6M5 9h4" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" /></>,
  balances: <><rect x="1.5" y="4" width="13" height="9" rx="1.5" stroke="currentColor" strokeWidth="1.5" /><path d="M1.5 7h13" stroke="currentColor" strokeWidth="1.5" /></>,
  customers: <><circle cx="8" cy="6" r="2.5" stroke="currentColor" strokeWidth="1.5" /><path d="M2.5 14c0-3 2.5-5 5.5-5s5.5 2 5.5 5" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" /></>,
  developer: <><path d="M4 5L2 8l2 3M12 5l2 3-2 3" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" /><path d="M9 4l-2 8" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" /></>,
  settings: <><circle cx="8" cy="8" r="2" stroke="currentColor" strokeWidth="1.5" /><path d="M8 2v1M8 13v1M2 8h1M13 8h1M3.5 3.5l.7.7M11.8 11.8l.7.7M3.5 12.5l.7-.7M11.8 4.2l.7-.7" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" /></>,
  dsystem: <><circle cx="8" cy="8" r="3" stroke="currentColor" strokeWidth="1.5" /><circle cx="8" cy="8" r="6.5" stroke="currentColor" strokeWidth="1.5" strokeDasharray="2 2" /></>,
  nocode: <><path d="M2 5l4 3-4 3" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" /><path d="M9 11h5" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" /></>,
  link: <><path d="M6.5 9.5a3.5 3.5 0 005 0l2-2a3.5 3.5 0 00-5-5l-1 1" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" /><path d="M9.5 6.5a3.5 3.5 0 00-5 0l-2 2a3.5 3.5 0 005 5l1-1" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" /></>,
  catalog: <><rect x="2" y="2" width="5" height="5" rx="1" stroke="currentColor" strokeWidth="1.5" /><rect x="9" y="2" width="5" height="5" rx="1" stroke="currentColor" strokeWidth="1.5" /><rect x="2" y="9" width="5" height="5" rx="1" stroke="currentColor" strokeWidth="1.5" /><rect x="9" y="9" width="5" height="5" rx="1" stroke="currentColor" strokeWidth="1.5" /></>,
  terminal: <><rect x="2" y="3" width="12" height="10" rx="1.5" stroke="currentColor" strokeWidth="1.5" /><path d="M5 8l2 2-2 2M9 12h2" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" /></>,
  billing: <><rect x="2" y="3" width="12" height="10" rx="1.5" stroke="currentColor" strokeWidth="1.5" /><path d="M2 7h12" stroke="currentColor" strokeWidth="1.5" /><path d="M6 10.5h4" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" /></>,
  wallet: <><rect x="2" y="4" width="12" height="9" rx="1.5" stroke="currentColor" strokeWidth="1.5" /><rect x="10" y="7.5" width="3.5" height="2.5" rx="1" stroke="currentColor" strokeWidth="1.3" /><path d="M2 7h12" stroke="currentColor" strokeWidth="1.3" /></>,
  explore: <><path d="M8 2a6 6 0 100 12A6 6 0 008 2z" stroke="currentColor" strokeWidth="1.5" /><path d="M10.5 5.5l-2 4-4 2 2-4 4-2z" stroke="currentColor" strokeWidth="1.3" strokeLinejoin="round" /></>,
  warning: <><path d="M8 2L15 14H1L8 2z" stroke="currentColor" strokeWidth="1.5" strokeLinejoin="round" /><path d="M8 6v4M8 11.5h.01" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" /></>,
  chevD: <path d="M4 6l4 4 4-4" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />,
  chevR: <path d="M6 4l4 4-4 4" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />,
  chevUD: <><path d="M4 5l4-3 4 3" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round" /><path d="M4 11l4 3 4-3" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round" /></>,
  star: <path d="M8 2l1.5 3.5L13 6l-2.5 2.5.5 3.5L8 10.5 5 12l.5-3.5L3 6l3.5-.5L8 2z" stroke="currentColor" strokeWidth="1.4" strokeLinejoin="round" />,
  starFill: <path d="M8 2l1.5 3.5L13 6l-2.5 2.5.5 3.5L8 10.5 5 12l.5-3.5L3 6l3.5-.5L8 2z" stroke="currentColor" strokeWidth="1.4" strokeLinejoin="round" fill="currentColor" />,
  drag: <><circle cx="6" cy="5" r="0.8" fill="currentColor" /><circle cx="10" cy="5" r="0.8" fill="currentColor" /><circle cx="6" cy="8" r="0.8" fill="currentColor" /><circle cx="10" cy="8" r="0.8" fill="currentColor" /><circle cx="6" cy="11" r="0.8" fill="currentColor" /><circle cx="10" cy="11" r="0.8" fill="currentColor" /></>,
  layers: <><path d="M8 2L2 5.5l6 3.5 6-3.5L8 2z" stroke="currentColor" strokeWidth="1.5" strokeLinejoin="round" /><path d="M2 9.5l6 3.5 6-3.5" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" /></>,
};

function mkT(dark) {
  return dark ? {
    bg: "#111116", bgHover: "#1C1C24",
    border: "#2C2C36", divider: "#242430",
    textPrimary: "#F0F0F2", textActive: "#F76B68", textSecondary: "#8E8E9A",
    textTertiary: "#4A4A58", sectionLabel: "#5A5A6A",
    iconDefault: "#6E6E7C", iconActive: "#F76B68",
    badgeBg: "#B91C1C", badgeText: "#fff",
    favActive: "#F5A800",
    exploreAccent: "#E1251B",
    productBg: "#1A1A24", productBorder: "#2C2C36",
  } : {
    bg: "#F8F9FA", bgHover: "rgba(0, 0, 0, 0.05)",
    border: "#E4E5E9", divider: "#E4E5E9",
    textPrimary: "#3F464F", textActive: "#E1251B", textSecondary: "#6A6A6A",
    textTertiary: "#ABB4C0", sectionLabel: "#7A7A7A",
    iconDefault: "#69707A", iconActive: "#E1251B",
    badgeBg: "#E1251B", badgeText: "#fff",
    favActive: "#F5A800",
    exploreAccent: "#E1251B",
    productBg: "#FFFFFF", productBorder: "#DCDCE4",
  };
}

// ── UI primitives ─────────────────────────────────────────────────────────────
function Sec({ title, children }) {
  return (
    <div style={{ marginBottom: 32 }}>
      <div style={{ fontSize: 14, fontWeight: 700, marginBottom: 12, paddingBottom: 8, borderBottom: "1px solid #E2E2E6" }}>{title}</div>
      {children}
    </div>
  );
}
function InfoBox({ title, children, color = "#FFF8E6", border = "#F5C842", text = "#5C3D00" }) {
  return (
    <div style={{ backgroundColor: color, border: `1px solid ${border}`, borderRadius: 8, padding: 16, marginBottom: 20 }}>
      {title && <div style={{ fontWeight: 700, fontSize: 13, color: text, marginBottom: 8 }}>{title}</div>}
      <div style={{ fontSize: 13, color: text, lineHeight: 1.7 }}>{children}</div>
    </div>
  );
}
function Chip({ label, active, onClick }) {
  return (
    <button onClick={onClick} style={{ padding: "5px 12px", fontSize: 12, fontWeight: 500, border: `1px solid ${active ? "#E1251B" : "#E2E2E6"}`, borderRadius: 6, background: active ? "#FFF0F0" : "#fff", color: active ? "#E1251B" : "#52525E", cursor: "pointer", fontFamily: "Inter,sans-serif" }}>
      {label}
    </button>
  );
}
function Tbl({ headers, rows, mono = [] }) {
  return (
    <div style={{ overflowX: "auto", marginBottom: 16 }}>
      <table style={{ width: "100%", borderCollapse: "collapse", fontSize: 12, fontFamily: "Inter,sans-serif" }}>
        <thead>
          <tr style={{ backgroundColor: "#F7F7F8" }}>
            {headers.map(h => <th key={h} style={{ padding: "8px 12px", textAlign: "left", fontWeight: 600, color: "#52525E", borderBottom: "1px solid #E2E2E6", whiteSpace: "nowrap" }}>{h}</th>)}
          </tr>
        </thead>
        <tbody>
          {rows.map((r, i) => (
            <tr key={i} style={{ borderBottom: "1px solid #F0F0F2" }}>
              {r.map((c, j) => <td key={j} style={{ padding: "8px 12px", color: "#09090D", fontFamily: mono.includes(j) ? "monospace" : "Inter,sans-serif", fontSize: mono.includes(j) ? 11 : 12 }}>{c}</td>)}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
function Code({ text }) {
  return <pre style={{ backgroundColor: "#09090D", color: "#E2E2E6", borderRadius: 8, padding: 16, fontSize: 11, overflowX: "auto", fontFamily: "monospace", lineHeight: 1.7, margin: 0 }}>{text}</pre>;
}

// ── NavItem (Replicated from Sidebar.tsx) ──────────────────────────────────
interface NavItemProps {
  item: MenuItem;
  isFavSection?: boolean;
  collapsed: boolean;
  favorites: MenuItem[];
  onToggleFavorite: (item: MenuItem) => void;
  expandedItems: string[];
  onToggleExpand: (id: string) => void;
  activeId: string;
  onNavigate: (id: string) => void;
  level?: number;
  T: any;
  isProductSection?: boolean;
}

const NavItem: React.FC<NavItemProps> = ({
  item,
  isFavSection = false,
  collapsed,
  favorites,
  onToggleFavorite,
  expandedItems,
  onToggleExpand,
  activeId,
  onNavigate,
  level = 0,
  T,
  isProductSection = false
}) => {
  const [showTooltip, setShowTooltip] = useState(false);
  const [tooltipPos, setTooltipPos] = useState({ top: 0, left: 0 });
  const [isHovered, setIsHovered] = useState(false);

  const hasSubItems = item.subItems && item.subItems.length > 0;
  const isExpanded = expandedItems.includes(item.id);
  const isPinned = favorites.some((f: any) => f.id === item.id);
  const isActive = activeId === item.id;

  const isChildActive = (items?: any[]): boolean => {
    if (!items) return false;
    return items.some(sub => sub.id === activeId || isChildActive(sub.subItems));
  };

  const isParentActive = hasSubItems && isChildActive(item.subItems);
  const isEffectiveActive = isActive || (collapsed && isParentActive);

  const handleClick = (e: React.MouseEvent) => {
    e.stopPropagation();
    if (hasSubItems) {
      if (collapsed) return;
      onToggleExpand(item.id);
    } else {
      onNavigate(item.id);
    }
  };

  const handleMouseEnter = (e: React.MouseEvent<HTMLDivElement>) => {
    setIsHovered(true);
    if (collapsed) {
      const rect = e.currentTarget.getBoundingClientRect();
      setTooltipPos({
        top: rect.top + (rect.height / 2),
        left: rect.right + 10
      });
      setShowTooltip(true);
    }
  };

  const handleMouseLeave = () => {
    setIsHovered(false);
    setShowTooltip(false);
  };

  const showBlockStyle = !collapsed && isExpanded && hasSubItems && isProductSection;

  return (
    <div
      style={{
        width: "100%",
        transition: "all 300ms",
        backgroundColor: showBlockStyle ? T.productBg : "transparent",
        borderRadius: showBlockStyle ? 10 : 0,
        margin: showBlockStyle ? "8px 0" : "0",
        boxShadow: showBlockStyle ? "0 1px 4px rgba(0,0,0,0.05)" : "none",
        overflow: "hidden"
      }}
    >
      <div
        onClick={handleClick}
        onMouseEnter={handleMouseEnter}
        onMouseLeave={handleMouseLeave}
        style={{
          display: "flex",
          alignItems: "center",
          width: "100%",
          transition: "all 200ms",
          position: "relative",
          height: 32,
          flexDirection: "row",
          justifyContent: collapsed ? "center" : "flex-start",
          cursor: "pointer",
          padding: collapsed ? "0 8px" : "0 12px",
          backgroundColor: (isEffectiveActive && !showBlockStyle)
            ? "#FFEFEE"
            : (showBlockStyle ? "rgba(249, 250, 251, 0.5)" : (showTooltip ? T.bgHover : "transparent")),
          borderRadius: showBlockStyle ? "10px 10px 0 0" : 4,
        }}
      >
        <div style={{
          display: "flex",
          alignItems: "center",
          width: "100%",
          justifyContent: collapsed ? "center" : "flex-start",
          paddingLeft: (!collapsed && level > 0) ? (isProductSection ? (level - 1) * 28 : level * 28) : 0
        }}>
          {!collapsed && isFavSection && (
            <div style={{ marginRight: 12, color: T.textTertiary, flexShrink: 0, cursor: "grab" }}>
              <GripVertical size={14} />
            </div>
          )}

          {(item.icon || level === 0) && (!isFavSection || collapsed) && (!isProductSection || level < 2) && (
            <div style={{
              marginRight: collapsed ? 0 : 12,
              color: (collapsed && isFavSection) ? T.favActive : (isEffectiveActive || (showBlockStyle && level === 0) ? T.textActive : T.iconDefault),
              flexShrink: 0,
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              width: 16
            }}>
              {(collapsed && isFavSection) ? <Star size={16} fill="currentColor" /> : item.icon}
            </div>
          )}

          {!collapsed && (
            <span style={{
              fontSize: 13,
              lineHeight: "18px",
              overflow: "hidden",
              textOverflow: "ellipsis",
              whiteSpace: "nowrap",
              flex: 1,
              paddingLeft: 0,
              color: (isActive || (showBlockStyle && level === 0)) ? T.textActive : T.textPrimary,
              fontWeight: (isActive || (showBlockStyle && level === 0)) ? 600 : 400,
              fontFamily: "Inter, sans-serif"
            }}>
              {item.label}
            </span>
          )}

          {!collapsed && hasSubItems && (
            <ChevronDown
              size={14}
              style={{
                color: T.iconDefault,
                transition: "transform 300ms",
                transform: isExpanded ? "rotate(180deg)" : "rotate(0deg)"
              }}
            />
          )}

          {!collapsed && !hasSubItems && (
            (isFavSection || !isPinned) && (
              <button
                onClick={(e) => {
                  e.stopPropagation();
                  onToggleFavorite(item);
                }}
                style={{
                  marginLeft: "auto",
                  padding: 2,
                  background: "none",
                  border: "none",
                  cursor: "pointer",
                  display: "flex",
                  alignItems: "center",
                  opacity: (isFavSection || isHovered) ? 1 : 0,
                  color: (isFavSection || isPinned) ? T.favActive : T.iconDefault,
                  transition: "opacity 150ms"
                }}
              >
                <Star
                  size={12}
                  fill={(isFavSection || isPinned) ? "currentColor" : "none"}
                />
              </button>
            )
          )}
        </div>
      </div>

      {collapsed && showTooltip && createPortal(
        <div
          style={{
            position: "fixed",
            zIndex: 100,
            backgroundColor: "#18181E",
            color: "#fff",
            fontSize: 12,
            padding: "6px 10px",
            borderRadius: 6,
            pointerEvents: "none",
            whiteSpace: "nowrap",
            boxShadow: "0 4px 12px rgba(0,0,0,0.2)",
            top: tooltipPos.top,
            left: tooltipPos.left,
            transform: 'translateY(-50%)',
            fontFamily: "Inter, sans-serif"
          }}
        >
          {item.label}
        </div>,
        document.body
      )}

      {!collapsed && isExpanded && hasSubItems && (
        <div style={{ display: "flex", flexDirection: "column", width: "100%", position: "relative", backgroundColor: showBlockStyle ? "#fff" : "transparent", padding: showBlockStyle ? "4px 0" : "0" }}>
          {item.subItems.map((subItem: any) => (
            <NavItem
              key={subItem.id}
              item={subItem}
              isFavSection={isFavSection}
              collapsed={collapsed}
              favorites={favorites}
              onToggleFavorite={onToggleFavorite}
              expandedItems={expandedItems}
              onToggleExpand={onToggleExpand}
              activeId={activeId}
              onNavigate={onNavigate}
              level={level + 1}
              T={T}
              isProductSection={isProductSection}
            />
          ))}
        </div>
      )}
    </div>
  );
};

// ── Sidebar (Replicated from Sidebar.tsx) ──────────────────────────────────
function Sidebar({ collapsed, dark, activePage, onNavigate }: { collapsed: boolean, dark: boolean, activePage: string, onNavigate: (id: string) => void }) {
  const T = mkT(dark);

  const [favorites, setFavorites] = useState<MenuItem[]>(() => {
    const saved = typeof window !== 'undefined' ? localStorage.getItem('doku_favorites_v2') : null;
    return saved ? JSON.parse(saved) : [];
  });

  const [isBizMenuOpen, setIsBizMenuOpen] = useState(false);
  const [expandedItems, setExpandedItems] = useState<string[]>(['section-0']);
  const [selectedBusiness, setSelectedBusiness] = useState(MOCK_BUSINESSES[0]);

  useEffect(() => {
    localStorage.setItem('doku_favorites_v2', JSON.stringify(favorites));
  }, [favorites]);

  const getCategoryIcon = (category: string) => {
    switch (category) {
      case 'No Code Payment': return <Zap size={16} />;
      case 'Subscription and Billing': return <CreditCard size={16} />;
      case 'Transfer Service': return <Send size={16} />;
      case 'Wallet as a Service': return <Wallet size={16} />;
      default: return <Layers size={16} />;
    }
  };

  const toggleFavorite = (item: MenuItem) => {
    if (favorites.find(f => f.id === item.id)) {
      setFavorites(favorites.filter(f => f.id !== item.id));
    } else {
      const { icon, ...itemToSave } = item;
      setFavorites([...favorites, itemToSave as MenuItem]);
    }
  };

  const toggleExpand = (id: string) => {
    setExpandedItems(prev => {
      const isProductSection = id.startsWith('section-');
      if (isProductSection) {
        const alreadyExpanded = prev.includes(id);
        const filtered = prev.filter(item => !item.startsWith('section-'));
        return alreadyExpanded ? filtered : [...filtered, id];
      }
      return prev.includes(id) ? prev.filter(item => item !== id) : [...prev, id];
    });
  };

  const handleDragStart = (e: React.DragEvent, index: number) => {
    e.dataTransfer.setData('text/plain', index.toString());
    e.dataTransfer.effectAllowed = 'move';
  };

  const handleDragOver = (e: React.DragEvent) => {
    e.preventDefault();
    e.dataTransfer.dropEffect = 'move';
  };

  const handleDrop = (e: React.DragEvent, dropIndex: number) => {
    e.preventDefault();
    const dragIndexStr = e.dataTransfer.getData('text/plain');
    if (!dragIndexStr) return;
    const dragIndex = parseInt(dragIndexStr, 10);
    if (dragIndex === dropIndex) return;
    const newFavorites = [...favorites];
    const [draggedItem] = newFavorites.splice(dragIndex, 1);
    newFavorites.splice(dropIndex, 0, draggedItem);
    setFavorites(newFavorites);
  };

  return (
    <aside
      style={{
        height: "100%",
        backgroundColor: T.bg,
        display: "flex",
        flexDirection: "column",
        transition: "all 300ms",
        width: collapsed ? 64 : 256,
        alignItems: collapsed ? "center" : "flex-start",
        borderRight: `1px solid ${T.border}`,
        fontFamily: "Inter, sans-serif"
      }}
    >
      <div style={{ width: "100%", position: "relative", height: 60, flexShrink: 0 }}>
        <button
          onClick={() => setIsBizMenuOpen(!isBizMenuOpen)}
          style={{
            width: "100%",
            height: "100%",
            display: "flex",
            alignItems: "center",
            justifyContent: collapsed ? "center" : "flex-start",
            padding: collapsed ? 0 : "0 16px",
            gap: 8,
            backgroundColor: "transparent",
            border: "none",
            cursor: "pointer",
            transition: "colors 200ms",
            borderBottom: `1px solid ${T.border}`
          }}
          onMouseEnter={(e) => (e.currentTarget.style.backgroundColor = T.bgHover)}
          onMouseLeave={(e) => (e.currentTarget.style.backgroundColor = "transparent")}
        >
          <div style={{ backgroundColor: "#032362", height: 32, width: 32, borderRadius: 6, flexShrink: 0 }}></div>
          {!collapsed && (
            <div style={{ display: "flex", flexDirection: "column", alignItems: "flex-start", gap: 2, overflow: "hidden", flex: 1 }}>
              <div style={{ color: T.textPrimary, fontSize: 12, fontWeight: 600, lineHeight: "16px", overflow: "hidden", textOverflow: "ellipsis", whiteSpace: "nowrap", width: "100%", textAlign: "left" }}>
                {selectedBusiness.name}
              </div>
              <div style={{ color: T.textSecondary, fontSize: 10, fontWeight: 400, lineHeight: "14px", overflow: "hidden", textOverflow: "ellipsis", whiteSpace: "nowrap", width: "100%", textAlign: "left" }}>
                {selectedBusiness.brn}
              </div>
            </div>
          )}
          {!collapsed && <ChevronsUpDown size={16} style={{ color: T.iconDefault, flexShrink: 0 }} />}
        </button>

        {isBizMenuOpen && (
          <div style={{
            position: "absolute",
            top: "100%",
            left: collapsed ? "100%" : 8,
            marginLeft: collapsed ? 8 : 0,
            width: 240,
            backgroundColor: "#fff",
            borderRadius: 12,
            boxShadow: "0 10px 15px -3px rgba(0, 0, 0, 0.1), 0 4px 6px -2px rgba(0, 0, 0, 0.05)",
            border: "1px solid #f3f4f6",
            padding: 8,
            zIndex: 50
          }}>
            <div style={{ padding: "8px 8px" }}>
              <div style={{ position: "relative" }}>
                <Search size={14} style={{ position: "absolute", left: 10, top: 10, color: "#9ca3af" }} />
                <input
                  autoFocus
                  placeholder="Find merchant..."
                  style={{
                    width: "100%",
                    backgroundColor: "#f9fafb",
                    border: "1px solid #e5e7eb",
                    borderRadius: 6,
                    paddingLeft: 32,
                    paddingRight: 12,
                    paddingTop: 6,
                    paddingBottom: 6,
                    fontSize: 14,
                    outline: "none"
                  }}
                />
              </div>
            </div>
            <div style={{ height: 1, backgroundColor: "#f3f4f6", margin: "4px 0" }}></div>
            <div style={{ maxHeight: 240, overflowY: "auto" }}>
              {MOCK_BUSINESSES.map(biz => (
                <div
                  key={biz.id}
                  onClick={() => { setSelectedBusiness(biz); setIsBizMenuOpen(false); }}
                  style={{
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "space-between",
                    padding: "8px 12px",
                    borderRadius: 8,
                    cursor: "pointer",
                    backgroundColor: selectedBusiness.id === biz.id ? "#FFEFEE" : "transparent"
                  }}
                  onMouseEnter={(e) => (e.currentTarget.style.backgroundColor = selectedBusiness.id === biz.id ? "#FFEFEE" : "#f9fafb")}
                  onMouseLeave={(e) => (e.currentTarget.style.backgroundColor = selectedBusiness.id === biz.id ? "#FFEFEE" : "transparent")}
                >
                  <div style={{ flex: 1, overflow: "hidden" }}>
                    <div style={{ fontSize: 14, fontWeight: 500, color: "#111827", overflow: "hidden", textOverflow: "ellipsis", whiteSpace: "nowrap" }}>{biz.name}</div>
                    <div style={{ fontSize: 12, color: "#6b7280", fontFamily: "monospace", overflow: "hidden", textOverflow: "ellipsis", whiteSpace: "nowrap", maxWidth: 100 }}>{biz.brn}</div>
                  </div>
                  {selectedBusiness.id === biz.id && <Check size={16} style={{ color: "#E1251B", flexShrink: 0, marginLeft: 8 }} />}
                </div>
              ))}
            </div>
          </div>
        )}
      </div>

      <div style={{ flex: 1, overflowY: "auto", width: "100%", padding: "8px 8px", display: "flex", flexDirection: "column", gap: 2 }}>
        <div style={{ display: "flex", flexDirection: "column" }}>
          {SIDEBAR_MENU[0].items.map(item => (
            <NavItem
              key={item.id}
              item={item}
              collapsed={collapsed}
              favorites={favorites}
              onToggleFavorite={toggleFavorite}
              expandedItems={expandedItems}
              onToggleExpand={toggleExpand}
              onNavigate={onNavigate}
              T={T}
              isProductSection={false}
            />
          ))}
        </div>

        <div style={{ display: "flex", flexDirection: "column", marginTop: 16 }}>
          {!collapsed && (
            <div style={{ padding: "0 12px", marginBottom: 4, color: T.sectionLabel, fontSize: 10, fontWeight: 700, textTransform: "uppercase", letterSpacing: "0.05em", opacity: 0.8 }}>
              Favorites
            </div>
          )}
          {favorites.length === 0 ? (
            !collapsed && (
              <div style={{ display: "flex", flexDirection: "column", alignItems: "flex-start", width: "100%", padding: "6px 12px", borderRadius: 6, border: "1px dashed #ABB4C0", backgroundColor: "#F2F4F7", opacity: 0.6 }}>
                <p style={{ fontSize: 10, color: T.textSecondary, lineHeight: "14px", fontWeight: 400, margin: 0 }}>
                  Click <Star size={10} style={{ display: "inline", marginBottom: 2 }} /> icon to pin menus
                </p>
              </div>
            )
          ) : (
            <div style={{ display: "flex", flexDirection: "column" }}>
              {favorites.map((item, index) => (
                <div
                  key={`fav-${item.id}`}
                  draggable={!collapsed}
                  onDragStart={(e) => handleDragStart(e, index)}
                  onDragOver={handleDragOver}
                  onDrop={(e) => handleDrop(e, index)}
                >
                  <NavItem
                    item={item}
                    isFavSection
                    collapsed={collapsed}
                    favorites={favorites}
                    onToggleFavorite={toggleFavorite}
                    expandedItems={expandedItems}
                    onToggleExpand={toggleExpand}
                    activeId={activePage}
                    onNavigate={onNavigate}
                    T={T}
                  />
                </div>
              ))}
            </div>
          )}
        </div>

        <div style={{ display: "flex", flexDirection: "column", marginTop: 16 }}>
          {!collapsed && (
            <div style={{ padding: "0 12px", marginBottom: 4, color: T.sectionLabel, fontSize: 10, fontWeight: 700, textTransform: "uppercase", letterSpacing: "0.05em", opacity: 0.8 }}>
              DOKU Products
            </div>
          )}
          <div style={{ display: "flex", flexDirection: "column", gap: 2 }}>
            {SIDEBAR_MENU.slice(1).map((section, idx) => {
              const sectionItem: MenuItem = {
                id: `section-${idx}`,
                label: section.category,
                icon: getCategoryIcon(section.category),
                subItems: section.items,
                category: 'product'
              };

              return (
                <NavItem
                  key={sectionItem.id}
                  item={sectionItem}
                  collapsed={collapsed}
                  favorites={favorites}
                  onToggleFavorite={toggleFavorite}
                  expandedItems={expandedItems}
                  onToggleExpand={toggleExpand}
                  activeId={activePage}
                  onNavigate={onNavigate}
                  T={T}
                  isProductSection={true}
                />
              );
            })}
          </div>
        </div>
      </div>

      {!collapsed && (
        <div style={{ width: "100%", padding: "16px 8px", borderTop: `1px solid ${T.border}`, backgroundColor: "rgba(249, 250, 251, 0.5)" }}>
          <button
            onClick={() => onNavigate('explore_products')}
            style={{
              width: "100%",
              display: "flex",
              alignItems: "center",
              justifyContent: "space-between",
              padding: "10px 12px",
              borderRadius: 12,
              border: `1px solid ${activePage === 'explore_products' ? T.exploreAccent : T.divider}`,
              backgroundColor: "#fff",
              cursor: "pointer",
              transition: "all 200ms",
              boxShadow: "0 1px 2px 0 rgba(0, 0, 0, 0.05)"
            }}
          >
            <div style={{ display: "flex", alignItems: "center", gap: 10, minWidth: 0 }}>
              <div style={{
                width: 24,
                height: 24,
                borderRadius: 8,
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                backgroundColor: activePage === 'explore_products' ? T.exploreAccent : "#FFEFEE",
                color: activePage === 'explore_products' ? "#fff" : T.exploreAccent
              }}>
                <Layers size={14} />
              </div>
              <span style={{ fontSize: 12, fontWeight: 700, color: activePage === 'explore_products' ? T.exploreAccent : T.textPrimary, overflow: "hidden", textOverflow: "ellipsis", whiteSpace: "nowrap" }}>
                Explore Products
              </span>
            </div>
            <ChevronRight size={14} style={{ color: activePage === 'explore_products' ? T.exploreAccent : "#d1d5db" }} />
          </button>
        </div>
      )}
    </aside>
  );
}

// ── Token strings ─────────────────────────────────────────────────────────────
const tokenJSON = `{
  "nav-light": {
    "bg":             "#F8F9FA",
    "bg-hover":       "rgba(0, 0, 0, 0.05)",
    "border":         "#E4E5E9",
    "text-default":   "#3F464F",
    "text-active":    "#E1251B",
    "text-section":   "#7A7A7A",
    "icon-default":   "#69707A",
    "icon-active":    "#E1251B",
    "fav-active":     "#F5A800",
    "explore-accent": "#E1251B",
    "product-bg":     "#FFFFFF",
    "product-border": "#DCDCE4"
  },
  "nav-dark": {
    "bg":             "#111116",
    "bg-hover":       "#1C1C24",
    "border":         "#2C2C36",
    "text-default":   "#F0F0F2",
    "text-active":    "#F76B68",
    "text-section":   "#5A5A6A",
    "icon-default":   "#6E6E7C",
    "icon-active":    "#F76B68",
    "fav-active":     "#F5A800",
    "explore-accent": "#F76B68",
    "product-bg":     "#1A1A24",
    "product-border": "#2C1C36"
  }
}`;

const cssVars = `:root {
  --nav-bg:             #F8F9FA;
  --nav-bg-hover:       rgba(0, 0, 0, 0.05);
  --nav-border:         #E4E5E9;
  --nav-text:           #3F464F;
  --nav-text-active:    #E1251B;
  --nav-text-section:   #7A7A7A;
  --nav-icon:           #69707A;
  --nav-icon-active:    #E1251B;
  --nav-fav-active:     #F5A800;
  --nav-explore-accent: #E1251B;
  --nav-product-bg:     #FFFFFF;
  --nav-product-border: #DCDCE4;
}
[data-theme="dark"] {
  --nav-bg:             #111116;
  --nav-bg-hover:       #1C1C24;
  --nav-border:         #2C2C36;
  --nav-text:           #F0F0F2;
  --nav-text-active:    #F76B68;
  --nav-text-section:   #5A5A6A;
  --nav-icon:           #6E6E7C;
  --nav-icon-active:    #F76B68;
  --nav-fav-active:     #F5A800;
  --nav-explore-accent: #F76B68;
  --nav-product-bg:     #1A1A24;
  --nav-product-border: #2C2C36;
}`;

// ── App ───────────────────────────────────────────────────────────────────────
function NavSpecV2() {
  const [tab, setTab] = useState("Overview");
  const [collapsed, setCollapsed] = useState(false);
  const [darkPrev, setDarkPrev] = useState(false);
  const [activePage, setActivePage] = useState("home");


  return (
    <div style={{ fontFamily: "Inter,-apple-system,sans-serif", backgroundColor: "#F7F7F8", minHeight: "100vh", color: "#09090D", fontSize: 14 }}>
      <style>{"*{box-sizing:border-box}::-webkit-scrollbar{width:4px}::-webkit-scrollbar-thumb{background:#E2E2E6;border-radius:4px}"}</style>

      <div style={{ backgroundColor: "#09090D", padding: "20px 32px", display: "flex", alignItems: "center", gap: 14 }}>
        <div style={{ width: 32, height: 32, backgroundColor: "#E1251B", borderRadius: 6, display: "flex", alignItems: "center", justifyContent: "center", fontWeight: 800, fontSize: 11, color: "#fff", flexShrink: 0 }}>DK</div>
        <div>
          <div style={{ fontWeight: 700, fontSize: 16, color: "#fff" }}>Navigation Sidebar</div>
          <div style={{ fontSize: 12, color: "#6E6E7C", marginTop: 2 }}>DOKU Design System — v0.3 · Internal Only</div>
        </div>
        <div style={{ marginLeft: "auto", display: "flex", gap: 6 }}>
          {["v0.3", "Feb 2026"].map(t => (
            <span key={t} style={{ fontSize: 10, fontWeight: 600, backgroundColor: "#1E1E26", color: "#8E8E9A", padding: "3px 8px", borderRadius: 999 }}>{t}</span>
          ))}
        </div>
      </div>

      <div style={{ backgroundColor: "#fff", borderBottom: "1px solid #E2E2E6", padding: "0 32px", display: "flex", gap: 2, overflowX: "auto" }}>
        {TABS.map(t => (
          <button key={t} onClick={() => setTab(t)} style={{ padding: "11px 14px", fontSize: 12, fontWeight: 500, border: "none", background: "none", cursor: "pointer", whiteSpace: "nowrap", color: tab === t ? "#09090D" : "#8E8E9A", borderBottom: tab === t ? "2px solid #E1251B" : "2px solid transparent", marginBottom: -1, fontFamily: "Inter,sans-serif" }}>
            {t}
          </button>
        ))}
      </div>

      <div style={{ padding: "32px", maxWidth: 1200 }}>

        {tab === "Overview" && (
          <div>
            <h2 style={{ fontSize: 22, fontWeight: 700, marginBottom: 8 }}>Navigation Sidebar</h2>
            <p style={{ color: "#52525E", lineHeight: 1.7, maxWidth: 660, marginBottom: 20 }}>DOKU's primary navigation surface. 5 zones: workspace header, main menu, favorites, DOKU products, explore CTA.</p>

            <InfoBox title="✦ v0.3 — What changed">
              <strong>1. Favorites → text only, no icon</strong> — Favorited items show only the menu name in the Favorites section. No icon repetition — keeps it clean and scannable like a shortcut list.<br /><br />
              <strong>2. Collapsed mode → DOKU Products show parent icon only</strong> — When collapsed, product groups show just the parent icon. Children are hidden. Tooltip appears on hover with the product name.<br /><br />
              <strong>3. Collapsed tooltips</strong> — All collapsed icons show a right-side tooltip on hover with the item label.<br /><br />
              <strong>4. Nav background → grey (#F2F2F5), product cards → white (#FFFFFF)</strong> — Creates a clear depth contrast: grey sidebar surface, white product cards that "pop" above it.<br /><br />
              <strong>5. DOKU Products L1 children → no indent, L2 only</strong> — First-level children (Digital Catalog, Virtual Terminal) align flush at 14px. Only second-level children (Payment Link sub-items) get the 30px indent + guide line.<br /><br />
              <strong>6. Removed card top divider, unified font size to 13px</strong> — No border between parent and children inside the product card. All nav text is 13px for visual consistency.<br /><br />
              <strong>7. Explore Products → clean row, no card</strong> — Matches the reference: layers icon + "Explore Products" label + chevron. Simple border-top separator, no card background.
            </InfoBox>

            <Sec title="Live Preview — Fully Interactive">
              <div style={{ display: "flex", gap: 8, marginBottom: 12, flexWrap: "wrap" }}>
                <Chip label={collapsed ? "→ Expand" : "← Collapse"} active={collapsed} onClick={() => setCollapsed(p => !p)} />
                <Chip label="Dark Mode" active={darkPrev} onClick={() => setDarkPrev(p => !p)} />

              </div>
              <div style={{ fontSize: 11, color: "#8E8E9A", marginBottom: 10 }}>
                Hover leaf items to reveal ☆ star. Yellow = favorited (text-only in Favorites). Collapse to see icon-only mode with tooltips.
              </div>
              <div style={{ display: "flex", borderRadius: 8, overflow: "hidden", border: "1px solid #E2E2E6", height: 600 }}>
                <Sidebar collapsed={collapsed} dark={darkPrev} activePage={activePage} onNavigate={setActivePage} />
                <div style={{ flex: 1, backgroundColor: darkPrev ? "#13131A" : "#F0F0F4", display: "flex", alignItems: "center", justifyContent: "center", minWidth: 0 }}>
                  <span style={{ fontSize: 13, color: darkPrev ? "#4A4A58" : "#C8C8CF", fontFamily: "Inter,sans-serif" }}>Page content area</span>
                </div>
              </div>
            </Sec>
          </div>
        )}

        {tab === "Anatomy" && (
          <div>
            <h2 style={{ fontSize: 22, fontWeight: 700, marginBottom: 8 }}>Anatomy</h2>
            <Sec title="Spacing & Dimensions">
              <div style={{ display: "flex", gap: 10, flexWrap: "wrap" }}>
                {[["Sidebar width", "232px"], ["Collapsed", "56px"], ["Item height", "34px"], ["Base padding", "14px"], ["L2 indent", "30px"], ["Icon (main)", "16×16px"], ["Icon (product)", "15×15px"], ["Fav star", "13×13px"], ["Guide line", "1px"], ["Transition", "200ms"]].map(([k, v]) => (
                  <div key={k} style={{ backgroundColor: "#F7F7F8", borderRadius: 6, padding: "10px 14px" }}>
                    <div style={{ fontSize: 11, color: "#8E8E9A", marginBottom: 2 }}>{k}</div>
                    <div style={{ fontFamily: "monospace", fontWeight: 700, fontSize: 13 }}>{v}</div>
                  </div>
                ))}
              </div>
            </Sec>
            <Sec title="Zone Map">
              <div style={{ display: "flex", gap: 24, alignItems: "flex-start", flexWrap: "wrap" }}>
                <div style={{ width: 220, border: "1px solid #E2E2E6", borderRadius: 8, overflow: "hidden", fontSize: 12 }}>
                  {[
                    { bg: "#F2F2F5", label: "① Workspace Header", content: "Merchant name + BRN", bd: "#E0E0E8" },
                    { bg: "#F2F2F5", label: "② Main Menu", content: "Home · Reports · Balances…", bd: "#E8E8EE" },
                    { bg: "#F2F2F5", label: "③ Favorites", content: "Text-only pinned items", bd: "#E8E8EE" },
                    { bg: "#fff", label: "④ DOKU Products", content: "White cards on grey bg", bd: "#E8E8EE" },
                    { bg: "#F2F2F5", label: "⑤ Explore CTA", content: "Row with icon + label", bd: "none" },
                  ].map(z => (
                    <div key={z.label} style={{ backgroundColor: z.bg, padding: "10px 12px", borderBottom: `1px solid ${z.bd}` }}>
                      <div style={{ fontSize: 10, fontWeight: 700, color: "#E1251B", marginBottom: 2 }}>{z.label}</div>
                      <div style={{ fontSize: 11, color: "#6E6E7C" }}>{z.content}</div>
                    </div>
                  ))}
                </div>
                <div style={{ flex: 1, minWidth: 280 }}>
                  <Tbl headers={["Zone", "BG Token", "Key decision"]} rows={[
                    ["Workspace Header", "nav.bg", "Workspace switcher with chevron"],
                    ["Main Menu", "nav.bg", "Max 1 nesting level"],
                    ["Favorites", "nav.bg", "Text-only — no icon repetition"],
                    ["DOKU Products", "nav.product-bg (white)", "White cards on grey surface for depth"],
                    ["Explore CTA", "nav.bg", "Plain row, border-top separator, no card"],
                  ]} />
                </div>
              </div>
            </Sec>
          </div>
        )}

        {tab === "States" && (
          <div>
            <h2 style={{ fontSize: 22, fontWeight: 700, marginBottom: 8 }}>States</h2>
            <Sec title="Item States">
              <div style={{ width: 260, border: "1px solid #E2E2E6", borderRadius: 8, overflow: "hidden", marginBottom: 20 }}>
                {[
                  { label: "Default", bg: "transparent", tCol: "#18181E", fw: 400, note: "Idle" },
                  { label: "Hover", bg: "#E8E8EE", tCol: "#18181E", fw: 400, note: "Mouseover" },
                  { label: "Active", bg: "transparent", tCol: "#E1251B", fw: 600, note: "Current page" },
                  { label: "Disabled", bg: "transparent", tCol: "#C8C8CF", fw: 400, note: "Not permitted" },
                ].map(s => (
                  <div key={s.label} style={{ display: "flex", alignItems: "center", gap: 8, padding: "10px 14px", backgroundColor: s.bg, borderBottom: "1px solid #F0F0F2" }}>
                    <svg width="16" height="16" viewBox="0 0 16 16" fill="none" style={{ color: s.tCol === "#E1251B" ? "#E1251B" : "#8E8E9A", flexShrink: 0 }}>{IC.home}</svg>
                    <span style={{ fontSize: 13, fontWeight: s.fw, color: s.tCol, fontFamily: "Inter,sans-serif", flex: 1 }}>Home</span>
                    <span style={{ fontSize: 11, color: "#ABABB5" }}>{s.note}</span>
                  </div>
                ))}
              </div>
            </Sec>
            <Sec title="Favorite Star States">
              <div style={{ display: "flex", gap: 16, flexWrap: "wrap" }}>
                {[
                  { label: "Default", star: false, show: false, desc: "Hidden at rest" },
                  { label: "Hovered", star: false, show: true, desc: "Outline, muted grey" },
                  { label: "Favorited", star: true, show: true, desc: "Filled yellow #F5A800" },
                ].map(s => (
                  <div key={s.label} style={{ backgroundColor: "#fff", border: "1px solid #E2E2E6", borderRadius: 8, padding: 16, minWidth: 160 }}>
                    <div style={{ display: "flex", alignItems: "center", gap: 8, marginBottom: 10 }}>
                      <svg width="16" height="16" viewBox="0 0 16 16" fill="none" style={{ color: "#8E8E9A" }}>{IC.home}</svg>
                      <span style={{ fontSize: 13, color: "#09090D", fontFamily: "Inter,sans-serif", flex: 1 }}>Home</span>
                      {s.show && <svg width="13" height="13" viewBox="0 0 16 16" fill="none" style={{ color: s.star ? "#F5A800" : "#C8C8CF" }}>{s.star ? IC.starFill : IC.star}</svg>}
                    </div>
                    <div style={{ fontSize: 11, fontWeight: 600, marginBottom: 2 }}>{s.label}</div>
                    <div style={{ fontSize: 11, color: "#8E8E9A" }}>{s.desc}</div>
                  </div>
                ))}
              </div>
            </Sec>
          </div>
        )}

        {tab === "Behavior" && (
          <div>
            <h2 style={{ fontSize: 22, fontWeight: 700, marginBottom: 8 }}>Behavior</h2>
            <Sec title="Favorites — Rules">
              <Tbl headers={["Rule", "Detail"]} rows={[
                ["Display", "Text-only in Favorites section — no icon"],
                ["Drag handle", "Shown on row hover (⠿ dots) for reordering"],
                ["Unpin", "Click filled yellow star to remove"],
                ["Empty state", "Dashed border hint shown when 0 items pinned"],
                ["Collapsed", "Section divider only — favorites hidden"],
              ]} />
            </Sec>
            <Sec title="Collapsed Mode">
              <Tbl headers={["Zone", "Collapsed behavior"]} rows={[
                ["Main Menu", "Icon only, tooltip on hover"],
                ["Favorites", "Section divider only, items hidden"],
                ["DOKU Products", "Parent icon only, no children, tooltip on hover"],
                ["Explore CTA", "Icon only, centered"],
              ]} />
            </Sec>
            <Sec title="DOKU Products Indentation">
              <Tbl headers={["Level", "Indent", "Guide line", "Example"]} rows={[
                ["Parent (L1)", "14px", "none", "No Code Payment"],
                ["Child (L1)", "14px", "none", "Digital Catalog, Virtual Terminal"],
                ["Sub-parent", "14px", "none", "Payment Link (collapsible)"],
                ["Child (L2)", "30px", "1px left", "Create Link, All Links"],
              ]} />
            </Sec>
          </div>
        )}

        {tab === "Tokens" && (
          <div>
            <h2 style={{ fontSize: 22, fontWeight: 700, marginBottom: 8 }}>Tokens</h2>
            <Sec title="Token JSON"><Code text={tokenJSON} /></Sec>
            <Sec title="CSS Variables"><Code text={cssVars} /></Sec>
          </div>
        )}

        {tab === "Figma Guide" && (
          <div>
            <h2 style={{ fontSize: 22, fontWeight: 700, marginBottom: 8 }}>Figma Guide</h2>
            {[
              {
                phase: "1 — Color Updates", items: [
                  "nav.bg = #F2F2F5 (light grey sidebar surface)",
                  "nav.bg-hover = #E8E8EE",
                  "nav.product-bg = #FFFFFF (white card on grey surface)",
                  "nav.product-border = #E0E0E8",
                  "Remove: nav.bg-active (was transparent, now deleted — active = text only)",
                ]
              },
              {
                phase: "2 — Favorites: text-only variant", items: [
                  "Create FavItem component: no icon slot, text + drag handle + star only",
                  "Use same nav.text tokens as NavItem",
                  "Drag handle (⠿): shown on hover, color nav.icon-default",
                  "Star: always visible as filled yellow in Favorites (not hover-only here)",
                  "Collapsed: entire Favorites section hidden (only divider shown)",
                ]
              },
              {
                phase: "3 — Collapsed Tooltips", items: [
                  "Add Tooltip component: right-side, 8px offset, dark bg #18181E",
                  "Tooltip arrow: left-pointing 4px triangle",
                  "Show tooltip on hover for ALL collapsed icon items",
                  "Tooltip label = same as item label prop",
                  "z-index: 100 to clear any overlapping elements",
                ]
              },
              {
                phase: "4 — DOKU Products indentation", items: [
                  "L1 children (Digital Catalog, Virtual Terminal): padding-left 14px, NO guide line",
                  "Sub-parent (Payment Link): padding-left 14px, chevron right",
                  "L2 children (Create Link etc): padding-left 30px, 1px guide line at left 18px",
                  "Remove top divider border inside product card",
                  "All font sizes: 13px (unify — no size distinction between levels)",
                ]
              },
              {
                phase: "5 — Explore Products CTA", items: [
                  "Remove card wrapper (no bg, no border)",
                  "Add border-top separator (1px nav.border)",
                  "Left: layers icon (18×18) in nav.explore-accent color",
                  "Center: 'Explore Products' label, 13px 600 weight, nav.text-default",
                  "Right: chevron-right 14px, nav.icon-default",
                  "Padding: 12px 16px",
                  "Hover: nav.bg-hover background",
                ]
              },
            ].map(({ phase, items }) => (
              <div key={phase} style={{ backgroundColor: "#fff", border: "1px solid #E2E2E6", borderRadius: 8, padding: 20, marginBottom: 12 }}>
                <div style={{ fontSize: 13, fontWeight: 700, marginBottom: 12, display: "flex", alignItems: "center", gap: 8 }}>
                  <div style={{ width: 6, height: 6, borderRadius: "50%", backgroundColor: "#E1251B", flexShrink: 0 }} />{phase}
                </div>
                {items.map(it => (
                  <div key={it} style={{ display: "flex", gap: 10, padding: "6px 0", borderBottom: "1px solid #F7F7F8", alignItems: "flex-start" }}>
                    <div style={{ width: 15, height: 15, borderRadius: 3, border: "1.5px solid #C8C8CF", flexShrink: 0, marginTop: 2 }} />
                    <span style={{ color: "#52525E", fontSize: 13, lineHeight: 1.5 }}>{it}</span>
                  </div>
                ))}
              </div>
            ))}
          </div>
        )}

        {tab === "Responsive" && (
          <div>
            <h2 style={{ fontSize: 22, fontWeight: 700, marginBottom: 8 }}>Responsive</h2>
            <Sec title="Breakpoint Behavior">
              <Tbl headers={["Breakpoint", "Nav Pattern", "DOKU Products", "Favorites"]}
                rows={[
                  ["≥1280px — Desktop", "Fixed sidebar 232px", "White cards in sidebar", "Text-only section"],
                  ["≥1024px — Laptop", "Collapsible sidebar", "White cards in sidebar", "Text-only section"],
                  ["≥768px — Tablet", "Collapsed 56px icons + tooltips", "Parent icon only", "Hidden"],
                  ["<768px — Mobile", "Bottom tab + Drawer", "Full list in drawer", "In drawer"],
                ]}
              />
            </Sec>
          </div>
        )}

      </div>
    </div>
  );
}

export default NavSpecV2;
