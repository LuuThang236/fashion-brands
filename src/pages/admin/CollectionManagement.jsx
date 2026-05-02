import Header from "@/components/layout/Header";
import Footer from "@/components/layout/Footer";
import { DashboardNavigationSidebarSection } from "@/components/admin/DashboardNavigationSidebarSection";
import { allProducts, collections } from "@/data/products";
import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { Search, Filter, ArrowUpDown, Plus, X } from "lucide-react";

const collectionBrands = {
  "Obsidian Flow":   "MAISON ATELIER",
  "Golden Heritage": "GUCCI PRESTIGE",
  "Neo-Heritage":    "HERMES ELITE",
  "Digital Luxe":    "CHANEL LUXE",
  "Global Tech":     "TIFFANY & CO",
  "Obsidian Pure":   "ROLEX ELITE",
};

const buildCollections = () => {
  const allCollections = [
    ...collections.apparel.map((name) => ({ name, category: "apparel" })),
    ...collections.jewelry.map((name) => ({ name, category: "jewelry" })),
    ...collections.accessories.map((name) => ({ name, category: "accessories" })),
  ];
  const unique = allCollections.filter(
    (c, i, arr) => arr.findIndex((x) => x.name === c.name) === i
  );
  return unique.map((c) => ({
    ...c,
    brand: collectionBrands[c.name] || "ATELIER",
    items: allProducts.filter((p) => p.collection === c.name).length,
    status: "active",
    image: allProducts.find((p) => p.collection === c.name)?.images?.[0] || null,
  }));
};

const categoryLabel = {
  apparel: "Trang Phục",
  jewelry: "Trang Sức",
  accessories: "Phụ Kiện",
};

const StatusBadge = ({ status }) =>
  status === "active" ? (
    <span className="flex items-center gap-1.5 text-[10px] text-[#7dd3a8] [font-family:'Manrope-Regular',Helvetica]">
      <span className="w-1.5 h-1.5 rounded-full bg-[#7dd3a8]" /> ACTIVE
    </span>
  ) : (
    <span className="flex items-center gap-1.5 text-[10px] text-[#ffffff40] [font-family:'Manrope-Regular',Helvetica]">
      <span className="w-1.5 h-1.5 rounded-full bg-[#ffffff40]" /> DRAFT
    </span>
  );

/* ── Modal ── */
const CreateCollectionModal = ({ onClose, onCreate }) => {
  const labelCls = "text-[9px] tracking-[1.5px] text-[#ffffff40] uppercase [font-family:'Manrope-Regular',Helvetica]";
  const inputCls = "w-full bg-[#131313] border border-[#ffffff15] px-3 py-2.5 text-[12px] text-[#e8e2d9] outline-none placeholder:text-[#ffffff20] focus:border-[#fac49360] transition-colors [font-family:'Manrope-Regular',Helvetica]";

  const [form, setForm] = useState({
    name: "", brand: "", category: "apparel", status: "active",
  });
  const [error, setError] = useState("");

  const set = (k, v) => setForm((f) => ({ ...f, [k]: v }));

  const handleCreate = () => {
    if (!form.name.trim()) return setError("Vui lòng nhập tên bộ sưu tập.");
    if (!form.brand.trim()) return setError("Vui lòng nhập thương hiệu.");
    setError("");
    onCreate({
      name: form.name.trim(),
      brand: form.brand.trim(),
      category: form.category,
      status: form.status,
      items: 0,
      image: null,
    });
    onClose();
  };

  return (
    <div className="fixed inset-0 z-[300] flex items-center justify-center">
      {/* Overlay */}
      <div
        className="absolute inset-0 bg-[#000000cc] backdrop-blur-sm"
        onClick={onClose}
      />

      {/* Modal */}
      <div className="relative z-10 w-full max-w-md bg-[#131313] border border-[#ffffff15] p-8">

        {/* Header */}
        <div className="flex items-center justify-between mb-6">
          <div className="flex items-center gap-2">
            <div className="w-[2px] h-4 bg-[#fac493]" />
            <p className="text-[11px] tracking-[2px] text-[#fac493] [font-family:'Manrope-Bold',Helvetica]">
              TẠO BỘ SƯU TẬP MỚI
            </p>
          </div>
          <button
            onClick={onClose}
            className="text-[#ffffff30] hover:text-[#ffffff70] transition-colors"
          >
            <X size={16} />
          </button>
        </div>

        {/* Fields */}
        <div className="flex flex-col gap-5">
          <div className="flex flex-col gap-1.5">
            <label className={labelCls}>TÊN BỘ SƯU TẬP *</label>
            <input
              value={form.name}
              onChange={(e) => set("name", e.target.value)}
              placeholder="Vd: Aurora Borealis"
              className={inputCls}
            />
          </div>

          <div className="flex flex-col gap-1.5">
            <label className={labelCls}>THƯƠNG HIỆU *</label>
            <input
              value={form.brand}
              onChange={(e) => set("brand", e.target.value)}
              placeholder="Vd: MAISON ATELIER"
              className={inputCls}
            />
          </div>

          <div className="flex flex-col gap-1.5">
            <label className={labelCls}>DANH MỤC</label>
            <div className="relative">
              <select
                value={form.category}
                onChange={(e) => set("category", e.target.value)}
                className="w-full appearance-none bg-[#131313] border border-[#ffffff15] px-3 py-2.5 text-[11px] text-[#e8e2d9] outline-none cursor-pointer pr-8 [font-family:'Manrope-Regular',Helvetica]"
              >
                <option value="apparel" className="bg-[#131313]">Trang Phục</option>
                <option value="jewelry" className="bg-[#131313]">Trang Sức</option>
                <option value="accessories" className="bg-[#131313]">Phụ Kiện</option>
              </select>
              <span className="absolute right-3 top-1/2 -translate-y-1/2 text-[#ffffff40] pointer-events-none text-xs">▾</span>
            </div>
          </div>

          <div className="flex flex-col gap-1.5">
            <label className={labelCls}>TRẠNG THÁI</label>
            <div className="flex gap-3">
              {["active", "draft"].map((s) => (
                <button
                  key={s}
                  onClick={() => set("status", s)}
                  className={`flex-1 py-2.5 text-[10px] tracking-[1.5px] border transition-colors [font-family:'Manrope-Regular',Helvetica]
                    ${form.status === s
                      ? "border-[#fac493] text-[#fac493] bg-[#fac49310]"
                      : "border-[#ffffff15] text-[#ffffff40] hover:border-[#ffffff30]"
                    }`}
                >
                  {s === "active" ? "ACTIVE" : "DRAFT"}
                </button>
              ))}
            </div>
          </div>
        </div>

        {/* Error */}
        {error && (
          <p className="text-[10px] text-[#ff6b6b] mt-4 [font-family:'Manrope-Regular',Helvetica]">{error}</p>
        )}

        {/* Actions */}
        <div className="flex gap-3 mt-8">
          <button
            onClick={onClose}
            className="flex-1 py-3 border border-[#ffffff20] text-[10px] tracking-[2px] text-[#ffffff45] hover:text-[#ffffff70] hover:border-[#ffffff35] transition-colors [font-family:'Manrope-Regular',Helvetica]"
          >
            HỦY
          </button>
          <button
            onClick={handleCreate}
            className="flex-1 py-3 bg-[#fac493] text-[#131313] text-[10px] tracking-[2px] [font-family:'Manrope-Bold',Helvetica] hover:bg-[#f5b97e] transition-colors"
          >
            TẠO MỚI
          </button>
        </div>
      </div>
    </div>
  );
};

/* ── Main ── */
const CollectionManagement = () => {
  const navigate = useNavigate();
  const [collectionList, setCollectionList] = useState(buildCollections());
  const [search, setSearch] = useState("");
  const [showModal, setShowModal] = useState(false);

  const totalItems = allProducts.length;

  const filtered = collectionList.filter(
    (c) =>
      c.name.toLowerCase().includes(search.toLowerCase()) ||
      c.brand.toLowerCase().includes(search.toLowerCase()) ||
      categoryLabel[c.category].toLowerCase().includes(search.toLowerCase())
  );

  const handleDelete = (name) => {
    setCollectionList((prev) => prev.filter((c) => c.name !== name));
  };

  const handleCreate = (newCollection) => {
    setCollectionList((prev) => [newCollection, ...prev]);
  };

  const recentActivities = [
    { text: 'Admin đã cập nhật trạng thái "Obsidian Flow".', time: "3 PHÚT TRƯỚC" },
    { text: 'Bộ sưu tập mới "Digital Luxe" vừa được tạo.', time: "1 GIỜ TRƯỚC" },
    { text: 'Xóa bộ sưu tập "Old Heritage".', time: "3 GIỜ TRƯỚC" },
  ];

  return (
    <div className="flex flex-col min-h-screen bg-[#0e0e0e]">
      <Header />

      {/* Modal */}
      {showModal && (
        <CreateCollectionModal
          onClose={() => setShowModal(false)}
          onCreate={handleCreate}
        />
      )}

      <div className="grid flex-1 pt-[68px]" style={{ gridTemplateColumns: "185px 1fr" }}>
        <DashboardNavigationSidebarSection />

        <main>
          <div className="max-w-4xl mx-auto w-full px-6 md:px-12 py-12">

            {/* Tiêu đề */}
            <div className="flex items-center gap-3 mb-4">
              <div className="w-1 h-5 bg-[#fac493]" />
              <p className="text-[11px] tracking-[2px] text-[#fac493] [font-family:'Manrope-Bold',Helvetica]">
                QUẢN LÝ NỘI DUNG
              </p>
            </div>
            <div className="flex items-start justify-between mb-8">
              <div>
                <h1 className="text-3xl text-[#e8e2d9] [font-family:'Noto_Serif-Regular',Helvetica] mb-1">
                  Thương Hiệu & Bộ Sưu Tập
                </h1>
                <p className="text-sm text-[#ffffff50] [font-family:'Manrope-Regular',Helvetica]">
                  Điều chỉnh các mặt hàng cao cấp được trưng bày trên trang chủ của bạn.
                </p>
              </div>
              <button
                onClick={() => setShowModal(true)}
                className="flex items-center gap-2 px-5 py-2.5 bg-[#fac493] text-[#131313] text-[10px] tracking-[2px] [font-family:'Manrope-Bold',Helvetica] hover:bg-[#f5b97e] transition-colors"
              >
                <Plus size={12} /> CREATE NEW COLLECTION
              </button>
            </div>

            {/* Stats */}
            <div className="grid grid-cols-3 gap-4 mb-8">
              {[
                { label: "TỔNG BỘ SƯU TẬP", value: collectionList.length },
                { label: "BỘ SƯU TẬP HOẠT ĐỘNG", value: totalItems },
                { label: "SẢN PHẨM MỚI (THÁNG)", value: `+${allProducts.filter((p) => p.isNew).length}` },
              ].map((stat) => (
                <div key={stat.label} className="bg-[#1a1a1a] border border-[#ffffff10] px-6 py-5">
                  <p className="text-[9px] tracking-[2px] text-[#ffffff40] [font-family:'Manrope-Regular',Helvetica] mb-2">
                    {stat.label}
                  </p>
                  <p className="text-3xl text-[#e8e2d9] [font-family:'Noto_Serif-Regular',Helvetica]">
                    {stat.value}
                  </p>
                </div>
              ))}
            </div>

            {/* Search */}
            <div className="flex items-center gap-2 bg-[#1a1a1a] border border-[#ffffff15] px-4 py-2.5 mb-6">
              <Search size={13} className="text-[#ffffff40]" />
              <input
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                placeholder="Tìm kiếm bộ sưu tập..."
                className="flex-1 bg-transparent text-[11px] tracking-[1px] text-[#e8e2d9] placeholder:text-[#ffffff30] outline-none [font-family:'Manrope-Regular',Helvetica]"
              />
            </div>

            {/* Table */}
            <div className="border border-[#ffffff10] mb-10">
              <div className="flex items-center justify-between px-4 py-3 bg-[#1a1a1a] border-b border-[#ffffff10]">
                <p className="text-[10px] tracking-[2px] text-[#e8e2d9] [font-family:'Manrope-Bold',Helvetica]">
                  DANH SÁCH BỘ SƯU TẬP
                </p>
                <div className="flex items-center gap-3">
                  <button className="flex items-center gap-1.5 text-[9px] tracking-[1px] text-[#ffffff40] hover:text-[#ffffff70] transition-colors [font-family:'Manrope-Regular',Helvetica]">
                    <Filter size={10} /> FILTER
                  </button>
                  <button className="flex items-center gap-1.5 text-[9px] tracking-[1px] text-[#ffffff40] hover:text-[#ffffff70] transition-colors [font-family:'Manrope-Regular',Helvetica]">
                    <ArrowUpDown size={10} /> SORT
                  </button>
                </div>
              </div>

              {/* Col headers */}
              <div className="flex items-center px-4 py-2.5 border-b border-[#ffffff08]">
                {["HÌNH ẢNH", "TÊN BỘ SƯU TẬP", "THƯƠNG HIỆU", "SỐ LƯỢNG", "TRẠNG THÁI", "THAO TÁC"].map((col, i) => (
                  <div
                    key={col}
                    className={`text-[9px] tracking-[1.5px] text-[#ffffff40] [font-family:'Manrope-Bold',Helvetica]
                      ${i === 0 ? "w-[10%]" : i === 1 ? "w-[28%]" : i === 2 ? "w-[20%]" : i === 3 ? "w-[14%]" : i === 4 ? "w-[14%]" : "w-[14%]"}`}
                  >
                    {col}
                  </div>
                ))}
              </div>

              {/* Rows */}
              {filtered.length === 0 ? (
                <div className="py-12 text-center text-[#ffffff30] text-sm [font-family:'Manrope-Regular',Helvetica]">
                  Không tìm thấy bộ sưu tập nào
                </div>
              ) : (
                filtered.map((c, i) => (
                  <div
                    key={c.name}
                    className={`flex items-center px-4 py-4 border-b border-[#ffffff08] hover:bg-[#ffffff04] transition-colors ${i % 2 === 0 ? "" : "bg-[#ffffff02]"}`}
                  >
                    <div className="w-[10%]">
                      <div className="w-10 h-10 bg-[#2a2a2a] overflow-hidden">
                        {c.image ? (
                          <img src={c.image} alt={c.name} className="w-full h-full object-cover" onError={(e) => e.target.style.display = "none"} />
                        ) : (
                          <div className="w-full h-full flex items-center justify-center">
                            <span className="text-[#ffffff20] text-[8px]">IMG</span>
                          </div>
                        )}
                      </div>
                    </div>

                    <div className="w-[28%]">
                      <p className="text-[12px] text-[#e8e2d9] [font-family:'Noto_Serif-Regular',Helvetica]">{c.name}</p>
                      <p className="text-[9px] text-[#ffffff30] tracking-wider [font-family:'Manrope-Regular',Helvetica] mt-0.5 uppercase">
                        {categoryLabel[c.category]}
                      </p>
                    </div>

                    <div className="w-[20%] text-[10px] text-[#ffffff60] tracking-wider [font-family:'Manrope-Regular',Helvetica]">
                      {c.brand}
                    </div>

                    <div className="w-[14%] text-[11px] text-[#e8e2d9] [font-family:'Manrope-Regular',Helvetica]">
                      {c.items} Items
                    </div>

                    <div className="w-[14%]">
                      <StatusBadge status={c.status} />
                    </div>

                    <div className="w-[14%] flex items-center gap-2">
                      <button
                        onClick={() => navigate(`/admin/collections/${encodeURIComponent(c.name)}`)}
                        className="px-3 py-1 border border-[#ffffff20] text-[#ffffff60] text-[9px] tracking-[1px] [font-family:'Manrope-Regular',Helvetica] hover:border-[#fac493] hover:text-[#fac493] transition-colors"
                      >
                        EDIT
                      </button>
                      <button
                        onClick={() => handleDelete(c.name)}
                        className="px-3 py-1 border border-[#ffffff20] text-[#ffffff60] text-[9px] tracking-[1px] [font-family:'Manrope-Regular',Helvetica] hover:border-[#ff6b6b] hover:text-[#ff6b6b] transition-colors"
                      >
                        DELETE
                      </button>
                    </div>
                  </div>
                ))
              )}
            </div>

            {/* Bottom grid */}
            <div className="grid grid-cols-2 gap-6">
              <div>
                <div className="flex items-center justify-between mb-4">
                  <p className="text-[10px] tracking-[2px] text-[#ffffff60] [font-family:'Manrope-Bold',Helvetica]">
                    THƯƠNG HIỆU NỔI BẬT
                  </p>
                  <button className="text-[9px] tracking-[1.5px] text-[#fac493] [font-family:'Manrope-Regular',Helvetica] hover:underline">
                    VIEW ALL BRANDS
                  </button>
                </div>
                <div className="grid grid-cols-3 gap-3">
                  {["TIFFANY & CO", "CHANEL LUXE", "ROLEX ELITE"].map((brand) => (
                    <div
                      key={brand}
                      className="bg-[#1a1a1a] border border-[#ffffff10] p-4 flex flex-col items-center gap-2 hover:border-[#ffffff20] transition-colors"
                    >
                      <div className="w-8 h-8 border border-[#ffffff20] flex items-center justify-center">
                        <span className="text-[#ffffff30] text-[10px]">◇</span>
                      </div>
                      <p className="text-[8px] tracking-[1px] text-[#ffffff50] [font-family:'Manrope-Regular',Helvetica] text-center">
                        {brand}
                      </p>
                    </div>
                  ))}
                </div>
              </div>

              <div>
                <p className="text-[10px] tracking-[2px] text-[#ffffff60] [font-family:'Manrope-Bold',Helvetica] mb-4">
                  HOẠT ĐỘNG GẦN ĐÂY
                </p>
                <div className="border border-[#ffffff10]">
                  {recentActivities.map((activity, i) => (
                    <div
                      key={i}
                      className="flex items-center gap-3 px-4 py-3 border-b border-[#ffffff08] last:border-0 hover:bg-[#ffffff03] transition-colors"
                    >
                      <span className="text-[#fac49360] text-sm flex-shrink-0">◈</span>
                      <p className="flex-1 text-[10px] text-[#ffffff60] [font-family:'Manrope-Regular',Helvetica] leading-4">
                        {activity.text}
                      </p>
                      <p className="text-[9px] text-[#ffffff30] tracking-wider [font-family:'Manrope-Regular',Helvetica] whitespace-nowrap">
                        {activity.time}
                      </p>
                    </div>
                  ))}
                </div>
              </div>
            </div>

          </div>
        </main>
      </div>

      <Footer />
    </div>
  );
};

export default CollectionManagement;