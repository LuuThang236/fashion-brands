import { useState } from "react";
import { Search, ChevronDown, Pencil, Trash2, X } from "lucide-react";
import Header from "@/components/layout/Header";
import Footer from "@/components/layout/Footer";
import { DashboardNavigationSidebarSection } from "@/components/admin/DashboardNavigationSidebarSection";

const MOCK_CUSTOMERS = [
  { id: 1, name: "Trần Quang Cảnh",  email: "canh.tran@email.com",  phone: "+84 901 234 567", totalOrders: 145000000, status: "Hoạt động", avatar: "" },
  { id: 2, name: "Lê Hoàng Mỹ Linh", email: "mylinh.le@email.com",  phone: "+84 987 654 321", totalOrders: 89500000,  status: "Hoạt động", avatar: "" },
  { id: 3, name: "Phạm Đình Kha",    email: "kha.pham@email.com",   phone: "+84 912 345 678", totalOrders: 12000000,  status: "Tạm ngưng", avatar: "" },
  { id: 4, name: "Nguyễn Thị Lan",   email: "lan.nguyen@email.com", phone: "+84 903 111 222", totalOrders: 67000000,  status: "Hoạt động", avatar: "" },
  { id: 5, name: "Võ Minh Tuấn",     email: "tuan.vo@email.com",    phone: "+84 976 333 444", totalOrders: 230000000, status: "Hoạt động", avatar: "" },
];

const STATUS_OPTIONS = ["Tất cả trạng thái", "Hoạt động", "Tạm ngưng"];
const ITEMS_PER_PAGE = 5;

const statusStyle = (s) =>
  s === "Hoạt động"
    ? "text-[#e8e2d9] border-[#ffffff25] bg-[#ffffff08]"
    : "text-[#ffffff50] border-[#ffffff15] bg-transparent";

const Avatar = ({ name, src }) => {
  const initials = name.split(" ").slice(-2).map((w) => w[0]).join("").toUpperCase();
  if (src) return <img src={src} alt={name} className="w-9 h-9 rounded-full object-cover" />;
  return (
    <div className="w-9 h-9 rounded-full bg-[#2a2520] border border-[#ffffff15] flex items-center justify-center text-[11px] text-[#fac493] [font-family:'Manrope-Bold',Helvetica]">
      {initials}
    </div>
  );
};

// ── Modal thêm / sửa ──────────────────────────────────────
const CustomerModal = ({ customer, onClose, onSave }) => {
  const isEdit = !!customer;
  const [form, setForm] = useState(
    customer
      ? { name: customer.name, email: customer.email, phone: customer.phone, totalOrders: customer.totalOrders, status: customer.status }
      : { name: "", email: "", phone: "", totalOrders: 0, status: "Hoạt động" }
  );
  const set = (k, v) => setForm((f) => ({ ...f, [k]: v }));

  const handleSave = () => {
    if (!form.name || !form.email) return;
    onSave({ ...customer, ...form, totalOrders: Number(form.totalOrders), id: customer?.id || Date.now() });
    onClose();
  };

  const inputCls = "bg-[#0e0e0e] border border-[#ffffff15] px-4 py-3 text-[12px] text-[#e8e2d9] outline-none placeholder:text-[#ffffff20] focus:border-[#fac49360] transition-colors w-full [font-family:'Manrope-Regular',Helvetica]";
  const labelCls = "text-[9px] tracking-[2px] text-[#ffffff40] uppercase [font-family:'Manrope-Regular',Helvetica]";

  return (
    <div className="fixed inset-0 z-[300] flex items-center justify-center bg-black/70 backdrop-blur-sm">
      <div className="bg-[#161616] border border-[#ffffff15] w-full max-w-lg mx-4 p-8">
        <div className="flex items-center justify-between mb-8">
          <div>
            <h2 className="text-xl text-[#fac493] [font-family:'Noto_Serif-Regular',Helvetica]">
              {isEdit ? "Chỉnh Sửa Khách Hàng" : "Thêm Khách Hàng"}
            </h2>
            <p className="text-[9px] tracking-[2px] text-[#ffffff30] uppercase mt-1 [font-family:'Manrope-Regular',Helvetica]">
              {isEdit ? `ID: #${customer.id}` : "Điền thông tin khách hàng"}
            </p>
          </div>
          <button onClick={onClose} className="text-[#ffffff40] hover:text-[#ffffff80] transition-colors">
            <X size={18} />
          </button>
        </div>

        <div className="flex flex-col gap-5">
          <div className="flex flex-col gap-1.5">
            <label className={labelCls}>Họ và tên *</label>
            <input value={form.name} onChange={(e) => set("name", e.target.value)} placeholder="Nhập họ tên..." className={inputCls} />
          </div>
          <div className="flex flex-col gap-1.5">
            <label className={labelCls}>Email *</label>
            <input value={form.email} onChange={(e) => set("email", e.target.value)} placeholder="example@email.com" className={inputCls} />
          </div>
          <div className="grid grid-cols-2 gap-4">
            <div className="flex flex-col gap-1.5">
              <label className={labelCls}>Số điện thoại</label>
              <input value={form.phone} onChange={(e) => set("phone", e.target.value)} placeholder="+84 ..." className={inputCls} />
            </div>
            <div className="flex flex-col gap-1.5">
              <label className={labelCls}>Trạng thái</label>
              <div className="relative">
                <select
                  value={form.status}
                  onChange={(e) => set("status", e.target.value)}
                  className="w-full appearance-none bg-[#0e0e0e] border border-[#ffffff15] px-4 py-3 text-[12px] text-[#e8e2d9] outline-none cursor-pointer pr-8 [font-family:'Manrope-Regular',Helvetica]"
                >
                  <option className="bg-[#0e0e0e]">Hoạt động</option>
                  <option className="bg-[#0e0e0e]">Tạm ngưng</option>
                </select>
                <ChevronDown size={11} className="absolute right-3 top-1/2 -translate-y-1/2 text-[#ffffff40] pointer-events-none" />
              </div>
            </div>
          </div>
          <div className="flex flex-col gap-1.5">
            <label className={labelCls}>Tổng đơn hàng (₫)</label>
            <input type="number" value={form.totalOrders} onChange={(e) => set("totalOrders", e.target.value)} placeholder="0" className={inputCls} />
          </div>
        </div>

        <div className="flex gap-3 mt-8">
          <button onClick={onClose} className="flex-1 py-3 border border-[#ffffff15] text-[10px] tracking-[2px] text-[#ffffff50] hover:text-[#ffffff80] hover:border-[#ffffff30] transition-colors [font-family:'Manrope-Regular',Helvetica]">
            HỦY
          </button>
          <button onClick={handleSave} className="flex-1 py-3 bg-[#fac493] text-[#131313] text-[10px] tracking-[2px] font-bold hover:bg-[#e8b47e] transition-colors [font-family:'Manrope-Bold',Helvetica]">
            {isEdit ? "LƯU THAY ĐỔI" : "THÊM KHÁCH HÀNG"}
          </button>
        </div>
      </div>
    </div>
  );
};

// ── Modal xác nhận xóa (Đã thu nhỏ) ────────────────────────
const DeleteModal = ({ customer, onClose, onConfirm }) => (
  <div className="fixed inset-0 z-[300] flex items-center justify-center bg-black/70 backdrop-blur-sm">
    <div className="bg-[#161616] border border-[#ffffff15] w-full max-w-[320px] mx-4 p-6 shadow-2xl">
      <div className="flex items-center justify-between mb-4">
        <h2 className="text-sm tracking-wider text-[#ff6b6b] [font-family:'Noto_Serif-Regular',Helvetica] uppercase">
          Xác Nhận Xóa
        </h2>
        <button onClick={onClose} className="text-[#ffffff30] hover:text-[#ffffff60] transition-colors">
          <X size={16} />
        </button>
      </div>
      
      <div className="mb-6">
        <p className="text-[11px] text-[#ffffff40] [font-family:'Manrope-Regular',Helvetica] mb-1">
          Bạn có chắc muốn xóa khách hàng:
        </p>
        <p className="text-[13px] text-[#e8e2d9] [font-family:'Noto_Serif-Regular',Helvetica] border-l border-[#ff6b6b] pl-3 py-1">
          {customer.name}
        </p>
      </div>

      <div className="flex gap-2">
        <button 
          onClick={onClose} 
          className="flex-1 py-2.5 border border-[#ffffff10] text-[9px] tracking-[1.5px] text-[#ffffff40] hover:bg-[#ffffff05] transition-colors [font-family:'Manrope-Regular',Helvetica]"
        >
          HỦY
        </button>
        <button 
          onClick={() => { onConfirm(customer.id); onClose(); }} 
          className="flex-1 py-2.5 bg-[#ff6b6b]/10 border border-[#ff6b6b]/30 text-[#ff6b6b] text-[9px] tracking-[1.5px] hover:bg-[#ff6b6b]/20 transition-colors [font-family:'Manrope-Bold',Helvetica]"
        >
          XÓA NGAY
        </button>
      </div>
    </div>
  </div>
);

// ── Main ──────────────────────────────────────────────────
const CustomerManagement = () => {
  const [customers, setCustomers]     = useState(MOCK_CUSTOMERS);
  const [search, setSearch]           = useState("");
  const [statusFilter, setStatusFilter] = useState("Tất cả trạng thái");
  const [page, setPage]               = useState(1);
  const [editCustomer, setEditCustomer]   = useState(null);
  const [deleteCustomer, setDeleteCustomer] = useState(null);
  const [addOpen, setAddOpen]         = useState(false);

  const filtered = customers.filter((c) => {
    const matchSearch =
      c.name.toLowerCase().includes(search.toLowerCase()) ||
      c.email.toLowerCase().includes(search.toLowerCase());
    const matchStatus = statusFilter === "Tất cả trạng thái" || c.status === statusFilter;
    return matchSearch && matchStatus;
  });

  const totalPages = Math.ceil(filtered.length / ITEMS_PER_PAGE);
  const paginated  = filtered.slice((page - 1) * ITEMS_PER_PAGE, page * ITEMS_PER_PAGE);

  const handleSave = (data) => {
    if (customers.find((c) => c.id === data.id)) {
      setCustomers((prev) => prev.map((c) => c.id === data.id ? data : c));
    } else {
      setCustomers((prev) => [data, ...prev]);
    }
  };

  const handleDelete = (id) => setCustomers((prev) => prev.filter((c) => c.id !== id));

  return (
    <div className="flex flex-col min-h-screen bg-[#0e0e0e]">
      <Header />

      {addOpen && <CustomerModal onClose={() => setAddOpen(false)} onSave={handleSave} />}
      {editCustomer && <CustomerModal customer={editCustomer} onClose={() => setEditCustomer(null)} onSave={handleSave} />}
      {deleteCustomer && <DeleteModal customer={deleteCustomer} onClose={() => setDeleteCustomer(null)} onConfirm={handleDelete} />}

      <div className="grid flex-1 pt-[68px]" style={{ gridTemplateColumns: "185px 1fr" }}>
        <DashboardNavigationSidebarSection />

        <main>
          <div className="max-w-4xl mx-auto w-full px-6 md:px-12 py-12">

            {/* Tiêu đề */}
            <div className="mb-8">
              <h1 className="text-5xl text-[#e8e2d9] [font-family:'Noto_Serif-Regular',Helvetica] mb-3 leading-tight">
                Quản lý Khách<br />hàng
              </h1>
              <p className="text-[12px] text-[#ffffff40] [font-family:'Manrope-Regular',Helvetica]">
                Danh sách khách hàng VIP và lịch sử tương tác.
              </p>
            </div>

            {/* Search & Export bar */}
            <div className="flex items-center justify-between mb-5">
              <div className="flex items-center gap-2 bg-[#1a1a1a] border border-[#ffffff10] px-4 py-2.5 w-full max-w-xs">
                <Search size={13} className="text-[#ffffff40]" />
                <input
                  value={search}
                  onChange={(e) => { setSearch(e.target.value); setPage(1); }}
                  placeholder="Tìm kiếm..."
                  className="flex-1 bg-transparent text-[11px] text-[#e8e2d9] placeholder:text-[#ffffff30] outline-none [font-family:'Manrope-Regular',Helvetica]"
                />
                {search && (
                  <button onClick={() => setSearch("")} className="text-[#ffffff30] hover:text-[#ffffff60] transition-colors">
                    <X size={12} />
                  </button>
                )}
              </div>
              
              <button className="text-[10px] tracking-[2px] text-[#ffffff40] border-b border-[#ffffff20] pb-0.5 hover:text-[#ffffff70] hover:border-[#ffffff40] transition-colors [font-family:'Manrope-Regular',Helvetica]">
                XUẤT DỮ LIỆU
              </button>
            </div>

            {/* Table container */}
            <div className="border border-[#ffffff10] bg-[#1a1a1a]">

              {/* Filter bar */}
              <div className="flex items-center justify-between px-5 py-3 border-b border-[#ffffff08]">
                <div className="relative flex items-center gap-2">
                  <ChevronDown size={12} className="text-[#ffffff40]" />
                  <select
                    value={statusFilter}
                    onChange={(e) => { setStatusFilter(e.target.value); setPage(1); }}
                    className="appearance-none bg-transparent text-[11px] text-[#e8e2d9] outline-none cursor-pointer pr-4 [font-family:'Manrope-Regular',Helvetica]"
                  >
                    {STATUS_OPTIONS.map((s) => (
                      <option key={s} value={s} className="bg-[#1a1a1a]">{s}</option>
                    ))}
                  </select>
                </div>
                <div className="flex items-center gap-3">
                  <p className="text-[10px] text-[#ffffff40] [font-family:'Manrope-Regular',Helvetica]">
                    Hiển thị {(page - 1) * ITEMS_PER_PAGE + 1}–{Math.min(page * ITEMS_PER_PAGE, filtered.length)} trong {filtered.length} khách hàng
                  </p>
                  <button
                    onClick={() => setAddOpen(true)}
                    className="px-4 py-1.5 border border-[#fac493] text-[#fac493] text-[9px] tracking-[1.5px] hover:bg-[#fac49315] transition-colors [font-family:'Manrope-Regular',Helvetica]"
                  >
                    + THÊM MỚI
                  </button>
                </div>
              </div>

              {/* Table header */}
              <div className="grid px-5 py-3 border-b border-[#ffffff08]"
                style={{ gridTemplateColumns: "2fr 2fr 1.2fr 1.5fr 1.2fr 0.8fr" }}>
                {["HỌ VÀ TÊN", "EMAIL", "SỐ ĐIỆN THOẠI", "TỔNG ĐƠN HÀNG", "TRẠNG THÁI", "THAO TÁC"].map((col) => (
                  <p key={col} className="text-[9px] tracking-[1.5px] text-[#ffffff35] [font-family:'Manrope-Bold',Helvetica]">
                    {col}
                  </p>
                ))}
              </div>

              {/* Rows */}
              {paginated.length === 0 ? (
                <div className="py-16 text-center text-[#ffffff30] text-sm [font-family:'Manrope-Regular',Helvetica]">
                  Không tìm thấy khách hàng nào
                </div>
              ) : (
                paginated.map((c) => (
                  <div
                    key={c.id}
                    className={`grid items-center px-5 py-4 border-b border-[#ffffff06] hover:bg-[#ffffff03] transition-colors last:border-0 
                      ${c.status === "Tạm ngưng" ? "opacity-50" : "opacity-100"}`}
                    style={{ gridTemplateColumns: "2fr 2fr 1.2fr 1.5fr 1.2fr 0.8fr" }}
                  >
                    {/* Tên */}
                    <div className="flex items-center gap-3">
                      <Avatar name={c.name} src={c.avatar} />
                      <p className="text-[12px] text-[#e8e2d9] [font-family:'Noto_Serif-Regular',Helvetica] leading-snug">
                        {c.name}
                      </p>
                    </div>

                    {/* Email */}
                    <p className="text-[11px] text-[#ffffff60] [font-family:'Manrope-Regular',Helvetica] truncate pr-2">
                      {c.email}
                    </p>

                    {/* Phone */}
                    <p className="text-[11px] text-[#ffffff60] [font-family:'Manrope-Regular',Helvetica]">
                      {c.phone}
                    </p>

                    {/* Tổng đơn */}
                    <p className="text-[12px] text-[#fac493] [font-family:'Manrope-Regular',Helvetica]">
                      ₫ {c.totalOrders.toLocaleString("vi-VN")}
                    </p>

                    {/* Trạng thái */}
                    <div>
                      <span className={`inline-flex items-center gap-1.5 px-3 py-1 border rounded-full text-[10px] [font-family:'Manrope-Regular',Helvetica] ${statusStyle(c.status)}`}>
                        <span className={`w-1.5 h-1.5 rounded-full ${c.status === "Hoạt động" ? "bg-[#7dd3a8]" : "bg-[#ffffff40]"}`} />
                        {c.status}
                      </span>
                    </div>

                    {/* Actions: Only Edit and Delete */}
                    <div className="flex items-center gap-4">
                      <button onClick={() => setEditCustomer(c)} className="text-[#ffffff25] hover:text-[#fac493] transition-colors" title="Sửa">
                        <Pencil size={14} />
                      </button>
                      <button onClick={() => setDeleteCustomer(c)} className="text-[#ffffff25] hover:text-[#ff6b6b] transition-colors" title="Xóa">
                        <Trash2 size={14} />
                      </button>
                    </div>
                  </div>
                ))
              )}

              {/* Pagination */}
              <div className="flex items-center justify-end gap-1 px-5 py-4 border-t border-[#ffffff08]">
                <button
                  onClick={() => setPage((p) => Math.max(1, p - 1))}
                  className="w-7 h-7 flex items-center justify-center border border-[#ffffff15] text-[#ffffff40] hover:text-[#fac493] hover:border-[#fac49340] transition-colors text-xs"
                >‹</button>
                {Array.from({ length: Math.min(totalPages, 5) }, (_, i) => i + 1).map((n) => (
                  <button
                    key={n}
                    onClick={() => setPage(n)}
                    className={`w-7 h-7 flex items-center justify-center text-[10px] border transition-colors
                      ${page === n
                        ? "bg-[#fac493] text-[#131313] border-[#fac493] [font-family:'Manrope-Bold',Helvetica]"
                        : "text-[#ffffff40] border-[#ffffff15] hover:border-[#fac49340] hover:text-[#fac493] [font-family:'Manrope-Regular',Helvetica]"
                      }`}
                  >{n}</button>
                ))}
                <button
                  onClick={() => setPage((p) => Math.min(totalPages, p + 1))}
                  className="w-7 h-7 flex items-center justify-center border border-[#ffffff15] text-[#ffffff40] hover:text-[#fac493] hover:border-[#fac49340] transition-colors text-xs"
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

export default CustomerManagement;