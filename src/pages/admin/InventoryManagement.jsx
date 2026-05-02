import Header from "@/components/layout/Header";
import Footer from "@/components/layout/Footer";
import { DashboardNavigationSidebarSection } from "@/components/admin/DashboardNavigationSidebarSection";
import InventoryFilters from "@/components/admin/inventory/InventoryFilters";
import InventoryTable from "@/components/admin/inventory/InventoryTable";
import { useState } from "react";
import { allProducts } from "@/data/products";

const InventoryManagement = () => {
  const [search, setSearch] = useState("");
  const [category, setCategory] = useState("TẤT CẢ DANH MỤC");
  const [status, setStatus] = useState("TRẠNG THÁI TỒN KHO");

  const filtered = allProducts.filter((p) => {
    const matchSearch =
      p.name.toLowerCase().includes(search.toLowerCase()) ||
      (p.sku || "").toLowerCase().includes(search.toLowerCase());
    const matchCat =
      category === "TẤT CẢ DANH MỤC" ||
      p.collection?.toLowerCase() === category.toLowerCase();
    return matchSearch && matchCat;
  });

  return (
    <div className="flex flex-col min-h-screen bg-[#0e0e0e]">
      <Header />

      <div className="flex flex-1 pt-[68px] min-h-[calc(100vh-68px)]">
        <DashboardNavigationSidebarSection />

        <main className="flex-1 min-w-0 overflow-y-auto overflow-x-hidden">
          <div className="max-w-5xl mx-auto px-6 md:px-12 py-12">

            {/* Tiêu đề */}
            <div className="flex items-start justify-between mb-8">
              <div>
                <h1 className="text-4xl text-[#e8e2d9] [font-family:'Noto_Serif-Regular',Helvetica] mb-2">
                  Quản lý Kho hàng
                </h1>
                <p className="text-sm text-[#ffffff60] [font-family:'Manrope-Regular',Helvetica]">
                  Theo dõi tồn kho, biến thể và trạng thái cung ứng.
                </p>
              </div>
              <button className="px-5 py-2.5 border border-[#fac493] text-[#fac493] text-[10px] tracking-[2px] [font-family:'Manrope-Regular',Helvetica] hover:bg-[#fac49315] transition-colors">
                UPDATE STOCK
              </button>
            </div>

            {/* Filters */}
            <InventoryFilters
              search={search}
              setSearch={setSearch}
              category={category}
              setCategory={setCategory}
              status={status}
              setStatus={setStatus}
            />

            {/* Table */}
            <InventoryTable products={filtered} />

            {/* Pagination */}
            <Pagination total={filtered.length} />
          </div>
        </main>
      </div>

      <Footer />
    </div>
  );
};

const Pagination = ({ total }) => {
  const [page, setPage] = useState(1);
  const totalPages = Math.ceil(total / 10);

  return (
    <div className="flex items-center justify-between mt-6">
      <p className="text-[11px] text-[#ffffff40] [font-family:'Manrope-Regular',Helvetica]">
        HIỆN THỊ 1-{Math.min(10, total)} CỦA {total} SẢN PHẨM
      </p>
      <div className="flex items-center gap-1">
        <button
          onClick={() => setPage((p) => Math.max(1, p - 1))}
          className="w-7 h-7 flex items-center justify-center text-[#ffffff40] hover:text-[#fac493] border border-[#ffffff10] hover:border-[#fac49340] transition-colors text-xs"
        >
          ‹
        </button>
        {Array.from({ length: Math.min(totalPages, 5) }, (_, i) => i + 1).map((n) => (
          <button
            key={n}
            onClick={() => setPage(n)}
            className={`w-7 h-7 flex items-center justify-center text-[10px] tracking-wider border transition-colors
              ${page === n
                ? "bg-[#fac493] text-[#131313] border-[#fac493] [font-family:'Manrope-Bold',Helvetica]"
                : "text-[#ffffff40] border-[#ffffff10] hover:border-[#fac49340] hover:text-[#fac493] [font-family:'Manrope-Regular',Helvetica]"
              }`}
          >
            {n}
          </button>
        ))}
        {totalPages > 5 && (
          <>
            <span className="text-[#ffffff30] text-xs px-1">...</span>
            <button
              onClick={() => setPage(totalPages)}
              className="w-7 h-7 flex items-center justify-center text-[10px] text-[#ffffff40] border border-[#ffffff10] hover:border-[#fac49340] hover:text-[#fac493] transition-colors"
            >
              {totalPages}
            </button>
          </>
        )}
        <button
          onClick={() => setPage((p) => Math.min(totalPages, p + 1))}
          className="w-7 h-7 flex items-center justify-center text-[#ffffff40] hover:text-[#fac493] border border-[#ffffff10] hover:border-[#fac49340] transition-colors text-xs"
        >
          ›
        </button>
      </div>
    </div>
  );
};

export default InventoryManagement;