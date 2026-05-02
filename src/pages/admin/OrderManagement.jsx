// src/pages/admin/OrderManagement.jsx
import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { Search } from "lucide-react";
import Header from "@/components/layout/Header";
import Footer from "@/components/layout/Footer";
import { DashboardNavigationSidebarSection } from "@/components/admin/DashboardNavigationSidebarSection";
import { OrderCard } from "@/components/admin/orders/OrderCard";
import { OrderStatsSection } from "@/components/admin/orders/OrderStatsSection";
import { VIPBanner } from "@/components/admin/orders/VIPBanner";

const MOCK_ORDERS = [
  {
    id: 1, code: "NEO-9942", customerName: "Lê Minh Hoàng",
    productName: "PREMIUM LEATHER LOAFERS • SIZE 42 • BLACK ONYX",
    price: 18500000, paymentMethod: "THANH TOÁN QUA VISA CARD",
    status: "ĐANG ĐÓNG GÓI", image: "",
  },
  {
    id: 2, code: "NEO-9851", customerName: "Nguyễn Thảo Nguyên",
    productName: "HERITAGE CHRONOGRAPH • ROSÉ GOLD EDITION",
    price: 145000000, paymentMethod: "BANK TRANSFER VERIFIED",
    status: "CHỜ XÁC NHẬN", image: "",
  },
  {
    id: 3, code: "NEO-9800", customerName: "Phạm Thành Nam",
    productName: "HANDCRAFTED GLASS CENTERPIECE • AURORA COLLECTION",
    price: 56200000, paymentMethod: "",
    status: "THÀNH CÔNG", deliveredDate: "12/10/2023", image: "",
  },
];

const FILTERS = ["ALL ORDERS", "PENDING", "COMPLETED"];
const ITEMS_PER_PAGE = 5;

const OrderManagement = () => {
  const navigate = useNavigate();
  const [orders, setOrders]     = useState(MOCK_ORDERS);
  const [search, setSearch]     = useState("");
  const [filter, setFilter]     = useState("ALL ORDERS");
  const [page, setPage]         = useState(1);
  const totalRevenue = orders.reduce((s, o) => s + o.price, 0);
  const newOrders    = orders.filter((o) => o.status === "CHỜ XÁC NHẬN").length;

  const filtered = orders.filter((o) => {
    const matchSearch =
      o.customerName.toLowerCase().includes(search.toLowerCase()) ||
      o.code.toLowerCase().includes(search.toLowerCase());
    const matchFilter =
      filter === "ALL ORDERS" ||
      (filter === "PENDING"   && o.status !== "THÀNH CÔNG") ||
      (filter === "COMPLETED" && o.status === "THÀNH CÔNG");
    return matchSearch && matchFilter;
  });

  const totalPages = Math.ceil(filtered.length / ITEMS_PER_PAGE);
  const paginated  = filtered.slice((page - 1) * ITEMS_PER_PAGE, page * ITEMS_PER_PAGE);

  const handleStatusChange = (id, newStatus) => {
    setOrders((prev) => prev.map((o) => o.id === id ? { ...o, status: newStatus } : o));
  };

  const stats = {
    pending:    orders.filter((o) => o.status === "CHỜ XÁC NHẬN").length,
    processing: orders.filter((o) => o.status === "ĐANG ĐÓNG GÓI" || o.status === "ĐANG GIAO").length,
    completed:  orders.filter((o) => o.status === "THÀNH CÔNG").length,
  };

  return (
    <div className="flex flex-col min-h-screen bg-[#0e0e0e]">

      <Header />

      <div className="grid flex-1 pt-[68px]" style={{ gridTemplateColumns: "185px 1fr" }}>
        <DashboardNavigationSidebarSection />

        <main>
          <div className="max-w-4xl mx-auto w-full px-6 md:px-12 py-12">

            {/* Tiêu đề */}
            <div className="flex items-start justify-between mb-10">
              <div>
                <p className="text-[10px] tracking-[2px] text-[#ffffff35] uppercase mb-1 [font-family:'Manrope-Regular',Helvetica]">
                  HỆ THỐNG ĐIỀU HÀNH
                </p>
                <h1 className="text-3xl text-[#e8e2d9] [font-family:'Noto_Serif-Regular',Helvetica]">
                  Quản Lý Đơn Hàng
                </h1>
              </div>
              <div className="text-right">
                <p className="text-[9px] tracking-[1.5px] text-[#ffffff35] uppercase mb-1 [font-family:'Manrope-Regular',Helvetica]">
                  TỔNG GIÁ TRỊ HÔM NAY
                </p>
                <p className="text-2xl text-[#e8e2d9] [font-family:'Noto_Serif-Regular',Helvetica]">
                  {totalRevenue.toLocaleString("vi-VN")}p
                </p>
              </div>
              <div className="text-right">
                <p className="text-[9px] tracking-[1.5px] text-[#ffffff35] uppercase mb-1 [font-family:'Manrope-Regular',Helvetica]">
                  ĐƠN HÀNG MỚI
                </p>
                <p className="text-2xl text-[#e8e2d9] [font-family:'Noto_Serif-Regular',Helvetica]">
                  {String(newOrders).padStart(2, "0")}
                </p>
              </div>
            </div>

            {/* Stats + VIP */}
            <div className="grid grid-cols-[1fr_260px] gap-5 mb-8">
              <OrderStatsSection stats={stats} />
              <VIPBanner count={3} />
            </div>

            {/* Search */}
            <div className="flex items-center gap-2 bg-[#1a1a1a] border border-[#ffffff10] px-4 py-2.5 mb-6">
              <Search size={13} className="text-[#ffffff40]" />
              <input
                value={search}
                onChange={(e) => { setSearch(e.target.value); setPage(1); }}
                placeholder="Search orders ..."
                className="flex-1 bg-transparent text-[11px] text-[#e8e2d9] placeholder:text-[#ffffff30] outline-none [font-family:'Manrope-Regular',Helvetica]"
              />
            </div>

            {/* Filter + Title */}
            <div className="flex items-center justify-between mb-5">
              <h2 className="text-xl text-[#e8e2d9] [font-family:'Noto_Serif-Regular',Helvetica]">
                Danh sách đơn hàng
              </h2>
              <div className="flex items-center gap-2">
                {FILTERS.map((f) => (
                  <button
                    key={f}
                    onClick={() => { setFilter(f); setPage(1); }}
                    className={`px-4 py-1.5 text-[9px] tracking-[1.5px] border transition-colors [font-family:'Manrope-Regular',Helvetica]
                      ${filter === f
                        ? "border-[#c9a96e] text-[#c9a96e] bg-[#c9a96e10]"
                        : "border-[#ffffff15] text-[#ffffff40] hover:border-[#ffffff30] hover:text-[#ffffff60]"
                      }`}
                  >
                    {f}
                  </button>
                ))}
              </div>
            </div>

            {/* Orders */}
            {paginated.length === 0 ? (
              <div className="py-16 text-center text-[#ffffff30] text-sm [font-family:'Manrope-Regular',Helvetica]">
                Không tìm thấy đơn hàng nào
              </div>
            ) : (
              paginated.map((order) => (
                <OrderCard
                  key={order.id}
                  order={order}
                  onStatusChange={handleStatusChange}
                  onViewDetail={(o) => console.log("view", o)}
                />
              ))
            )}

            {/* Pagination */}
            <div className="flex items-center justify-between mt-6">
              <p className="text-[10px] text-[#ffffff30] [font-family:'Manrope-Regular',Helvetica]">
                HIỆN THỊ {Math.min(paginated.length, ITEMS_PER_PAGE)} TRÊN {filtered.length} ĐƠN HÀNG
              </p>
              <div className="flex items-center gap-2">
                <button
                  onClick={() => setPage((p) => Math.max(1, p - 1))}
                  className="w-7 h-7 flex items-center justify-center border border-[#ffffff15] text-[#ffffff40] hover:text-[#c9a96e] hover:border-[#c9a96e40] transition-colors text-xs"
                >‹</button>
                <span className="text-[11px] text-[#e8e2d9] [font-family:'Manrope-Regular',Helvetica]">
                  {String(page).padStart(2, "0")} / {String(totalPages).padStart(2, "0")}
                </span>
                <button
                  onClick={() => setPage((p) => Math.min(totalPages, p + 1))}
                  className="w-7 h-7 flex items-center justify-center border border-[#ffffff15] text-[#ffffff40] hover:text-[#c9a96e] hover:border-[#c9a96e40] transition-colors text-xs"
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

export default OrderManagement;