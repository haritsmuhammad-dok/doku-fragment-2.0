
import React, { useState, useEffect } from 'react';
import { createPortal } from 'react-dom';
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
  Layers
} from 'lucide-react';
import { MenuItem, BusinessEntity } from '../types';
import { SIDEBAR_MENU, MOCK_BUSINESSES } from '../constants';
import { useAppContext } from '../context/AppContext';

interface SidebarProps {
  // Props removed in favor of Context
}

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
  level = 0
}) => {
  const [showTooltip, setShowTooltip] = useState(false);
  const [tooltipPos, setTooltipPos] = useState({ top: 0, left: 0 });

  const hasSubItems = item.subItems && item.subItems.length > 0;
  const isExpanded = expandedItems.includes(item.id);
  const isPinned = favorites.some(f => f.id === item.id);
  const isActive = activeId === item.id;

  const isChildActive = (items?: MenuItem[]): boolean => {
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
    setShowTooltip(false);
  };

  const isProductCategory = item.id.startsWith('section-');
  const showBlockStyle = !collapsed && isExpanded && hasSubItems && isProductCategory;

  return (
    <div className={`w-full transition-all duration-300 ${showBlockStyle ? 'bg-white rounded-[10px] my-2 shadow-[0_1px_4px_rgba(0,0,0,0.05)] overflow-hidden' : ''}`}>
      <div
        onClick={handleClick}
        onMouseEnter={handleMouseEnter}
        onMouseLeave={handleMouseLeave}
        className={`
          group flex items-center w-full transition-all relative
          h-[32px] flex-col justify-center items-start self-stretch
          cursor-pointer
          ${collapsed ? 'justify-center px-2' : 'px-3 py-0'}
          ${(isEffectiveActive && !showBlockStyle)
            ? 'bg-[#FFEFEE]'
            : showBlockStyle
              ? 'bg-[#F9FAFB]/50'
              : 'hover:bg-gray-100/50'}
          ${showBlockStyle ? 'rounded-t-[10px] rounded-b-none' : 'rounded-[4px]'}
        `}
      >
        <div className={`flex items-center w-full ${collapsed ? 'justify-center' : ''}`}>

          {!collapsed && isFavSection && (
            <div className="mr-3 text-[#9CA3AF] flex-shrink-0 z-10 cursor-grab active:cursor-grabbing hover:text-gray-600 transition-colors">
              <GripVertical size={14} />
            </div>
          )}

          {(item.icon || level === 0) && (!isFavSection || collapsed) && (
            <div className={`
              ${collapsed ? '' : 'mr-3'} 
              ${collapsed && isFavSection ? 'text-yellow-500' : (isEffectiveActive || (showBlockStyle && level === 0) ? 'text-[#E1251B]' : 'text-[#69707A] group-hover:text-gray-900')} 
              shrink-0 flex items-center justify-center w-[16px]
            `}>
              {collapsed && isFavSection ? <Star size={16} fill="currentColor" /> : item.icon}
            </div>
          )}

          {!collapsed && (
            <span className={`text-[13px] leading-[18px] truncate flex-1 ${level > 0 && !item.icon ? 'pl-[28px]' : ''} ${(isActive || (showBlockStyle && level === 0)) ? 'text-[#E1251B] font-semibold' : 'text-[#3F464F] font-normal'}`}>
              {item.label}
            </span>
          )}

          {!collapsed && hasSubItems && (
            <ChevronDown
              size={14}
              className={`text-[#545B65] transition-transform duration-300 aspect-square ${isExpanded ? 'rotate-180' : ''}`}
            />
          )}

          {!collapsed && !hasSubItems && (level > 0 || isFavSection) && (
            (isFavSection || !isPinned) && (
              <button
                onClick={(e) => {
                  e.stopPropagation();
                  onToggleFavorite(item);
                }}
                className={`
                  ml-2 p-0.5 rounded transition-opacity 
                  ${isFavSection
                    ? 'text-yellow-500 hover:text-yellow-600'
                    : 'opacity-0 group-hover:opacity-100 text-[#69707A] hover:text-[#545B65] [&:hover>svg]:fill-[#545B65]'
                  }
                `}
                title={isFavSection ? "Remove from favorites" : "Add to favorites"}
              >
                <Star
                  size={12}
                  fill={isFavSection ? "currentColor" : "none"}
                  className="transition-colors"
                />
              </button>
            )
          )}
        </div>
      </div>

      {collapsed && showTooltip && createPortal(
        <div
          className="fixed z-[100] bg-gray-900 text-white text-xs px-2 py-1.5 rounded shadow-lg pointer-events-none whitespace-nowrap animate-in fade-in zoom-in-95 duration-100"
          style={{
            top: tooltipPos.top,
            left: tooltipPos.left,
            transform: 'translateY(-50%)'
          }}
        >
          {item.label}
        </div>,
        document.body
      )}

      {!collapsed && isExpanded && hasSubItems && (
        <div className={`flex flex-col w-full relative ${showBlockStyle ? 'bg-white py-1' : ''}`}>
          {item.subItems!.map(subItem => (
            <NavItem
              key={subItem.id}
              item={subItem}
              collapsed={collapsed}
              favorites={favorites}
              onToggleFavorite={onToggleFavorite}
              expandedItems={expandedItems}
              onToggleExpand={onToggleExpand}
              activeId={activeId}
              onNavigate={onNavigate}
              level={level + 1}
            />
          ))}
        </div>
      )}
    </div>
  );
};

export const Sidebar: React.FC = () => {
  const {
    sidebarCollapsed: collapsed,
    setSidebarCollapsed: onToggle,
    activePage,
    setActivePage: onNavigate,
    selectedBusiness,
    setSelectedBusiness: onBusinessChange
  } = useAppContext();

  const [favorites, setFavorites] = useState<MenuItem[]>(() => {
    const saved = localStorage.getItem('doku_favorites');
    return saved ? JSON.parse(saved) : [];
  });

  const [isBizMenuOpen, setIsBizMenuOpen] = useState(false);
  const [expandedItems, setExpandedItems] = useState<string[]>(['account-management']);

  useEffect(() => {
    localStorage.setItem('doku_favorites', JSON.stringify(favorites));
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
      className={`
        h-screen bg-[#F8F9FA] flex flex-col sticky top-0 transition-all duration-300 z-30 font-sans
        ${collapsed ? 'w-16 items-center' : 'w-[256px] items-start'}
      `}
    >
      <div className="w-full relative h-[60px] flex-shrink-0">
        <button
          onClick={() => setIsBizMenuOpen(!isBizMenuOpen)}
          className={`w-full h-full flex items-center ${collapsed ? 'justify-center px-0' : 'px-4 gap-2'} hover:bg-gray-100 transition-colors group`}
        >
          <div className="bg-[#032362] h-8 w-8 rounded-[6px] shadow-sm shrink-0 aspect-square"></div>
          {!collapsed && (
            <div className="flex flex-col items-start gap-[2px] overflow-hidden flex-1 min-w-0">
              <div className="text-[#2C333C] text-[12px] font-semibold leading-[16px] truncate w-full text-left">
                {selectedBusiness.name}
              </div>
              <div className="text-[#6A6A6A] text-[10px] font-normal leading-[14px] truncate w-full text-left">
                {selectedBusiness.brn}
              </div>
            </div>
          )}
          {!collapsed && <ChevronsUpDown size={16} className="text-[#545B65] shrink-0" />}
        </button>

        {isBizMenuOpen && (
          <div className={`absolute top-full ${collapsed ? 'left-full ml-2 top-0' : 'left-2'} w-[240px] bg-white rounded-xl shadow-xl border border-gray-100 p-2 animate-in fade-in zoom-in-95 z-50`}>
            <div className="px-2 py-2">
              <div className="relative">
                <Search size={14} className="absolute left-2.5 top-2.5 text-gray-400" />
                <input
                  autoFocus
                  placeholder="Find merchant..."
                  className="w-full bg-gray-50 border border-gray-200 rounded-md pl-8 pr-3 py-1.5 text-sm focus:outline-none focus:ring-2 focus:ring-red-500/20"
                />
              </div>
            </div>
            <div className="h-px bg-gray-100 my-1"></div>
            <div className="max-h-60 overflow-y-auto custom-scrollbar">
              {MOCK_BUSINESSES.map(biz => (
                <div
                  key={biz.id}
                  onClick={() => { onBusinessChange(biz); setIsBizMenuOpen(false); }}
                  className="flex items-center justify-between px-3 py-2 hover:bg-red-50 rounded-lg cursor-pointer group"
                >
                  <div className="flex-1 overflow-hidden">
                    <div className="text-sm font-medium text-gray-900 truncate">{biz.name}</div>
                    <div className="text-xs text-gray-500 font-mono truncate max-w-[100px]">{biz.brn}</div>
                  </div>
                  {selectedBusiness.id === biz.id && <Check size={16} className="text-red-600 shrink-0 ml-2" />}
                </div>
              ))}
            </div>
          </div>
        )}
      </div>

      <div className="flex-1 overflow-y-auto w-full px-2 py-2 custom-scrollbar flex flex-col gap-0.5">
        <div className="flex flex-col">
          {SIDEBAR_MENU[0].items.map(item => (
            <NavItem
              key={item.id}
              item={item}
              collapsed={collapsed}
              favorites={favorites}
              onToggleFavorite={toggleFavorite}
              expandedItems={expandedItems}
              onToggleExpand={toggleExpand}
              activeId={activePage}
              onNavigate={onNavigate}
            />
          ))}
        </div>

        <div className="flex flex-col mt-4">
          {!collapsed && (
            <div className="px-3 mb-1 text-[#7A7A7A] text-[10px] font-bold uppercase tracking-widest leading-[16px] self-stretch opacity-80">
              Favorites
            </div>
          )}
          {favorites.length === 0 ? (
            !collapsed && (
              <div className="flex flex-col items-start w-full px-[12px] py-[6px] rounded-[6px] border border-dashed border-[#ABB4C0] bg-[#F2F4F7] opacity-60">
                <p className="text-[10px] text-[#7A7A7A] leading-[14px] font-normal">Click <Star size={10} className="inline mb-0.5" /> icon to pin menus</p>
              </div>
            )
          ) : (
            <div className="flex flex-col">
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
                  />
                </div>
              ))}
            </div>
          )}
        </div>

        <div className="flex flex-col mt-4">
          {!collapsed && (
            <div className="px-3 mb-1 text-[#7A7A7A] text-[10px] font-bold uppercase tracking-widest leading-[16px] self-stretch opacity-80">
              DOKU Products
            </div>
          )}
          <div className="flex flex-col gap-0.5">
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
                />
              );
            })}
          </div>
        </div>
      </div>

      {!collapsed && (
        <div className="w-full px-2 py-4 border-t border-gray-100 bg-gray-50/50">
          <button
            onClick={() => onNavigate('explore_products')}
            className={`
              w-full flex items-center justify-between px-3 py-2.5 rounded-xl border transition-all group shadow-sm
              ${activePage === 'explore_products'
                ? 'bg-white border-red-200 ring-2 ring-red-500/5'
                : 'bg-white border-gray-100 hover:border-red-100 hover:bg-red-50/30'}
            `}
          >
            <div className="flex items-center gap-2.5 min-w-0">
              <div className={`
                w-6 h-6 rounded-lg flex items-center justify-center transition-all group-hover:scale-110
                ${activePage === 'explore_products' ? 'bg-red-600 text-white' : 'bg-red-50 text-red-600'}
               `}>
                <Layers size={14} />
              </div>
              <span className={`text-[12px] font-bold truncate ${activePage === 'explore_products' ? 'text-red-600' : 'text-gray-700 group-hover:text-red-600'}`}>
                Explore Products
              </span>
            </div>
            <ChevronRight size={14} className={`transition-colors ${activePage === 'explore_products' ? 'text-red-500' : 'text-gray-300 group-hover:text-red-500'}`} />
          </button>
        </div>
      )}
    </aside>
  );
};
