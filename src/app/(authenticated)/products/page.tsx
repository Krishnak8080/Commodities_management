'use client';

import { useState, useMemo } from 'react';
import Link from 'next/link';
import Header from '@/components/header';
import { MOCK_PRODUCTS, PRODUCT_CATEGORIES } from '@/lib/mock-data';
import { Product } from '@/lib/types';

const GridIcon = () => (
    <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <rect width="7" height="7" x="3" y="3" rx="1" /><rect width="7" height="7" x="14" y="3" rx="1" />
        <rect width="7" height="7" x="14" y="14" rx="1" /><rect width="7" height="7" x="3" y="14" rx="1" />
    </svg>
);

const ListIcon = () => (
    <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <line x1="8" x2="21" y1="6" y2="6" /><line x1="8" x2="21" y1="12" y2="12" />
        <line x1="8" x2="21" y1="18" y2="18" /><line x1="3" x2="3.01" y1="6" y2="6" />
        <line x1="3" x2="3.01" y1="12" y2="12" /><line x1="3" x2="3.01" y1="18" y2="18" />
    </svg>
);

const SearchIcon = () => (
    <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <circle cx="11" cy="11" r="8" /><path d="m21 21-4.3-4.3" />
    </svg>
);

const PlusIcon = () => (
    <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <path d="M5 12h14" /><path d="M12 5v14" />
    </svg>
);

const EditIcon = () => (
    <svg xmlns="http://www.w3.org/2000/svg" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <path d="M17 3a2.85 2.83 0 1 1 4 4L7.5 20.5 2 22l1.5-5.5Z" />
        <path d="m15 5 4 4" />
    </svg>
);

function getStatusBadge(status: Product['status']) {
    switch (status) {
        case 'in_stock':
            return <span className="badge-in-stock text-xs font-semibold px-2.5 py-1 rounded-lg">In Stock</span>;
        case 'low_stock':
            return <span className="badge-low-stock text-xs font-semibold px-2.5 py-1 rounded-lg">Low Stock</span>;
        case 'out_of_stock':
            return <span className="badge-out-of-stock text-xs font-semibold px-2.5 py-1 rounded-lg">Out of Stock</span>;
    }
}

function getCategoryEmoji(category: string) {
    const map: Record<string, string> = {
        'Grains & Cereals': '🌾',
        'Oils & Fats': '🫒',
        'Metals': '⚙️',
        'Energy': '⚡',
        'Dairy': '🥛',
        'Spices': '🌶️',
        'Beverages': '☕',
        'Sweeteners': '🍯',
    };
    return map[category] || '📦';
}

export default function ProductsPage() {
    const [viewMode, setViewMode] = useState<'grid' | 'list'>('grid');
    const [searchQuery, setSearchQuery] = useState('');
    const [selectedCategory, setSelectedCategory] = useState<string>('all');
    const [selectedStatus, setSelectedStatus] = useState<string>('all');
    const [currentPage, setCurrentPage] = useState(1);
    const itemsPerPage = 8;

    const filteredProducts = useMemo(() => {
        return MOCK_PRODUCTS.filter(product => {
            const matchSearch = product.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
                product.sku.toLowerCase().includes(searchQuery.toLowerCase());
            const matchCategory = selectedCategory === 'all' || product.category === selectedCategory;
            const matchStatus = selectedStatus === 'all' || product.status === selectedStatus;
            return matchSearch && matchCategory && matchStatus;
        });
    }, [searchQuery, selectedCategory, selectedStatus]);

    const totalPages = Math.ceil(filteredProducts.length / itemsPerPage);
    const paginatedProducts = filteredProducts.slice(
        (currentPage - 1) * itemsPerPage,
        currentPage * itemsPerPage
    );

    return (
        <>
            <Header title="Products" subtitle="Manage your commodities inventory" />
            <div className="p-6 space-y-6">
                {/* Toolbar */}
                <div className="flex flex-col sm:flex-row items-start sm:items-center gap-4">
                    {/* Search */}
                    <div className="flex items-center gap-2 bg-surface border border-border rounded-xl px-3 py-2.5 flex-1 max-w-md focus-within:border-primary/50 focus-within:ring-2 focus-within:ring-primary/10 transition-all">
                        <SearchIcon />
                        <input
                            type="text"
                            placeholder="Search products by name or SKU..."
                            value={searchQuery}
                            onChange={(e) => { setSearchQuery(e.target.value); setCurrentPage(1); }}
                            className="bg-transparent text-sm text-foreground placeholder:text-muted outline-none w-full"
                        />
                    </div>

                    {/* Filters */}
                    <div className="flex items-center gap-3 flex-wrap">
                        <select
                            value={selectedCategory}
                            onChange={(e) => { setSelectedCategory(e.target.value); setCurrentPage(1); }}
                            className="bg-surface border border-border rounded-xl px-3 py-2.5 text-sm text-foreground outline-none focus:border-primary/50 cursor-pointer"
                        >
                            <option value="all">All Categories</option>
                            {PRODUCT_CATEGORIES.map(cat => (
                                <option key={cat} value={cat}>{cat}</option>
                            ))}
                        </select>

                        <select
                            value={selectedStatus}
                            onChange={(e) => { setSelectedStatus(e.target.value); setCurrentPage(1); }}
                            className="bg-surface border border-border rounded-xl px-3 py-2.5 text-sm text-foreground outline-none focus:border-primary/50 cursor-pointer"
                        >
                            <option value="all">All Status</option>
                            <option value="in_stock">In Stock</option>
                            <option value="low_stock">Low Stock</option>
                            <option value="out_of_stock">Out of Stock</option>
                        </select>

                        {/* View toggle */}
                        <div className="flex items-center bg-surface border border-border rounded-xl overflow-hidden">
                            <button
                                onClick={() => setViewMode('grid')}
                                className={`p-2.5 transition-colors ${viewMode === 'grid' ? 'bg-primary/10 text-primary' : 'text-muted hover:text-foreground'}`}
                            >
                                <GridIcon />
                            </button>
                            <button
                                onClick={() => setViewMode('list')}
                                className={`p-2.5 transition-colors ${viewMode === 'list' ? 'bg-primary/10 text-primary' : 'text-muted hover:text-foreground'}`}
                            >
                                <ListIcon />
                            </button>
                        </div>

                        {/* Add product button */}
                        <Link
                            href="/products/add"
                            className="flex items-center gap-2 px-4 py-2.5 bg-gradient-to-r from-primary to-primary-dark hover:from-primary-light hover:to-primary text-white text-sm font-semibold rounded-xl transition-all shadow-lg shadow-primary/20 hover:shadow-primary/30 hover:scale-[1.02] active:scale-[0.98]"
                        >
                            <PlusIcon />
                            Add Product
                        </Link>
                    </div>
                </div>

                {/* Results count */}
                <p className="text-sm text-muted">
                    Showing {paginatedProducts.length} of {filteredProducts.length} products
                </p>

                {/* Grid View */}
                {viewMode === 'grid' && (
                    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4 stagger-children">
                        {paginatedProducts.map((product) => (
                            <div key={product.id} className="bg-surface border border-border rounded-2xl overflow-hidden card-hover group">
                                {/* Product image placeholder */}
                                <div className="h-40 bg-gradient-to-br from-surface-hover to-surface flex items-center justify-center text-4xl relative overflow-hidden">
                                    <span className="relative z-10">{getCategoryEmoji(product.category)}</span>
                                    <div className="absolute inset-0 bg-gradient-to-t from-surface via-transparent to-transparent" />
                                </div>
                                <div className="p-4">
                                    <div className="flex items-start justify-between mb-2">
                                        <div className="flex-1 min-w-0">
                                            <h3 className="text-sm font-semibold text-foreground truncate">{product.name}</h3>
                                            <p className="text-xs text-muted mt-0.5">{product.sku} · {product.category}</p>
                                        </div>
                                        <Link
                                            href={`/products/edit/${product.id}`}
                                            className="p-1.5 rounded-lg hover:bg-surface-hover text-muted hover:text-primary transition-colors opacity-0 group-hover:opacity-100"
                                        >
                                            <EditIcon />
                                        </Link>
                                    </div>
                                    <p className="text-xs text-muted line-clamp-2 mb-3">{product.description}</p>
                                    <div className="flex items-center justify-between">
                                        <p className="text-lg font-bold text-foreground">₹{product.price.toLocaleString()}</p>
                                        {getStatusBadge(product.status)}
                                    </div>
                                    <div className="flex items-center justify-between mt-2 pt-2 border-t border-border">
                                        <p className="text-xs text-muted">Stock: <span className="font-medium text-foreground">{product.stock}</span></p>
                                        <p className="text-xs text-muted">{new Date(product.updatedAt).toLocaleDateString()}</p>
                                    </div>
                                </div>
                            </div>
                        ))}
                    </div>
                )}

                {/* List View */}
                {viewMode === 'list' && (
                    <div className="bg-surface border border-border rounded-2xl overflow-hidden">
                        <table className="w-full">
                            <thead>
                                <tr className="border-b border-border">
                                    <th className="text-left text-xs font-semibold text-muted uppercase tracking-wider px-5 py-3">Product</th>
                                    <th className="text-left text-xs font-semibold text-muted uppercase tracking-wider px-5 py-3 hidden md:table-cell">Category</th>
                                    <th className="text-left text-xs font-semibold text-muted uppercase tracking-wider px-5 py-3">Price</th>
                                    <th className="text-left text-xs font-semibold text-muted uppercase tracking-wider px-5 py-3 hidden sm:table-cell">Stock</th>
                                    <th className="text-left text-xs font-semibold text-muted uppercase tracking-wider px-5 py-3">Status</th>
                                    <th className="text-left text-xs font-semibold text-muted uppercase tracking-wider px-5 py-3 w-16">Edit</th>
                                </tr>
                            </thead>
                            <tbody className="stagger-children">
                                {paginatedProducts.map((product) => (
                                    <tr key={product.id} className="border-b border-border last:border-b-0 hover:bg-surface-hover transition-colors">
                                        <td className="px-5 py-3">
                                            <div className="flex items-center gap-3">
                                                <div className="w-9 h-9 rounded-lg bg-surface-hover flex items-center justify-center text-lg flex-shrink-0">
                                                    {getCategoryEmoji(product.category)}
                                                </div>
                                                <div className="min-w-0">
                                                    <p className="text-sm font-medium text-foreground truncate">{product.name}</p>
                                                    <p className="text-xs text-muted">{product.sku}</p>
                                                </div>
                                            </div>
                                        </td>
                                        <td className="px-5 py-3 hidden md:table-cell">
                                            <span className="text-sm text-muted">{product.category}</span>
                                        </td>
                                        <td className="px-5 py-3">
                                            <span className="text-sm font-semibold text-foreground">₹{product.price.toLocaleString()}</span>
                                        </td>
                                        <td className="px-5 py-3 hidden sm:table-cell">
                                            <span className="text-sm text-foreground">{product.stock}</span>
                                        </td>
                                        <td className="px-5 py-3">{getStatusBadge(product.status)}</td>
                                        <td className="px-5 py-3">
                                            <Link
                                                href={`/products/edit/${product.id}`}
                                                className="p-1.5 rounded-lg hover:bg-primary/10 text-muted hover:text-primary transition-colors inline-flex"
                                            >
                                                <EditIcon />
                                            </Link>
                                        </td>
                                    </tr>
                                ))}
                            </tbody>
                        </table>
                    </div>
                )}

                {/* Empty state */}
                {filteredProducts.length === 0 && (
                    <div className="flex flex-col items-center justify-center py-16 text-center animate-fade-in">
                        <div className="text-5xl mb-4">📦</div>
                        <h3 className="text-lg font-semibold text-foreground mb-1">No products found</h3>
                        <p className="text-sm text-muted mb-4">Try adjusting your search or filter criteria</p>
                        <button
                            onClick={() => { setSearchQuery(''); setSelectedCategory('all'); setSelectedStatus('all'); }}
                            className="px-4 py-2 text-sm font-medium text-primary hover:text-primary-light transition-colors"
                        >
                            Clear all filters
                        </button>
                    </div>
                )}

                {/* Pagination */}
                {totalPages > 1 && (
                    <div className="flex items-center justify-center gap-2">
                        <button
                            onClick={() => setCurrentPage(p => Math.max(1, p - 1))}
                            disabled={currentPage === 1}
                            className="px-3 py-2 text-sm rounded-xl bg-surface border border-border hover:bg-surface-hover text-foreground disabled:opacity-40 disabled:cursor-not-allowed transition-colors"
                        >
                            Previous
                        </button>
                        {Array.from({ length: totalPages }, (_, i) => i + 1).map(page => (
                            <button
                                key={page}
                                onClick={() => setCurrentPage(page)}
                                className={`w-9 h-9 text-sm rounded-xl font-medium transition-colors ${currentPage === page
                                        ? 'bg-primary text-white'
                                        : 'bg-surface border border-border hover:bg-surface-hover text-foreground'
                                    }`}
                            >
                                {page}
                            </button>
                        ))}
                        <button
                            onClick={() => setCurrentPage(p => Math.min(totalPages, p + 1))}
                            disabled={currentPage === totalPages}
                            className="px-3 py-2 text-sm rounded-xl bg-surface border border-border hover:bg-surface-hover text-foreground disabled:opacity-40 disabled:cursor-not-allowed transition-colors"
                        >
                            Next
                        </button>
                    </div>
                )}
            </div>
        </>
    );
}
