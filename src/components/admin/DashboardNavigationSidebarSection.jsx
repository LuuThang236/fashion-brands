import { useNavigate, useLocation } from "react-router-dom";
import icon3 from "../../assets/admin/icon-3.svg";
import icon4 from "../../assets/admin/icon-4.svg";
import icon5 from "../../assets/admin/icon-5.svg";
import icon10 from "../../assets/admin/icon-10.svg";
import icon11 from "../../assets/admin/icon-11.svg";
import icon12 from "../../assets/admin/icon-12.svg";
import icon13 from "../../assets/admin/icon-13.svg";
import icon14 from "../../assets/admin/icon-14.svg";

const mainNavItems = [
  { label: "BỘ SƯU TẬP",    icon: icon10, iconW: "w-[17px]", iconH: "h-[17px]", path: "/admin/collections" },
  { label: "KHO HÀNG",       icon: icon11, iconW: "w-[17px]", iconH: "h-[17px]", path: "/admin/inventory" },
  { label: "TỔNG SẢN PHẨM", icon: icon12, iconW: "w-[16px]", iconH: "h-[17px]", path: "/admin/products" },
  { label: "ĐƠN HÀNG",       icon: icon13, iconW: "w-[14px]", iconH: "h-[17px]", path: "/admin/orders" },
  { label: "KHÁCH HÀNG",     icon: icon14, iconW: "w-[19px]", iconH: "h-[14px]", path: "/admin/customers" },
];

const bottomNavItems = [
  { label: "CÀI ĐẶT",   icon: icon4, iconW: "w-[11px]", iconH: "h-[11px]", path: "/admin/settings" },
  { label: "ĐĂNG XUẤT", icon: icon5, iconW: "w-[10px]", iconH: "h-[10px]", path: "/login" },
];

export const DashboardNavigationSidebarSection = () => {
  const navigate = useNavigate();
  const { pathname } = useLocation();

  return (
    <aside
      aria-label="Sidebar navigation"
      className="flex flex-col flex-shrink-0 w-[185px] sticky top-[68px] h-[calc(100vh-68px)] bg-[#131313] border-r border-[#ffffff1a] overflow-hidden"
    >
      {/* Logo + profile */}
      <div className="flex items-center gap-3 px-5 pt-8 pb-6">
        <div className="w-9 h-9 rounded-full border border-[#fac493] overflow-hidden flex-shrink-0 bg-[#2a2a2a]">
          <div className="w-full h-full bg-[url(/admin-profile.png)] bg-cover bg-center" />
        </div>
        <div className="min-w-0">
          <p className="text-[#fac493] text-[11px] font-bold tracking-[1px] leading-4 [font-family:'Noto_Serif-Bold',Helvetica] whitespace-nowrap">
            ATELIER
          </p>
          <p className="text-[#ffffff80] text-[9px] tracking-[0.3px] leading-[14px] [font-family:'Manrope-Regular',Helvetica] whitespace-nowrap">
            HỆ THỐNG QUẢN TRỊ
          </p>
        </div>
      </div>

      {/* Bảng điều khiển */}
      <div className="px-3 mb-2">
        <button
          type="button"
          onClick={() => navigate("/admin")}
          className={`w-full flex items-center gap-3 px-3 py-3 text-left transition-colors
            ${pathname === "/admin"
              ? "bg-[#fac493]"
              : "bg-[#ffffff0d] hover:bg-[#ffffff15]"
            }`}
        >
          <div className="w-[19px] h-[17px] flex items-center justify-center flex-shrink-0">
            <img src={icon3} alt="" aria-hidden="true" className="w-[17px] h-[17px]" />
          </div>
          <span className={`text-[11px] tracking-[0.6px] leading-5 whitespace-nowrap [font-family:'Noto_Serif-Regular',Helvetica]
            ${pathname === "/admin" ? "text-[#131313]" : "text-[#ffffff80]"}`}>
            BẢNG ĐIỀU KHIỂN
          </span>
        </button>
      </div>

      {/* Main nav */}
      <nav aria-label="Section navigation" className="flex flex-col gap-0.5 px-3 flex-1 overflow-y-auto">
        {mainNavItems.map((item) => {
          const isActive = pathname === item.path;
          return (
            <button
              key={item.label}
              type="button"
              onClick={() => navigate(item.path)}
              className={`w-full flex items-center gap-3 px-3 py-3 text-left rounded transition-colors duration-150
                ${isActive
                  ? "bg-[#ffffff0d] border-r-2 border-[#fac493]"
                  : "hover:bg-[#ffffff08]"
                }`}
            >
              <div className="w-[19px] h-[17px] flex items-center justify-center flex-shrink-0">
                <img src={item.icon} alt="" aria-hidden="true" className={`${item.iconW} ${item.iconH}`} />
              </div>
              <span className={`text-[11px] tracking-[0.6px] leading-5 whitespace-nowrap
                ${isActive
                  ? "text-[#fac493] font-bold [font-family:'Noto_Serif-Bold',Helvetica]"
                  : "text-[#ffffff80] [font-family:'Noto_Serif-Regular',Helvetica]"
                }`}>
                {item.label}
              </span>
            </button>
          );
        })}
      </nav>

      {/* Bottom */}
      <div className="px-5 py-6 border-t border-[#ffffff0d] flex flex-col gap-3">
        <button
          type="button"
          className="w-full py-3 flex items-center justify-center bg-[linear-gradient(162deg,#fac493_0%,#d8bbf6_100%)]"
        >
          <span className="text-[#131313] text-[10px] tracking-[2.5px] leading-5 whitespace-nowrap [font-family:'Manrope-Regular',Helvetica]">
            VIEW REPORTS
          </span>
        </button>

        <nav aria-label="Account actions" className="flex flex-col gap-0.5">
          {bottomNavItems.map((item) => (
            <button
              key={item.label}
              type="button"
              onClick={() => navigate(item.path)}
              className="w-full flex items-center gap-3 px-2 py-2 text-left rounded hover:bg-[#ffffff08] transition-colors"
            >
              <div className="w-[19px] h-[17px] flex items-center justify-center flex-shrink-0">
                <img src={item.icon} alt="" aria-hidden="true" className={`${item.iconW} ${item.iconH}`} />
              </div>
              <span className="text-[#ffffff80] text-[9px] tracking-[2px] leading-[15px] whitespace-nowrap [font-family:'Manrope-Bold',Helvetica]">
                {item.label}
              </span>
            </button>
          ))}
        </nav>
      </div>
    </aside>
  );
};