'use client';

import { useAuth } from '@/context/auth-context';

const BellIcon = () => (
    <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <path d="M6 8a6 6 0 0 1 12 0c0 7 3 9 3 9H3s3-2 3-9" />
        <path d="M10.3 21a1.94 1.94 0 0 0 3.4 0" />
    </svg>
);

const SearchIcon = () => (
    <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <circle cx="11" cy="11" r="8" />
        <path d="m21 21-4.3-4.3" />
    </svg>
);

interface HeaderProps {
    title: string;
    subtitle?: string;
}

export default function Header({ title, subtitle }: HeaderProps) {
    const { user, role } = useAuth();

    return (
        <header className="sticky top-0 z-30 bg-background/80 backdrop-blur-xl border-b border-border">
            <div className="flex items-center justify-between h-16 px-6">
                {/* Left: Title */}
                <div>
                    <h1 className="text-xl font-bold text-foreground">{title}</h1>
                    {subtitle && <p className="text-xs text-muted mt-0.5">{subtitle}</p>}
                </div>

                {/* Right: Search + Notifications + User */}
                <div className="flex items-center gap-3">
                    {/* Search */}
                    <div className="hidden md:flex items-center gap-2 bg-surface border border-border rounded-xl px-3 py-2 w-64 focus-within:border-primary/50 focus-within:ring-2 focus-within:ring-primary/10 transition-all">
                        <SearchIcon />
                        <input
                            type="text"
                            placeholder="Search..."
                            className="bg-transparent text-sm text-foreground placeholder:text-muted outline-none w-full"
                        />
                        <kbd className="hidden lg:inline text-[10px] text-muted bg-surface-hover px-1.5 py-0.5 rounded font-mono">⌘K</kbd>
                    </div>

                    {/* Notifications */}
                    <button className="relative p-2 rounded-xl hover:bg-surface-hover text-muted hover:text-foreground transition-colors" aria-label="Notifications">
                        <BellIcon />
                        <span className="absolute top-1.5 right-1.5 w-2 h-2 bg-danger rounded-full" />
                    </button>

                    {/* User pill */}
                    <div className="flex items-center gap-2 bg-surface border border-border rounded-xl px-3 py-1.5">
                        <div className="w-7 h-7 rounded-full bg-gradient-to-br from-primary to-accent flex items-center justify-center">
                            <span className="text-white text-[10px] font-bold">{user?.avatar}</span>
                        </div>
                        <div className="hidden sm:block">
                            <p className="text-xs font-medium text-foreground leading-tight">{user?.name}</p>
                            <p className="text-[10px] text-muted leading-tight">
                                {role === 'MANAGER' ? 'Manager' : 'Store Keeper'}
                            </p>
                        </div>
                    </div>
                </div>
            </div>
        </header>
    );
}
