'use client';

import { useState, FormEvent } from 'react';
import { useRouter, useParams } from 'next/navigation';
import Header from '@/components/header';
import { MOCK_PRODUCTS, PRODUCT_CATEGORIES } from '@/lib/mock-data';

export default function EditProductPage() {
    const router = useRouter();
    const params = useParams();
    const id = params.id as string;
    const product = MOCK_PRODUCTS.find(p => p.id === id);

    const [isSubmitting, setIsSubmitting] = useState(false);
    const [showSuccess, setShowSuccess] = useState(false);
    const [formData, setFormData] = useState({
        name: product?.name || '',
        category: product?.category || '',
        price: product?.price.toString() || '',
        stock: product?.stock.toString() || '',
        sku: product?.sku || '',
        description: product?.description || '',
    });
    const [errors, setErrors] = useState<Record<string, string>>({});

    if (!product) {
        return (
            <>
                <Header title="Edit Product" />
                <div className="flex items-center justify-center min-h-[60vh] animate-fade-in">
                    <div className="text-center">
                        <div className="text-5xl mb-4">🔍</div>
                        <h2 className="text-xl font-bold text-foreground mb-1">Product Not Found</h2>
                        <p className="text-sm text-muted mb-4">The product you&apos;re looking for doesn&apos;t exist.</p>
                        <button
                            onClick={() => router.push('/products')}
                            className="px-4 py-2 text-sm font-medium text-primary hover:text-primary-light transition-colors"
                        >
                            ← Back to Products
                        </button>
                    </div>
                </div>
            </>
        );
    }

    const validate = () => {
        const newErrors: Record<string, string> = {};
        if (!formData.name.trim()) newErrors.name = 'Product name is required';
        if (!formData.category) newErrors.category = 'Category is required';
        if (!formData.price || parseFloat(formData.price) <= 0) newErrors.price = 'Valid price is required';
        if (!formData.stock || parseInt(formData.stock) < 0) newErrors.stock = 'Valid stock quantity is required';
        if (!formData.sku.trim()) newErrors.sku = 'SKU is required';
        if (!formData.description.trim()) newErrors.description = 'Description is required';
        setErrors(newErrors);
        return Object.keys(newErrors).length === 0;
    };

    const handleSubmit = async (e: FormEvent) => {
        e.preventDefault();
        if (!validate()) return;
        setIsSubmitting(true);
        await new Promise(resolve => setTimeout(resolve, 1000));
        setIsSubmitting(false);
        setShowSuccess(true);
        setTimeout(() => router.push('/products'), 1500);
    };

    const handleChange = (field: string, value: string) => {
        setFormData(prev => ({ ...prev, [field]: value }));
        if (errors[field]) setErrors(prev => ({ ...prev, [field]: '' }));
    };

    if (showSuccess) {
        return (
            <>
                <Header title="Edit Product" />
                <div className="flex items-center justify-center min-h-[60vh] animate-fade-in">
                    <div className="text-center">
                        <div className="w-16 h-16 rounded-full bg-success/10 flex items-center justify-center mx-auto mb-4">
                            <svg xmlns="http://www.w3.org/2000/svg" width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="text-success">
                                <path d="M22 11.08V12a10 10 0 1 1-5.93-9.14" />
                                <polyline points="22 4 12 14.01 9 11.01" />
                            </svg>
                        </div>
                        <h2 className="text-xl font-bold text-foreground mb-1">Product Updated!</h2>
                        <p className="text-sm text-muted">Redirecting to products list...</p>
                    </div>
                </div>
            </>
        );
    }

    return (
        <>
            <Header title="Edit Product" subtitle={`Editing: ${product.name}`} />
            <div className="p-6 max-w-2xl mx-auto animate-fade-in">
                <div className="bg-surface border border-border rounded-2xl p-6">
                    <form onSubmit={handleSubmit} className="space-y-5">
                        {/* Name */}
                        <div>
                            <label htmlFor="name" className="block text-sm font-medium text-foreground mb-1.5">
                                Product Name <span className="text-danger">*</span>
                            </label>
                            <input
                                id="name"
                                type="text"
                                value={formData.name}
                                onChange={(e) => handleChange('name', e.target.value)}
                                className={`w-full px-4 py-3 bg-background border ${errors.name ? 'border-danger' : 'border-border'} rounded-xl text-foreground outline-none focus:border-primary/50 focus:ring-2 focus:ring-primary/10 transition-all text-sm`}
                            />
                            {errors.name && <p className="text-xs text-danger mt-1">{errors.name}</p>}
                        </div>

                        {/* Category & SKU */}
                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                            <div>
                                <label htmlFor="category" className="block text-sm font-medium text-foreground mb-1.5">
                                    Category <span className="text-danger">*</span>
                                </label>
                                <select
                                    id="category"
                                    value={formData.category}
                                    onChange={(e) => handleChange('category', e.target.value)}
                                    className={`w-full px-4 py-3 bg-background border ${errors.category ? 'border-danger' : 'border-border'} rounded-xl text-foreground outline-none focus:border-primary/50 cursor-pointer text-sm`}
                                >
                                    <option value="">Select category</option>
                                    {PRODUCT_CATEGORIES.map(cat => (
                                        <option key={cat} value={cat}>{cat}</option>
                                    ))}
                                </select>
                                {errors.category && <p className="text-xs text-danger mt-1">{errors.category}</p>}
                            </div>
                            <div>
                                <label htmlFor="sku" className="block text-sm font-medium text-foreground mb-1.5">
                                    SKU <span className="text-danger">*</span>
                                </label>
                                <input
                                    id="sku"
                                    type="text"
                                    value={formData.sku}
                                    onChange={(e) => handleChange('sku', e.target.value)}
                                    className={`w-full px-4 py-3 bg-background border ${errors.sku ? 'border-danger' : 'border-border'} rounded-xl text-foreground outline-none focus:border-primary/50 focus:ring-2 focus:ring-primary/10 transition-all text-sm`}
                                />
                                {errors.sku && <p className="text-xs text-danger mt-1">{errors.sku}</p>}
                            </div>
                        </div>

                        {/* Price & Stock */}
                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                            <div>
                                <label htmlFor="price" className="block text-sm font-medium text-foreground mb-1.5">
                                    Price (₹) <span className="text-danger">*</span>
                                </label>
                                <input
                                    id="price"
                                    type="number"
                                    step="0.01"
                                    min="0"
                                    value={formData.price}
                                    onChange={(e) => handleChange('price', e.target.value)}
                                    className={`w-full px-4 py-3 bg-background border ${errors.price ? 'border-danger' : 'border-border'} rounded-xl text-foreground outline-none focus:border-primary/50 focus:ring-2 focus:ring-primary/10 transition-all text-sm`}
                                />
                                {errors.price && <p className="text-xs text-danger mt-1">{errors.price}</p>}
                            </div>
                            <div>
                                <label htmlFor="stock" className="block text-sm font-medium text-foreground mb-1.5">
                                    Stock Quantity <span className="text-danger">*</span>
                                </label>
                                <input
                                    id="stock"
                                    type="number"
                                    min="0"
                                    value={formData.stock}
                                    onChange={(e) => handleChange('stock', e.target.value)}
                                    className={`w-full px-4 py-3 bg-background border ${errors.stock ? 'border-danger' : 'border-border'} rounded-xl text-foreground outline-none focus:border-primary/50 focus:ring-2 focus:ring-primary/10 transition-all text-sm`}
                                />
                                {errors.stock && <p className="text-xs text-danger mt-1">{errors.stock}</p>}
                            </div>
                        </div>

                        {/* Description */}
                        <div>
                            <label htmlFor="description" className="block text-sm font-medium text-foreground mb-1.5">
                                Description <span className="text-danger">*</span>
                            </label>
                            <textarea
                                id="description"
                                rows={4}
                                value={formData.description}
                                onChange={(e) => handleChange('description', e.target.value)}
                                className={`w-full px-4 py-3 bg-background border ${errors.description ? 'border-danger' : 'border-border'} rounded-xl text-foreground outline-none focus:border-primary/50 focus:ring-2 focus:ring-primary/10 transition-all text-sm resize-none`}
                            />
                            {errors.description && <p className="text-xs text-danger mt-1">{errors.description}</p>}
                        </div>

                        {/* Actions */}
                        <div className="flex items-center gap-3 pt-2">
                            <button
                                type="submit"
                                disabled={isSubmitting}
                                className="flex-1 py-3 px-4 bg-gradient-to-r from-primary to-primary-dark hover:from-primary-light hover:to-primary rounded-xl text-white font-semibold text-sm transition-all disabled:opacity-50 disabled:cursor-not-allowed shadow-lg shadow-primary/20"
                            >
                                {isSubmitting ? (
                                    <span className="flex items-center justify-center gap-2">
                                        <div className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                                        Updating Product...
                                    </span>
                                ) : (
                                    'Update Product'
                                )}
                            </button>
                            <button
                                type="button"
                                onClick={() => router.back()}
                                className="px-6 py-3 bg-surface border border-border rounded-xl text-foreground font-medium text-sm hover:bg-surface-hover transition-colors"
                            >
                                Cancel
                            </button>
                        </div>
                    </form>
                </div>
            </div>
        </>
    );
}
