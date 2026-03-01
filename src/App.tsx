import React, { Suspense, useState, useEffect } from 'react';
import { BrowserRouter, Routes, Route, Link, useLocation } from 'react-router-dom';
import { LayoutDashboard, Component, FileCode, Menu, X, ChevronRight, Moon, Sun, Search, Sparkles } from 'lucide-react';

// Lazy load components for better performance
const AvatarPagination = React.lazy(() => import('./pages/doku-avatar-pagination-progress-breadcrumb'));
const BadgeSpec = React.lazy(() => import('./pages/doku-badge-spec'));
const ButtonSpec = React.lazy(() => import('./pages/doku-button-spec'));
const CardSpec = React.lazy(() => import('./pages/doku-card-spec'));
const DesignSystem = React.lazy(() => import('./pages/doku-design-system'));
const EmptySkeletonSpec = React.lazy(() => import('./pages/doku-empty-skeleton-spec'));
const FormDatepickerTooltip = React.lazy(() => import('./pages/doku-form-datepicker-tooltip'));
const FoundationUpdated = React.lazy(() => import('./pages/doku-foundation-updated'));
const InputSpec = React.lazy(() => import('./pages/doku-input-spec'));
const ModalToastTabs = React.lazy(() => import('./pages/doku-modal-toast-checkbox-radio-tabs'));
const NavSpec = React.lazy(() => import('./pages/doku-nav-spec'));
const NavSpecV2 = React.lazy(() => import('./pages/doku-nav-specv2'));
const PopoverDrawer = React.lazy(() => import('./pages/doku-popover-drawer'));
const SelectSpec = React.lazy(() => import('./pages/doku-select-spec'));
const StatKpiFileupload = React.lazy(() => import('./pages/doku-statkpi-fileupload'));
const StepperCommand = React.lazy(() => import('./pages/doku-stepper-command-filterbar'));
const SwitchAlertSearch = React.lazy(() => import('./pages/doku-switch-alert-search'));
const TableSpec = React.lazy(() => import('./pages/doku-table-spec-v3'));
const PaymentGatewayDashboard = React.lazy(() => import('./pages/doku-payment-gateway-dashboard'));
const PaymentGatewayDashboardLight = React.lazy(() => import('./pages/doku-payment-gateway-dashboard-light'));

const COMPONENTS = [
  { path: '/foundation', label: 'Foundation Updated', element: FoundationUpdated, icon: Sparkles },
  { path: '/design-system', label: 'Design System Overview', element: DesignSystem, icon: LayoutDashboard },
  { path: '/avatar', label: 'Avatar, Pagination, Breadcrumb', element: AvatarPagination, icon: Component },
  { path: '/badge', label: 'Badge Spec', element: BadgeSpec, icon: Component },
  { path: '/button', label: 'Button Spec', element: ButtonSpec, icon: Component },
  { path: '/card', label: 'Card Spec', element: CardSpec, icon: Component },
  { path: '/empty', label: 'Empty State, Skeleton', element: EmptySkeletonSpec, icon: Component },
  { path: '/form', label: 'Form, Datepicker, Tooltip', element: FormDatepickerTooltip, icon: Component },
  { path: '/input', label: 'Input Spec', element: InputSpec, icon: Component },
  { path: '/modal', label: 'Modal, Toast, Tabs', element: ModalToastTabs, icon: Component },
  { path: '/nav', label: 'Navigation Spec', element: NavSpec, icon: Component },
  { path: '/nav-v2', label: 'Navigation Spec V2', element: NavSpecV2, icon: Component },
  { path: '/popover', label: 'Popover, Drawer', element: PopoverDrawer, icon: Component },
  { path: '/select', label: 'Select Spec', element: SelectSpec, icon: Component },
  { path: '/stat', label: 'Stat, KPI, File Upload', element: StatKpiFileupload, icon: Component },
  { path: '/stepper', label: 'Stepper, Command, Filterbar', element: StepperCommand, icon: Component },
  { path: '/switch', label: 'Switch, Alert, Search', element: SwitchAlertSearch, icon: Component },
  { path: '/table', label: 'Table Spec V3', element: TableSpec, icon: Component },
  { path: '/payment-gateway', label: 'Payment Gateway Dashboard', element: PaymentGatewayDashboard, icon: LayoutDashboard },
  { path: '/payment-gateway-light', label: 'Payment Gateway Light', element: PaymentGatewayDashboardLight, icon: LayoutDashboard },
];

function SidebarItem({ item, isActive, onClick }: any) {
  const Icon = item.icon;
  return (
    <Link
      to={item.path}
      onClick={onClick}
      className={`sidebar-link ${isActive ? 'active' : ''}`}
    >
      <div className="sidebar-link-content">
        <Icon size={18} className="sidebar-icon" />
        <span className="sidebar-label">{item.label}</span>
      </div>
      {isActive && <ChevronRight size={16} className="sidebar-active-indicator" />}
    </Link>
  );
}

function Sidebar({ isOpen, setIsOpen }: any) {
  const location = useLocation();
  const [searchQuery, setSearchQuery] = useState('');

  const filteredComponents = COMPONENTS.filter(item =>
    item.label.toLowerCase().includes(searchQuery.toLowerCase())
  );

  return (
    <>
      {/* Mobile overlay */}
      {isOpen && (
        <div className="sidebar-overlay" onClick={() => setIsOpen(false)} />
      )}

      <aside className={`sidebar ${isOpen ? 'open' : ''}`}>
        <div className="sidebar-header">
          <div className="logo-container">
            <div className="logo-icon">DK</div>
            <div className="logo-text">
              <span className="logo-title">Design System</span>
              <span className="logo-subtitle">Doku Component Library</span>
            </div>
          </div>
          <button className="close-btn md-hidden" onClick={() => setIsOpen(false)}>
            <X size={20} />
          </button>
        </div>

        <div className="sidebar-search">
          <div className="search-input-wrapper">
            <Search size={16} className="search-icon" />
            <input
              type="text"
              placeholder="Search components..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="search-input"
            />
          </div>
        </div>

        <nav className="sidebar-nav">
          <div className="nav-group">
            <h3 className="nav-group-title">Components</h3>
            <div className="nav-group-content">
              {filteredComponents.length > 0 ? (
                filteredComponents.map((item) => (
                  <SidebarItem
                    key={item.path}
                    item={item}
                    isActive={location.pathname === item.path}
                    onClick={() => setIsOpen(false)}
                  />
                ))
              ) : (
                <div className="no-results">No components found</div>
              )}
            </div>
          </div>
        </nav>

        <div className="sidebar-footer">
          <div className="version-badge">v2.0.0</div>
        </div>
      </aside>
    </>
  );
}

function WelcomeScreen() {
  return (
    <div className="welcome-screen">
      <div className="welcome-content">
        <div className="welcome-icon-wrapper">
          <Sparkles size={48} className="welcome-icon" />
        </div>
        <h1 className="welcome-title">DOKU Design System</h1>
        <p className="welcome-desc">
          Welcome to the centralized dashboard for the DOKU design system components.
          Select a component from the sidebar to view its specifications and interactive playground.
        </p>

        <div className="quick-links">
          <Link to="/foundation" className="quick-link-card primary">
            <div className="card-icon"><Sparkles size={24} /></div>
            <h3>Foundation</h3>
            <p>Colors, typography, and spacing tokens.</p>
          </Link>
          <Link to="/design-system" className="quick-link-card secondary">
            <div className="card-icon"><LayoutDashboard size={24} /></div>
            <h3>Overview</h3>
            <p>Explore all available component options.</p>
          </Link>
        </div>
      </div>
    </div>
  );
}

function GlobalLoader() {
  return (
    <div className="global-loader">
      <div className="spinner"></div>
    </div>
  );
}

function Layout() {
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const location = useLocation();
  const currentItem = COMPONENTS.find(c => c.path === location.pathname);

  useEffect(() => {
    // Check system preference
    const prefersDark = window.matchMedia('(prefers-color-scheme: dark)').matches;
    if (prefersDark) {
      document.body.classList.add('dark-theme');
    }
  }, []);

  const toggleTheme = () => {
    document.body.classList.toggle('dark-theme');
  };

  return (
    <div className="app-layout">
      <Sidebar isOpen={sidebarOpen} setIsOpen={setSidebarOpen} />

      <main className="main-content">
        <header className="top-nav">
          <div className="top-nav-left">
            <button className="menu-btn md-hidden" onClick={() => setSidebarOpen(true)}>
              <Menu size={20} />
            </button>
            <div className="breadcrumbs">
              <span className="breadcrumb-item muted">v2.0</span>
              {currentItem && (
                <>
                  <ChevronRight size={14} className="breadcrumb-separator" />
                  <span className="breadcrumb-item active">{currentItem.label}</span>
                </>
              )}
            </div>
          </div>
          <div className="top-nav-right">
            <button className="theme-toggle" onClick={toggleTheme} aria-label="Toggle theme">
              <Sun size={18} className="sun-icon" />
              <Moon size={18} className="moon-icon" />
            </button>
          </div>
        </header>

        <div className="page-container">
          <Suspense fallback={<GlobalLoader />}>
            <Routes>
              <Route path="/" element={<WelcomeScreen />} />
              {COMPONENTS.map(({ path, element: Element }) => (
                <Route key={path} path={path} element={
                  <div className="component-wrapper fade-in">
                    <Element />
                  </div>
                } />
              ))}
              <Route path="*" element={<WelcomeScreen />} />
            </Routes>
          </Suspense>
        </div>
      </main>
    </div>
  );
}

export default function App() {
  return (
    <BrowserRouter>
      <Layout />
    </BrowserRouter>
  );
}
