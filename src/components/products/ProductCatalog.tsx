import React, { useState } from 'react';
import { 
  Package, 
  Plus, 
  Search, 
  Edit3, 
  Trash2, 
  Sparkles, 
  AlertCircle, 
  Star, 
  Check, 
  Flame, 
  Layers,
  X
} from 'lucide-react';
import { Product } from '../../types';

interface ProductCatalogProps {
  products: Product[];
  onAddProduct: (product: Product) => void;
  onUpdateProduct: (product: Product) => void;
  onDeleteProduct: (productId: string) => void;
}

export const ProductCatalog: React.FC<ProductCatalogProps> = ({
  products,
  onAddProduct,
  onUpdateProduct,
  onDeleteProduct,
}) => {
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('ALL');
  const [editingProduct, setEditingProduct] = useState<Product | null>(null);
  const [isModalOpen, setIsModalOpen] = useState(false);

  // Form State
  const [formData, setFormData] = useState<Partial<Product>>({
    name: '',
    category: 'Facial Serums',
    price: 1299,
    costPrice: 350,
    stock: 50,
    salesVelocity: 'NORMAL',
    rating: 4.8,
    reviewCount: 12,
    description: '',
    tags: ['New Arrival'],
    imageUrl: 'https://images.unsplash.com/photo-1620916566398-39f1143ab7be?auto=format&fit=crop&w=600&q=80',
  });

  const categories = ['ALL', ...Array.from(new Set(products.map((p) => p.category)))];

  const filteredProducts = products.filter((p) => {
    const matchesSearch = p.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      p.description.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesCat = selectedCategory === 'ALL' || p.category === selectedCategory;
    return matchesSearch && matchesCat;
  });

  const handleOpenAddModal = () => {
    setEditingProduct(null);
    setFormData({
      id: `prod-${Date.now()}`,
      name: '',
      category: 'Facial Serums',
      price: 1299,
      costPrice: 350,
      stock: 50,
      salesVelocity: 'NORMAL',
      rating: 4.9,
      reviewCount: 1,
      description: '',
      tags: ['New Arrival', 'Clean Beauty'],
      imageUrl: 'https://images.unsplash.com/photo-1608248597359-0f0f5b1c55d0?auto=format&fit=crop&w=600&q=80',
    });
    setIsModalOpen(true);
  };

  const handleOpenEditModal = (prod: Product) => {
    setEditingProduct(prod);
    setFormData({ ...prod });
    setIsModalOpen(true);
  };

  const handleSaveProduct = (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.name?.trim()) return;

    if (editingProduct) {
      onUpdateProduct(formData as Product);
    } else {
      onAddProduct(formData as Product);
    }
    setIsModalOpen(false);
  };

  const handleGenerateAiDescription = () => {
    const name = formData.name || 'Botanical Skincare Essence';
    const cat = formData.category || 'Skincare';
    setFormData((prev) => ({
      ...prev,
      description: `High-potency ${name} formulated for daily skin revitalization. Clinically tested active botanicals hydrate at the cellular level while fortifying your moisture barrier with antioxidant protection.`,
      tags: [...(prev.tags || []), 'AI-Crafted', 'Dermatologist Tested'],
    }));
  };

  return (
    <div id="product-catalog-view" className="space-y-6">
      {/* Header Banner */}
      <div className="rounded-2xl border border-[#262626] bg-[#121212] p-6 flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-md text-[10px] font-black uppercase tracking-widest bg-indigo-500/10 text-indigo-300 border border-indigo-500/30 mb-2">
            <Package className="w-3.5 h-3.5 text-indigo-400" />
            Product & Inventory Velocity Matrix
          </div>
          <h1 className="text-xl sm:text-2xl font-black text-white tracking-tight">
            Store Catalog & Merchandising Engine
          </h1>
          <p className="text-xs sm:text-sm text-zinc-400 max-w-2xl mt-1 font-normal">
            Manage SKUs, monitor real-time inventory health, and leverage AI copy generation for conversion-optimized product descriptions.
          </p>
        </div>

        <button
          onClick={handleOpenAddModal}
          className="flex items-center gap-2 px-4 py-2.5 rounded-xl bg-white text-black hover:bg-zinc-200 text-xs sm:text-sm font-black shadow-md active:scale-95 transition-all self-start md:self-auto"
        >
          <Plus className="w-4 h-4" />
          <span>Add New Product</span>
        </button>
      </div>

      {/* Filters Bar */}
      <div className="flex flex-col sm:flex-row items-center justify-between gap-3 p-4 rounded-xl border border-[#262626] bg-[#121212]">
        <div className="relative w-full sm:w-72">
          <Search className="w-4 h-4 absolute left-3 top-1/2 -translate-y-1/2 text-zinc-400" />
          <input
            type="text"
            placeholder="Search products by title, tag, or ingredient..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="w-full bg-[#18181B] border border-[#262626] rounded-xl pl-9 pr-4 py-2 text-xs sm:text-sm text-white placeholder-zinc-500 focus:outline-none focus:border-white font-medium"
          />
        </div>

        <div className="flex items-center gap-2 overflow-x-auto w-full sm:w-auto no-scrollbar">
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => setSelectedCategory(cat)}
              className={`px-3 py-1.5 rounded-lg text-xs font-black uppercase tracking-wider whitespace-nowrap transition-all ${
                selectedCategory === cat
                  ? 'bg-white text-black shadow-sm'
                  : 'bg-[#18181B] text-zinc-400 hover:text-white border border-[#262626]'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>
      </div>

      {/* Product Cards Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
        {filteredProducts.map((product) => {
          const margin = Math.round(((product.price - product.costPrice) / product.price) * 100);
          return (
            <div
              key={product.id}
              className="rounded-2xl border border-[#262626] bg-[#121212] overflow-hidden flex flex-col justify-between hover:border-zinc-700 transition-all shadow-md group"
            >
              <div>
                {/* Image & Velocity Tag */}
                <div className="relative h-44 w-full bg-[#18181B] overflow-hidden">
                  <img
                    src={product.imageUrl}
                    alt={product.name}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                  />
                  <div className="absolute top-3 left-3 flex items-center gap-1.5">
                    <span
                      className={`px-2.5 py-1 rounded text-[10px] font-black uppercase tracking-wider shadow-md ${
                        product.salesVelocity === 'FAST'
                          ? 'bg-emerald-500 text-black'
                          : product.salesVelocity === 'SLOW'
                          ? 'bg-amber-500 text-black'
                          : 'bg-[#0A0A0A] text-zinc-200 border border-[#262626]'
                      }`}
                    >
                      {product.salesVelocity === 'FAST' && <Flame className="w-3 h-3 inline mr-1" />}
                      {product.salesVelocity} VELOCITY
                    </span>
                  </div>

                  <div className="absolute top-3 right-3 px-2 py-1 rounded-md bg-black/80 backdrop-blur-md text-amber-400 text-xs font-black flex items-center gap-1">
                    <Star className="w-3.5 h-3.5 fill-amber-400" />
                    <span>{product.rating}</span>
                    <span className="text-zinc-500 text-[10px] font-mono">({product.reviewCount})</span>
                  </div>
                </div>

                {/* Details */}
                <div className="p-4 space-y-2.5">
                  <div>
                    <span className="text-[10px] font-black text-indigo-400 uppercase tracking-widest block">
                      {product.category}
                    </span>
                    <h3 className="text-sm font-black text-white mt-0.5 leading-snug">{product.name}</h3>
                  </div>

                  <p className="text-xs text-zinc-300 line-clamp-2 leading-relaxed font-normal">
                    {product.description}
                  </p>

                  {/* Pricing & Stock Stats */}
                  <div className="pt-2 grid grid-cols-3 gap-2 text-center text-xs">
                    <div className="p-2 rounded-lg bg-[#18181B] border border-[#262626]">
                      <span className="text-[10px] font-black uppercase tracking-wider text-zinc-400 block">Retail</span>
                      <strong className="text-white font-mono font-bold">₹{product.price.toLocaleString('en-IN')}</strong>
                    </div>
                    <div className="p-2 rounded-lg bg-[#18181B] border border-[#262626]">
                      <span className="text-[10px] font-black uppercase tracking-wider text-zinc-400 block">Margin</span>
                      <strong className="text-emerald-400 font-mono font-bold">{margin}%</strong>
                    </div>
                    <div className="p-2 rounded-lg bg-[#18181B] border border-[#262626]">
                      <span className="text-[10px] font-black uppercase tracking-wider text-zinc-400 block">Stock</span>
                      <strong className={`font-mono font-bold ${product.stock < 25 ? 'text-amber-400' : 'text-zinc-200'}`}>
                        {product.stock}
                      </strong>
                    </div>
                  </div>
                </div>
              </div>

              {/* Actions Footer */}
              <div className="p-4 pt-2 border-t border-[#262626] flex items-center justify-between">
                <div className="flex flex-wrap gap-1">
                  {product.tags.slice(0, 2).map((t, idx) => (
                    <span key={idx} className="text-[10px] font-bold uppercase tracking-wider px-2 py-0.5 rounded bg-[#18181B] text-zinc-400 border border-[#262626]">
                      {t}
                    </span>
                  ))}
                </div>

                <div className="flex items-center gap-1">
                  <button
                    onClick={() => handleOpenEditModal(product)}
                    className="p-1.5 rounded-lg bg-[#18181B] hover:bg-[#262626] text-zinc-300 hover:text-white transition-colors border border-[#262626]"
                    title="Edit Product"
                  >
                    <Edit3 className="w-3.5 h-3.5" />
                  </button>
                  <button
                    onClick={() => onDeleteProduct(product.id)}
                    className="p-1.5 rounded-lg bg-[#18181B] hover:bg-rose-950/40 text-zinc-400 hover:text-rose-400 transition-colors border border-[#262626]"
                    title="Delete Product"
                  >
                    <Trash2 className="w-3.5 h-3.5" />
                  </button>
                </div>
              </div>
            </div>
          );
        })}
      </div>

      {/* Add / Edit Product Modal */}
      {isModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-sm animate-fadeIn">
          <div className="w-full max-w-lg rounded-2xl border border-[#262626] bg-[#121212] p-6 shadow-2xl space-y-4">
            <div className="flex items-center justify-between pb-3 border-b border-[#262626]">
              <h3 className="text-base font-black text-white flex items-center gap-2 uppercase tracking-wider">
                <Package className="w-4 h-4 text-indigo-400" />
                <span>{editingProduct ? 'Edit Product SKU' : 'Add New Product'}</span>
              </h3>
              <button
                onClick={() => setIsModalOpen(false)}
                className="p-1.5 rounded-lg text-zinc-400 hover:text-white hover:bg-[#18181B]"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <form onSubmit={handleSaveProduct} className="space-y-3.5 text-xs">
              <div className="space-y-1">
                <label className="font-black text-[10px] uppercase tracking-wider text-zinc-300">Product Title</label>
                <input
                  type="text"
                  required
                  value={formData.name || ''}
                  onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                  placeholder="e.g. Pure Bakuchiol Age-Defying Elixir"
                  className="w-full bg-[#18181B] border border-[#262626] rounded-xl p-2.5 text-white placeholder-zinc-500 focus:outline-none focus:border-white font-medium"
                />
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div className="space-y-1">
                  <label className="font-black text-[10px] uppercase tracking-wider text-zinc-300">Category</label>
                  <input
                    type="text"
                    value={formData.category || ''}
                    onChange={(e) => setFormData({ ...formData, category: e.target.value })}
                    className="w-full bg-[#18181B] border border-[#262626] rounded-xl p-2.5 text-white focus:outline-none focus:border-white font-medium"
                  />
                </div>
                <div className="space-y-1">
                  <label className="font-black text-[10px] uppercase tracking-wider text-zinc-300">Retail Price (₹)</label>
                  <input
                    type="number"
                    value={formData.price || 0}
                    onChange={(e) => setFormData({ ...formData, price: Number(e.target.value) })}
                    className="w-full bg-[#18181B] border border-[#262626] rounded-xl p-2.5 text-white focus:outline-none focus:border-white font-medium"
                  />
                </div>
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div className="space-y-1">
                  <label className="font-black text-[10px] uppercase tracking-wider text-zinc-300">Cost of Goods (₹)</label>
                  <input
                    type="number"
                    value={formData.costPrice || 0}
                    onChange={(e) => setFormData({ ...formData, costPrice: Number(e.target.value) })}
                    className="w-full bg-[#18181B] border border-[#262626] rounded-xl p-2.5 text-white focus:outline-none focus:border-white font-medium"
                  />
                </div>
                <div className="space-y-1">
                  <label className="font-black text-[10px] uppercase tracking-wider text-zinc-300">Initial Stock Units</label>
                  <input
                    type="number"
                    value={formData.stock || 0}
                    onChange={(e) => setFormData({ ...formData, stock: Number(e.target.value) })}
                    className="w-full bg-[#18181B] border border-[#262626] rounded-xl p-2.5 text-white focus:outline-none focus:border-white font-medium"
                  />
                </div>
              </div>

              <div className="space-y-1">
                <div className="flex items-center justify-between">
                  <label className="font-black text-[10px] uppercase tracking-wider text-zinc-300">Product Description</label>
                  <button
                    type="button"
                    onClick={handleGenerateAiDescription}
                    className="text-[11px] font-black uppercase tracking-wider text-indigo-400 hover:text-indigo-300 flex items-center gap-1"
                  >
                    <Sparkles className="w-3 h-3" />
                    <span>AI Copywriter</span>
                  </button>
                </div>
                <textarea
                  rows={3}
                  value={formData.description || ''}
                  onChange={(e) => setFormData({ ...formData, description: e.target.value })}
                  placeholder="Compelling product benefits, ingredients, and usage..."
                  className="w-full bg-[#18181B] border border-[#262626] rounded-xl p-2.5 text-white placeholder-zinc-500 focus:outline-none focus:border-white font-normal"
                />
              </div>

              <div className="space-y-1">
                <label className="font-black text-[10px] uppercase tracking-wider text-zinc-300">Image URL</label>
                <input
                  type="text"
                  value={formData.imageUrl || ''}
                  onChange={(e) => setFormData({ ...formData, imageUrl: e.target.value })}
                  className="w-full bg-[#18181B] border border-[#262626] rounded-xl p-2.5 text-white focus:outline-none focus:border-white font-medium"
                />
              </div>

              <div className="pt-3 flex items-center justify-end gap-2">
                <button
                  type="button"
                  onClick={() => setIsModalOpen(false)}
                  className="px-4 py-2 rounded-xl bg-[#18181B] hover:bg-[#262626] text-zinc-300 font-bold text-xs border border-[#262626]"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="px-4 py-2 rounded-xl bg-white text-black hover:bg-zinc-200 font-black text-xs shadow-md"
                >
                  {editingProduct ? 'Save Changes' : 'Create SKU'}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};
