import Header from "@/components/layout/Header";
import Footer from "@/components/layout/Footer";
import { DashboardNavigationSidebarSection } from "@/components/admin/DashboardNavigationSidebarSection";
import { allProducts } from "@/data/products";
import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { Search, ChevronDown, X, Plus, Pencil, Trash2 } from "lucide-react";

const categories = ["TẤT CẢ DANH MỤC", "APPAREL", "JEWELRY", "ACCESSORIES"];
const statuses = ["MỌI TRẠNG THÁI", "CÒN HÀNG", "SẮP HẾT", "HẾT HÀNG"];

const getStock = (p) =>
  p.variants?.length > 0
    ? p.variants.reduce((sum, v) => sum + (v.stock ?? 0), 0)
    : (p.stock ?? 20);

const getStatus = (stock) => {
  if (stock === 0) return "HẾT HÀNG";
  if (stock <= 5) return "SẮP HẾT";
  return "CÒN HÀNG";
};

const StatusBadge = ({ stock }) => {
  const status = getStatus(stock);
  const styles = {
    "CÒN HÀNG": "text-[#7dd3a8]",
    "SẮP HẾT":  "text-[#fac493]",
    "HẾT HÀNG": "text-[#ff6b6b]",
  };
  const dots = {
    "CÒN HÀNG": "bg-[#7dd3a8]",
    "SẮP HẾT":  "bg-[#fac493]",
    "HẾT HÀNG": "bg-[#ff6b6b]",
  };
  return (
    <span className={`flex items-center gap-1.5 text-[10px] [font-family:'Manrope-Bold',Helvetica] ${styles[status]}`}>
      <span className={`w-1.5 h-1.5 rounded-full ${dots[status]}`} />
      {status}
    </span>
  );
};

// ── Modal chỉnh sửa sản phẩm ──────────────────────────────
const ProductModal = ({ product, onClose, onSave }) => {
  const [form, setForm] = useState({
    name: product.name,
    category: product.category,
    price: product.price,
    stock: getStock(product),
    collection: product.collection || "",
  });

  const set = (k, v) => setForm((f) => ({ ...f, [k]: v }));

  const handleSave = () => {
    if (!form.name || !form.price) return;
    onSave({ ...product, ...form, price: Number(form.price), stock: Number(form.stock) });
    onClose();
  };

  return (
    <div className="fixed inset-0 z-[300] flex items-center justify-center bg-black/70 backdrop-blur-sm">
      <div className="bg-[#161616] border border-[#ffffff15] w-full max-w-lg mx-4 p-8">
        <div className="flex items-center justify-between mb-8">
          <div>
            <h2 className="text-xl text-[#fac493] [font-family:'Noto_Serif-Regular',Helvetica]">
              Chỉnh Sửa Sản Phẩm
            </h2>
            <p className="text-[9px] tracking-[2px] text-[#ffffff30] uppercase mt-1 [font-family:'Manrope-Regular',Helvetica]">
              SKU: {product.sku || `AT-2024-${product.id}`}
            </p>
          </div>
          <button onClick={onClose} className="text-[#ffffff40] hover:text-[#ffffff80] transition-colors">
            <X size={18} />
          </button>
        </div>

        <div className="flex flex-col gap-5">
          <div className="flex flex-col gap-1.5">
            <label className="text-[9px] tracking-[2px] text-[#ffffff40] uppercase [font-family:'Manrope-Regular',Helvetica]">Tên sản phẩm *</label>
            <input
              value={form.name}
              onChange={(e) => set("name", e.target.value)}
              placeholder="Nhập tên sản phẩm..."
              className="bg-[#0e0e0e] border border-[#ffffff15] px-4 py-3 text-[12px] text-[#e8e2d9] outline-none placeholder:text-[#ffffff20] focus:border-[#fac49360] transition-colors [font-family:'Manrope-Regular',Helvetica]"
            />
          </div>

          <div className="flex flex-col gap-1.5">
            <label className="text-[9px] tracking-[2px] text-[#ffffff40] uppercase [font-family:'Manrope-Regular',Helvetica]">Bộ sưu tập</label>
            <input
              value={form.collection}
              onChange={(e) => set("collection", e.target.value)}
              placeholder="VD: Neo-Heritage, Obsidian Flow..."
              className="bg-[#0e0e0e] border border-[#ffffff15] px-4 py-3 text-[12px] text-[#e8e2d9] outline-none placeholder:text-[#ffffff20] focus:border-[#fac49360] transition-colors [font-family:'Manrope-Regular',Helvetica]"
            />
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div className="flex flex-col gap-1.5">
              <label className="text-[9px] tracking-[2px] text-[#ffffff40] uppercase [font-family:'Manrope-Regular',Helvetica]">Danh mục *</label>
              <div className="relative">
                <select
                  value={form.category}
                  onChange={(e) => set("category", e.target.value)}
                  className="w-full appearance-none bg-[#0e0e0e] border border-[#ffffff15] px-4 py-3 text-[12px] text-[#e8e2d9] outline-none cursor-pointer pr-8 focus:border-[#fac49360] transition-colors [font-family:'Manrope-Regular',Helvetica]"
                >
                  <option value="apparel" className="bg-[#0e0e0e]">APPAREL</option>
                  <option value="jewelry" className="bg-[#0e0e0e]">JEWELRY</option>
                  <option value="accessories" className="bg-[#0e0e0e]">ACCESSORIES</option>
                </select>
                <ChevronDown size={11} className="absolute right-3 top-1/2 -translate-y-1/2 text-[#ffffff40] pointer-events-none" />
              </div>
            </div>

            <div className="flex flex-col gap-1.5">
              <label className="text-[9px] tracking-[2px] text-[#ffffff40] uppercase [font-family:'Manrope-Regular',Helvetica]">Giá (₫) *</label>
              <input
                type="number"
                value={form.price}
                onChange={(e) => set("price", e.target.value)}
                placeholder="VD: 18500000"
                className="bg-[#0e0e0e] border border-[#ffffff15] px-4 py-3 text-[12px] text-[#e8e2d9] outline-none placeholder:text-[#ffffff20] focus:border-[#fac49360] transition-colors [font-family:'Manrope-Regular',Helvetica]"
              />
            </div>
          </div>

          <div className="flex flex-col gap-1.5">
            <label className="text-[9px] tracking-[2px] text-[#ffffff40] uppercase [font-family:'Manrope-Regular',Helvetica]">Tồn kho</label>
            <input
              type="number"
              value={form.stock}
              onChange={(e) => set("stock", e.target.value)}
              placeholder="Số lượng trong kho..."
              className="bg-[#0e0e0e] border border-[#ffffff15] px-4 py-3 text-[12px] text-[#e8e2d9] outline-none placeholder:text-[#ffffff20] focus:border-[#fac49360] transition-colors [font-family:'Manrope-Regular',Helvetica]"
            />
          </div>
        </div>

        <div className="flex gap-3 mt-8">
          <button
            onClick={onClose}
            className="flex-1 py-3 border border-[#ffffff15] text-[10px] tracking-[2px] text-[#ffffff50] hover:text-[#ffffff80] hover:border-[#ffffff30] transition-colors [font-family:'Manrope-Regular',Helvetica]"
          >
            HỦY
          </button>
          <button
            onClick={handleSave}
            className="flex-1 py-3 bg-[#fac493] text-[#131313] text-[10px] tracking-[2px] font-bold hover:bg-[#e8b47e] transition-colors [font-family:'Manrope-Bold',Helvetica]"
          >
            LƯU THAY ĐỔI
          </button>
        </div>
      </div>
    </div>
  );
};

// ── Modal xác nhận xóa ──────────────────────────────────────
const DeleteModal = ({ product, onClose, onConfirm }) => (
  <div className="fixed inset-0 z-[300] flex items-center justify-center bg-black/70 backdrop-blur-sm">
    <div className="bg-[#161616] border border-[#ffffff15] w-full max-w-sm mx-4 p-8">
      <div className="flex items-center justify-between mb-6">
        <h2 className="text-lg text-[#ff6b6b] [font-family:'Noto_Serif-Regular',Helvetica]">Xác Nhận Xóa</h2>
        <button onClick={onClose} className="text-[#ffffff40] hover:text-[#ffffff80] transition-colors">
          <X size={18} />
        </button>
      </div>
      <p className="text-[12px] text-[#ffffff70] leading-relaxed [font-family:'Manrope-Regular',Helvetica] mb-2">
        Bạn có chắc muốn xóa sản phẩm:
      </p>
      <p className="text-[14px] text-[#e8e2d9] [font-family:'Noto_Serif-Regular',Helvetica] mb-8">
        "{product.name}"
      </p>
      <p className="text-[10px] text-[#ffffff30] [font-family:'Manrope-Regular',Helvetica] mb-8">
        Hành động này không thể hoàn tác.
      </p>
      <div className="flex gap-3">
        <button
          onClick={onClose}
          className="flex-1 py-3 border border-[#ffffff15] text-[10px] tracking-[2px] text-[#ffffff50] hover:text-[#ffffff80] hover:border-[#ffffff30] transition-colors [font-family:'Manrope-Regular',Helvetica]"
        >
          HỦY
        </button>
        <button
          onClick={() => { onConfirm(product.id); onClose(); }}
          className="flex-1 py-3 bg-[#ff6b6b20] border border-[#ff6b6b50] text-[#ff6b6b] text-[10px] tracking-[2px] hover:bg-[#ff6b6b30] transition-colors [font-family:'Manrope-Bold',Helvetica]"
        >
          XÓA SẢN PHẨM
        </button>
      </div>
    </div>
  </div>
);

// ── Main component ──────────────────────────────────────────
const ITEMS_PER_PAGE = 10;

const ProductManagement = () => {
  const navigate = useNavigate();
  const [products, setProducts] = useState(allProducts);
  const [search, setSearch] = useState("");
  const [category, setCategory] = useState("TẤT CẢ DANH MỤC");
  const [status, setStatus] = useState("MỌI TRẠNG THÁI");
  const [page, setPage] = useState(1);
  const [editProduct, setEditProduct] = useState(null);
  const [deleteProduct, setDeleteProduct] = useState(null);

  const filtered = products.filter((p) => {
    const matchSearch =
      p.name.toLowerCase().includes(search.toLowerCase()) ||
      (p.sku || `ATL-${p.id}`).toLowerCase().includes(search.toLowerCase());
    const matchCat =
      category === "TẤT CẢ DANH MỤC" || p.category.toUpperCase() === category;
    const stock = getStock(p);
    const matchStatus =
      status === "MỌI TRẠNG THÁI" || getStatus(stock) === status;
    return matchSearch && matchCat && matchStatus;
  });

  const totalPages = Math.ceil(filtered.length / ITEMS_PER_PAGE);
  const paginated = filtered.slice((page - 1) * ITEMS_PER_PAGE, page * ITEMS_PER_PAGE);
  const newThisMonth = products.filter((p) => p.isNew).length;

  const clearFilters = () => {
    setCategory("TẤT CẢ DANH MỤC");
    setStatus("MỌI TRẠNG THÁI");
    setSearch("");
    setPage(1);
  };

  const handleSave = (updated) => {
    setProducts((prev) =>
      prev.map((p) => p.id === updated.id ? { ...p, ...updated } : p)
    );
  };

  const handleDelete = (id) => {
    setProducts((prev) => prev.filter((p) => p.id !== id));
  };

  return (
    <div className="flex flex-col min-h-screen bg-[#0e0e0e]">
      <Header />

      {/* Modals */}
      {editProduct && (
        <ProductModal
          product={editProduct}
          onClose={() => setEditProduct(null)}
          onSave={handleSave}
        />
      )}
      {deleteProduct && (
        <DeleteModal
          product={deleteProduct}
          onClose={() => setDeleteProduct(null)}
          onConfirm={handleDelete}
        />
      )}

      <div className="grid flex-1 pt-[68px]" style={{ gridTemplateColumns: "185px 1fr" }}>
        <DashboardNavigationSidebarSection />

        <main>
          <div className="max-w-4xl mx-auto w-full px-6 md:px-12 py-12">

            {/* Tiêu đề */}
            <div className="flex items-start justify-between mb-2">
              <div>
                <h1 className="text-4xl text-[#fac493] [font-family:'Noto_Serif-Regular',Helvetica] mb-2">
                  Quản Lý Sản Phẩm
                </h1>
                <p className="text-[11px] tracking-[2px] text-[#ffffff40] uppercase [font-family:'Manrope-Regular',Helvetica]">
                  Cập nhật kho hàng và danh mục trang sức cao cấp
                </p>
              </div>
              <button
                onClick={() => navigate("/admin/products/add")}
                className="flex items-center gap-2 px-5 py-3 border border-[#fac493] text-[#fac493] text-[10px] tracking-[2px] [font-family:'Manrope-Regular',Helvetica] hover:bg-[#fac49315] transition-colors mt-1"
              >
                <Plus size={12} /> ADD NEW PRODUCT
              </button>
            </div>

            {/* Filters */}
            <div className="flex items-center gap-3 bg-[#1a1a1a] border border-[#ffffff10] px-5 py-4 mt-8 mb-6">
              <div className="flex flex-col gap-1">
                <p className="text-[8px] tracking-[2px] text-[#ffffff40] [font-family:'Manrope-Regular',Helvetica]">PHÂN LOẠI</p>
                <div className="relative">
                  <select
                    value={category}
                    onChange={(e) => { setCategory(e.target.value); setPage(1); }}
                    className="appearance-none bg-transparent text-[11px] tracking-[1px] text-[#e8e2d9] pr-6 outline-none cursor-pointer [font-family:'Manrope-Regular',Helvetica]"
                  >
                    {categories.map((c) => <option key={c} value={c} className="bg-[#1a1a1a]">{c}</option>)}
                  </select>
                  <ChevronDown size={10} className="absolute right-0 top-1/2 -translate-y-1/2 text-[#ffffff40] pointer-events-none" />
                </div>
              </div>
              <div className="w-px h-8 bg-[#ffffff15]" />
              <div className="flex flex-col gap-1">
                <p className="text-[8px] tracking-[2px] text-[#ffffff40] [font-family:'Manrope-Regular',Helvetica]">TRẠNG THÁI KHO</p>
                <div className="relative">
                  <select
                    value={status}
                    onChange={(e) => { setStatus(e.target.value); setPage(1); }}
                    className="appearance-none bg-transparent text-[11px] tracking-[1px] text-[#e8e2d9] pr-6 outline-none cursor-pointer [font-family:'Manrope-Regular',Helvetica]"
                  >
                    {statuses.map((s) => <option key={s} value={s} className="bg-[#1a1a1a]">{s}</option>)}
                  </select>
                  <ChevronDown size={10} className="absolute right-0 top-1/2 -translate-y-1/2 text-[#ffffff40] pointer-events-none" />
                </div>
              </div>
              <div className="w-px h-8 bg-[#ffffff15]" />
              <button
                onClick={clearFilters}
                className="flex items-center gap-1.5 text-[10px] tracking-[1px] text-[#ffffff40] hover:text-[#ffffff70] transition-colors [font-family:'Manrope-Regular',Helvetica]"
              >
                <X size={11} /> XÓA BỘ LỌC
              </button>
            </div>

            {/* Search */}
            <div className="flex items-center gap-2 bg-[#1a1a1a] border border-[#ffffff15] px-4 py-2.5 mb-6">
              <Search size={13} className="text-[#ffffff40]" />
              <input
                value={search}
                onChange={(e) => { setSearch(e.target.value); setPage(1); }}
                placeholder="Tìm kiếm sản phẩm..."
                className="flex-1 bg-transparent text-[11px] tracking-[1px] text-[#e8e2d9] placeholder:text-[#ffffff30] outline-none [font-family:'Manrope-Regular',Helvetica]"
              />
              {search && (
                <button onClick={() => setSearch("")} className="text-[#ffffff30] hover:text-[#ffffff60] transition-colors">
                  <X size={12} />
                </button>
              )}
            </div>

            {/* Table */}
            <div className="border border-[#ffffff10]">
              <div className="flex items-center px-4 py-3 border-b border-[#ffffff10]">
                {["SẢN PHẨM", "DANH MỤC", "GIÁ NIÊM YẾT", "TÌNH TRẠNG", "THAO TÁC"].map((col, i) => (
                  <div
                    key={col}
                    className={`text-[9px] tracking-[1.5px] text-[#ffffff40] [font-family:'Manrope-Bold',Helvetica]
                      ${i === 0 ? "flex-1" : i === 1 ? "w-[20%]" : i === 2 ? "w-[18%]" : i === 3 ? "w-[15%]" : "w-[12%]"}`}
                  >
                    {col}
                  </div>
                ))}
              </div>

              {paginated.length === 0 ? (
                <div className="py-16 text-center text-[#ffffff30] text-sm [font-family:'Manrope-Regular',Helvetica]">
                  Không tìm thấy sản phẩm nào
                </div>
              ) : (
                paginated.map((p) => {
                  const stock = getStock(p);
                  return (
                    <div
                      key={p.id}
                      className="flex items-center px-4 py-5 border-b border-[#ffffff08] hover:bg-[#ffffff04] transition-colors"
                    >
                      <div className="flex-1 flex items-center gap-4">
                        <div className="w-14 h-14 bg-[#1a1a1a] overflow-hidden flex-shrink-0">
                          <img
                            src={p.images?.[0]}
                            alt={p.name}
                            className="w-full h-full object-cover"
                            onError={(e) => e.target.style.display = "none"}
                          />
                        </div>
                        <div>
                          <p className="text-[12px] text-[#e8e2d9] [font-family:'Noto_Serif-Regular',Helvetica] mb-0.5">{p.name}</p>
                          <p className="text-[9px] text-[#ffffff30] tracking-wider [font-family:'Manrope-Regular',Helvetica]">
                            SKU: {p.sku || `AT-2024-${p.id.toUpperCase()}`}
                          </p>
                        </div>
                      </div>
                      <div className="w-[20%] text-[10px] text-[#ffffff50] tracking-wider uppercase [font-family:'Manrope-Regular',Helvetica]">
                        {p.collection || p.category}
                      </div>
                      <div className="w-[18%] text-[12px] text-[#fac493] [font-family:'Manrope-Regular',Helvetica]">
                        {p.price.toLocaleString("vi-VN")} ₫
                      </div>
                      <div className="w-[15%]">
                        <StatusBadge stock={stock} />
                      </div>
                      <div className="w-[12%] flex items-center gap-3">
                        <button
                          onClick={() => setEditProduct(p)}
                          className="text-[#ffffff30] hover:text-[#fac493] transition-colors p-1"
                          title="Chỉnh sửa"
                        >
                          <Pencil size={13} />
                        </button>
                        <button
                          onClick={() => setDeleteProduct(p)}
                          className="text-[#ffffff30] hover:text-[#ff6b6b] transition-colors p-1"
                          title="Xóa"
                        >
                          <Trash2 size={13} />
                        </button>
                      </div>
                    </div>
                  );
                })
              )}
            </div>

            {/* Pagination */}
            <div className="flex items-center justify-between mt-6">
              <p className="text-[10px] text-[#ffffff30] [font-family:'Manrope-Regular',Helvetica]">
                {filtered.length} TỔNG SỐ SẢN PHẨM &nbsp;·&nbsp; {newThisMonth} MỚI THÊM TRONG TUẦN
              </p>
              <div className="flex items-center gap-1">
                <button
                  onClick={() => setPage((p) => Math.max(1, p - 1))}
                  className="w-7 h-7 flex items-center justify-center text-[#ffffff40] hover:text-[#fac493] border border-[#ffffff10] hover:border-[#fac49340] transition-colors text-xs"
                >‹</button>
                {Array.from({ length: Math.min(totalPages, 5) }, (_, i) => i + 1).map((n) => (
                  <button
                    key={n}
                    onClick={() => setPage(n)}
                    className={`w-7 h-7 flex items-center justify-center text-[10px] border transition-colors
                      ${page === n
                        ? "bg-[#fac493] text-[#131313] border-[#fac493] [font-family:'Manrope-Bold',Helvetica]"
                        : "text-[#ffffff40] border-[#ffffff10] hover:border-[#fac49340] hover:text-[#fac493] [font-family:'Manrope-Regular',Helvetica]"
                      }`}
                  >{n}</button>
                ))}
                {totalPages > 5 && (
                  <>
                    <span className="text-[#ffffff30] text-xs px-1">...</span>
                    <button
                      onClick={() => setPage(totalPages)}
                      className="w-7 h-7 flex items-center justify-center text-[10px] text-[#ffffff40] border border-[#ffffff10] hover:border-[#fac49340] hover:text-[#fac493] transition-colors"
                    >{totalPages}</button>
                  </>
                )}
                <button
                  onClick={() => setPage((p) => Math.min(totalPages, p + 1))}
                  className="w-7 h-7 flex items-center justify-center text-[#ffffff40] hover:text-[#fac493] border border-[#ffffff10] hover:border-[#fac49340] transition-colors text-xs"
                >›</button>
              </div>
            </div>

          </div>
        </main>
      </div>

      <Footer />
    </div>
  );
};

export default ProductManagement;