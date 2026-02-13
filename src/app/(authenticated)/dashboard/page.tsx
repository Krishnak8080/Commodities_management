'use client';

import Header from '@/components/header';
import RouteGuard from '@/components/route-guard';
import { MOCK_DASHBOARD_STATS, MOCK_PRODUCTS } from '@/lib/mock-data';

const ArrowUpIcon = () => (
    <svg xmlns="http://www.w3.org/2000/svg" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
        <path d="m18 15-6-6-6 6" />
    </svg>
);

const ArrowDownIcon = () => (
    <svg xmlns="http://www.w3.org/2000/svg" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
        <path d="m6 9 6 6 6-6" />
    </svg>
);

export default function DashboardPage() {
    const stats = MOCK_DASHBOARD_STATS;
    const maxRevenue = Math.max(...stats.revenueHistory.map(r => r.revenue));

    const statCards = [
        {
            label: 'Total Products',
            value: stats.totalProducts.toString(),
            change: '+3',
            trend: 'up' as const,
            icon: (
                <svg xmlns="http://www.w3.org/2000/svg" width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                    <path d="M16.5 9.4 7.55 4.24" />
                    <path d="M21 16V8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.73l7 4a2 2 0 0 0 2 0l7-4A2 2 0 0 0 21 16z" />
                    <polyline points="3.29 7 12 12 20.71 7" />
                    <line x1="12" x2="12" y1="22" y2="12" />
                </svg>
            ),
            color: 'from-indigo-500 to-indigo-600',
            bgLight: 'bg-indigo-50 dark:bg-indigo-500/10',
            textColor: 'text-indigo-600 dark:text-indigo-400',
        },
        {
            label: 'Total Revenue',
            value: `₹${(stats.totalRevenue / 100000).toFixed(1)}L`,
            change: '+12.5%',
            trend: 'up' as const,
            icon: (
                <svg xmlns="http://www.w3.org/2000/svg" width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                    <line x1="12" x2="12" y1="2" y2="22" />
                    <path d="M17 5H9.5a3.5 3.5 0 0 0 0 7h5a3.5 3.5 0 0 1 0 7H6" />
                </svg>
            ),
            color: 'from-emerald-500 to-emerald-600',
            bgLight: 'bg-emerald-50 dark:bg-emerald-500/10',
            textColor: 'text-emerald-600 dark:text-emerald-400',
        },
        {
            label: 'Low Stock Alerts',
            value: stats.lowStockAlerts.toString(),
            change: '-1',
            trend: 'down' as const,
            icon: (
                <svg xmlns="http://www.w3.org/2000/svg" width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                    <path d="m21.73 18-8-14a2 2 0 0 0-3.48 0l-8 14A2 2 0 0 0 4 21h16a2 2 0 0 0 1.73-3Z" />
                    <path d="M12 9v4" />
                    <path d="M12 17h.01" />
                </svg>
            ),
            color: 'from-amber-500 to-amber-600',
            bgLight: 'bg-amber-50 dark:bg-amber-500/10',
            textColor: 'text-amber-600 dark:text-amber-400',
        },
        {
            label: 'Active Categories',
            value: stats.activeCategories.toString(),
            change: '+1',
            trend: 'up' as const,
            icon: (
                <svg xmlns="http://www.w3.org/2000/svg" width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                    <rect width="7" height="7" x="3" y="3" rx="1" />
                    <rect width="7" height="7" x="14" y="3" rx="1" />
                    <rect width="7" height="7" x="14" y="14" rx="1" />
                    <rect width="7" height="7" x="3" y="14" rx="1" />
                </svg>
            ),
            color: 'from-cyan-500 to-cyan-600',
            bgLight: 'bg-cyan-50 dark:bg-cyan-500/10',
            textColor: 'text-cyan-600 dark:text-cyan-400',
        },
    ];

    const lowStockProducts = MOCK_PRODUCTS.filter(p => p.status === 'low_stock' || p.status === 'out_of_stock');

    return (
        <RouteGuard allowedRoles={['MANAGER']}>
            <Header title="Dashboard" subtitle="Overview of your commodities operations" />
            <div className="p-6 space-y-6">
                {/* Stats Grid */}
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 stagger-children">
                    {statCards.map((card) => (
                        <div
                            key={card.label}
                            className="bg-surface border border-border rounded-2xl p-5 card-hover"
                        >
                            <div className="flex items-start justify-between mb-4">
                                <div className={`p-2.5 rounded-xl ${card.bgLight}`}>
                                    <span className={card.textColor}>{card.icon}</span>
                                </div>
                                <span className={`inline-flex items-center gap-0.5 text-xs font-semibold px-2 py-1 rounded-lg ${card.trend === 'up'
                                        ? 'text-emerald-600 dark:text-emerald-400 bg-emerald-50 dark:bg-emerald-500/10'
                                        : 'text-red-600 dark:text-red-400 bg-red-50 dark:bg-red-500/10'
                                    }`}>
                                    {card.trend === 'up' ? <ArrowUpIcon /> : <ArrowDownIcon />}
                                    {card.change}
                                </span>
                            </div>
                            <p className="text-2xl font-bold text-foreground">{card.value}</p>
                            <p className="text-sm text-muted mt-1">{card.label}</p>
                        </div>
                    ))}
                </div>

                {/* Charts Row */}
                <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
                    {/* Revenue Chart */}
                    <div className="lg:col-span-2 bg-surface border border-border rounded-2xl p-6 animate-fade-in">
                        <div className="flex items-center justify-between mb-6">
                            <div>
                                <h2 className="text-lg font-bold text-foreground">Revenue Trend</h2>
                                <p className="text-sm text-muted">Last 6 months performance</p>
                            </div>
                            <div className="text-right">
                                <p className="text-sm text-muted">This Month</p>
                                <p className="text-xl font-bold gradient-text">₹24.5L</p>
                            </div>
                        </div>
                        <div className="flex items-end gap-3 h-48">
                            {stats.revenueHistory.map((item, i) => (
                                <div key={item.month} className="flex-1 flex flex-col items-center gap-2">
                                    <span className="text-xs text-muted font-medium">₹{(item.revenue / 100000).toFixed(1)}L</span>
                                    <div
                                        className="w-full rounded-t-lg bg-gradient-to-t from-primary/80 to-primary/40 transition-all duration-500 hover:from-primary hover:to-primary/60"
                                        style={{
                                            height: `${(item.revenue / maxRevenue) * 100}%`,
                                            animationDelay: `${i * 0.1}s`,
                                        }}
                                    />
                                    <span className="text-xs text-muted">{item.month}</span>
                                </div>
                            ))}
                        </div>
                    </div>

                    {/* Category Breakdown */}
                    <div className="bg-surface border border-border rounded-2xl p-6 animate-fade-in">
                        <h2 className="text-lg font-bold text-foreground mb-1">Categories</h2>
                        <p className="text-sm text-muted mb-5">Product distribution</p>
                        <div className="space-y-3">
                            {stats.categoryBreakdown.map((cat) => {
                                const colors = ['bg-indigo-500', 'bg-emerald-500', 'bg-cyan-500', 'bg-amber-500', 'bg-rose-500', 'bg-purple-500', 'bg-teal-500', 'bg-orange-500'];
                                const colorIndex = stats.categoryBreakdown.indexOf(cat) % colors.length;
                                return (
                                    <div key={cat.category}>
                                        <div className="flex items-center justify-between mb-1">
                                            <span className="text-sm text-foreground">{cat.category}</span>
                                            <span className="text-xs text-muted font-medium">{cat.count} items</span>
                                        </div>
                                        <div className="h-2 bg-surface-hover rounded-full overflow-hidden">
                                            <div
                                                className={`h-full rounded-full ${colors[colorIndex]} transition-all duration-700`}
                                                style={{ width: `${cat.percentage}%` }}
                                            />
                                        </div>
                                    </div>
                                );
                            })}
                        </div>
                    </div>
                </div>

                {/* Bottom Row */}
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                    {/* Top Products */}
                    <div className="bg-surface border border-border rounded-2xl p-6 animate-fade-in">
                        <h2 className="text-lg font-bold text-foreground mb-1">Top Products</h2>
                        <p className="text-sm text-muted mb-5">By revenue this month</p>
                        <div className="space-y-3">
                            {stats.topProducts.map((product, index) => (
                                <div key={product.name} className="flex items-center gap-4 p-3 rounded-xl hover:bg-surface-hover transition-colors">
                                    <div className={`w-8 h-8 rounded-lg flex items-center justify-center text-sm font-bold ${index === 0 ? 'bg-amber-100 text-amber-700 dark:bg-amber-500/20 dark:text-amber-400' :
                                            index === 1 ? 'bg-slate-100 text-slate-600 dark:bg-slate-500/20 dark:text-slate-400' :
                                                index === 2 ? 'bg-orange-100 text-orange-700 dark:bg-orange-500/20 dark:text-orange-400' :
                                                    'bg-surface-hover text-muted'
                                        }`}>
                                        {index + 1}
                                    </div>
                                    <div className="flex-1 min-w-0">
                                        <p className="text-sm font-medium text-foreground truncate">{product.name}</p>
                                        <p className="text-xs text-muted">{product.sales} units sold</p>
                                    </div>
                                    <p className="text-sm font-semibold text-foreground">₹{(product.revenue / 1000).toFixed(1)}K</p>
                                </div>
                            ))}
                        </div>
                    </div>

                    {/* Low Stock Alerts */}
                    <div className="bg-surface border border-border rounded-2xl p-6 animate-fade-in">
                        <div className="flex items-center gap-2 mb-1">
                            <h2 className="text-lg font-bold text-foreground">Stock Alerts</h2>
                            <span className="px-2 py-0.5 rounded-full bg-danger/10 text-danger text-xs font-semibold">{lowStockProducts.length}</span>
                        </div>
                        <p className="text-sm text-muted mb-5">Products requiring attention</p>
                        <div className="space-y-3">
                            {lowStockProducts.map((product) => (
                                <div key={product.id} className="flex items-center gap-4 p-3 rounded-xl hover:bg-surface-hover transition-colors">
                                    <div className={`w-10 h-10 rounded-xl flex items-center justify-center text-lg ${product.status === 'out_of_stock'
                                            ? 'bg-red-50 dark:bg-red-500/10'
                                            : 'bg-amber-50 dark:bg-amber-500/10'
                                        }`}>
                                        {product.status === 'out_of_stock' ? '🔴' : '🟡'}
                                    </div>
                                    <div className="flex-1 min-w-0">
                                        <p className="text-sm font-medium text-foreground truncate">{product.name}</p>
                                        <p className="text-xs text-muted">{product.sku} · {product.category}</p>
                                    </div>
                                    <span className={`text-xs font-semibold px-2.5 py-1 rounded-lg ${product.status === 'out_of_stock'
                                            ? 'badge-out-of-stock'
                                            : 'badge-low-stock'
                                        }`}>
                                        {product.stock === 0 ? 'Out of Stock' : `${product.stock} left`}
                                    </span>
                                </div>
                            ))}
                        </div>
                    </div>
                </div>
            </div>
        </RouteGuard>
    );
}
