'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useAuth } from '@/context/auth-context';
import { useTheme } from '@/context/theme-context';
import { useState } from 'react';

const LayoutGridIcon = () => (
    <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <rect width="7" height="7" x="3" y="3" rx="1" />
        <rect width="7" height="7" x="14" y="3" rx="1" />
        <rect width="7" height="7" x="14" y="14" rx="1" />
        <rect width="7" height="7" x="3" y="14" rx="1" />
    </svg>
);

const PackageIcon = () => (
    <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <path d="M16.5 9.4 7.55 4.24" />
        <path d="M21 16V8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.73l7 4a2 2 0 0 0 2 0l7-4A2 2 0 0 0 21 16z" />
        <polyline points="3.29 7 12 12 20.71 7" />
        <line x1="12" x2="12" y1="22" y2="12" />
    </svg>
);

const PlusCircleIcon = () => (
    <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <circle cx="12" cy="12" r="10" />
        <path d="M8 12h8" />
        <path d="M12 8v8" />
    </svg>
);

const SunIcon = () => (
    <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <circle cx="12" cy="12" r="4" />
        <path d="M12 2v2" /><path d="M12 20v2" />
        <path d="m4.93 4.93 1.41 1.41" /><path d="m17.66 17.66 1.41 1.41" />
        <path d="M2 12h2" /><path d="M20 12h2" />
        <path d="m6.34 17.66-1.41 1.41" /><path d="m19.07 4.93-1.41 1.41" />
    </svg>
);

const MoonIcon = () => (
    <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <path d="M12 3a6 6 0 0 0 9 9 9 9 0 1 1-9-9Z" />
    </svg>
);

const LogOutIcon = () => (
    <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <path d="M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4" />
        <polyline points="16 17 21 12 16 7" />
        <line x1="21" x2="9" y1="12" y2="12" />
    </svg>
);

const ChevronLeftIcon = () => (
    <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <path d="m15 18-6-6 6-6" />
    </svg>
);

const ChevronRightIcon = () => (
    <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <path d="m9 18 6-6-6-6" />
    </svg>
);

export default function Sidebar() {
    const pathname = usePathname();
    const { user, role, logout } = useAuth();
    const { isDark, toggleTheme } = useTheme();
    const [collapsed, setCollapsed] = useState(false);

    const navItems = [
        ...(role === 'MANAGER'
            ? [{ href: '/dashboard', label: 'Dashboard', icon: <LayoutGridIcon /> }]
            : []),
        { href: '/products', label: 'Products', icon: <PackageIcon /> },
        { href: '/products/add', label: 'Add Product', icon: <PlusCircleIcon /> },
    ];

    return (
        <aside
            className={`
        fixed top-0 left-0 z-40 h-screen
        bg-surface border-r border-border
        flex flex-col
        transition-all duration-300 ease-in-out
        ${collapsed ? 'w-[72px]' : 'w-[260px]'}
      `}
        >
            {/* Logo */}
            <div className="flex items-center justify-between h-16 px-4 border-b border-border">
                {!collapsed && (
                    <Link href={role === 'MANAGER' ? '/dashboard' : '/products'} className="flex items-center gap-2.5">
                        <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-primary to-accent flex items-center justify-center">
                            <span className="text-white font-bold text-xs">CT</span>
                        </div>
                        <span className="font-bold text-lg gradient-text">CommodiTrack</span>
                    </Link>
                )}
                {collapsed && (
                    <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-primary to-accent flex items-center justify-center mx-auto">
                        <span className="text-white font-bold text-xs">CT</span>
                    </div>
                )}
                <button
                    onClick={() => setCollapsed(!collapsed)}
                    className={`p-1.5 rounded-lg hover:bg-surface-hover text-muted hover:text-foreground transition-colors ${collapsed ? 'hidden' : ''}`}
                    aria-label="Collapse sidebar"
                >
                    <ChevronLeftIcon />
                </button>
            </div>

            {/* Navigation */}
            <nav className="flex-1 py-4 px-3 space-y-1 overflow-y-auto">
                {collapsed && (
                    <button
                        onClick={() => setCollapsed(false)}
                        className="w-full p-2 rounded-lg hover:bg-surface-hover text-muted hover:text-foreground transition-colors flex justify-center mb-2"
                        aria-label="Expand sidebar"
                    >
                        <ChevronRightIcon />
                    </button>
                )}
                {navItems.map((item) => {
                    const isActive = pathname === item.href || (item.href !== '/dashboard' && item.href !== '/products/add' && pathname.startsWith(item.href));
                    return (
                        <Link
                            key={item.href}
                            href={item.href}
                            className={`
                flex items-center gap-3 px-3 py-2.5 rounded-xl text-sm font-medium
                transition-all duration-200 group relative
                ${isActive
                                    ? 'bg-primary/10 text-primary'
                                    : 'text-muted hover:bg-surface-hover hover:text-foreground'
                                }
                ${collapsed ? 'justify-center px-2' : ''}
              `}
                        >
                            <span className={`flex-shrink-0 ${isActive ? 'text-primary' : 'text-muted group-hover:text-foreground'}`}>
                                {item.icon}
                            </span>
                            {!collapsed && <span>{item.label}</span>}
                            {isActive && (
                                <div className="absolute left-0 top-1/2 -translate-y-1/2 w-[3px] h-5 bg-primary rounded-r-full" />
                            )}
                            {collapsed && (
                                <div className="absolute left-full ml-2 px-2.5 py-1 bg-surface border border-border rounded-lg text-xs font-medium text-foreground whitespace-nowrap opacity-0 pointer-events-none group-hover:opacity-100 group-hover:pointer-events-auto transition-opacity shadow-lg z-50">
                                    {item.label}
                                </div>
                            )}
                        </Link>
                    );
                })}
            </nav>

            {/* Bottom section */}
            <div className="border-t border-border p-3 space-y-2">
                {/* Theme toggle */}
                <button
                    onClick={toggleTheme}
                    className={`
            w-full flex items-center gap-3 px-3 py-2.5 rounded-xl text-sm font-medium
            text-muted hover:bg-surface-hover hover:text-foreground transition-all duration-200
            ${collapsed ? 'justify-center px-2' : ''}
          `}
                >
                    {isDark ? <SunIcon /> : <MoonIcon />}
                    {!collapsed && <span>{isDark ? 'Light Mode' : 'Dark Mode'}</span>}
                </button>

                {/* User info */}
                <div className={`flex items-center gap-3 px-3 py-2 ${collapsed ? 'justify-center px-2' : ''}`}>
                    <div className="w-8 h-8 rounded-full bg-gradient-to-br from-primary to-accent flex items-center justify-center flex-shrink-0">
                        <span className="text-white text-xs font-bold">{user?.avatar}</span>
                    </div>
                    {!collapsed && (
                        <div className="flex-1 min-w-0">
                            <p className="text-sm font-medium text-foreground truncate">{user?.name}</p>
                            <p className="text-xs text-muted truncate">{role === 'MANAGER' ? 'Manager' : 'Store Keeper'}</p>
                        </div>
                    )}
                </div>

                {/* Logout */}
                <button
                    onClick={logout}
                    className={`
            w-full flex items-center gap-3 px-3 py-2.5 rounded-xl text-sm font-medium
            text-danger/70 hover:bg-danger/10 hover:text-danger transition-all duration-200
            ${collapsed ? 'justify-center px-2' : ''}
          `}
                >
                    <LogOutIcon />
                    {!collapsed && <span>Logout</span>}
                </button>
            </div>
        </aside>
    );
}
