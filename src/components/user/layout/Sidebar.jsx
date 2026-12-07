import { useState, useRef, useEffect } from "react";
import { Link } from "react-router-dom";
import { userMenus } from "../../../constant";
import {
  ChevronLeft,
  ChevronDown,
  X,
  Search,
  ShieldCheck,
  User,
  LogOut,
} from "lucide-react";
import { useAppKitAccount } from "@reown/appkit/react";

export default function Sidebar({
  isSidebarOpen,
  setIsSidebarOpen,
  isHovered = false,
  setIsHovered = () => {},
  isMobileMenuOpen,
  setIsMobileMenuOpen,
  activeTab,
  setActiveTab,
  singleuser,
  auth,
  handleLogout,
}) {
  const [searchQuery, setSearchQuery] = useState("");
  const [openMenu, setOpenMenu] = useState(() => {
    const activeMenu = userMenus.find(
      (menu) =>
        menu.name === activeTab ||
        menu.submenu?.some((submenu) => submenu.name === activeTab),
    );
    return activeMenu?.submenu?.length ? activeMenu.name : null;
  });
  const { isConnected, address } = useAppKitAccount();

  // Sidebar expands if explicitly open OR hovered on desktop OR open on mobile
  const isExpanded = isSidebarOpen || isHovered || isMobileMenuOpen;

  /*
    Hover-to-open / hover-to-collapse, debounced.

    Handlers live on the <aside> itself (so the whole current width — 80px
    collapsed or 288px expanded — is hoverable, not just a narrow strip).

    The debounce (setTimeout on leave, cleared on re-enter) is what stops the
    "vibration": as the width animates 80px -> 288px, the cursor can briefly
    end up outside the element's bounds for a frame or two, which would
    otherwise fire mouseleave -> collapse -> mouseenter -> expand in a tight
    loop. Delaying the collapse by ~150ms absorbs that noise, while a genuine
    "mouse left the sidebar" still collapses it shortly after.
  */
  const hoverTimeoutRef = useRef(null);

  const handleMouseEnter = () => {
    if (hoverTimeoutRef.current) {
      clearTimeout(hoverTimeoutRef.current);
      hoverTimeoutRef.current = null;
    }
    setIsHovered(true);
  };

  const handleMouseLeave = () => {
    hoverTimeoutRef.current = setTimeout(() => {
      setIsHovered(false);
      hoverTimeoutRef.current = null;
    }, 150);
  };

  // Clean up any pending timeout if the component unmounts mid-hover
  useEffect(() => {
    return () => {
      if (hoverTimeoutRef.current) clearTimeout(hoverTimeoutRef.current);
    };
  }, []);

  const filteredMenus = userMenus.filter((menu) => {
    if (!searchQuery) return true;
    const matchMain = menu.name
      .toLowerCase()
      .includes(searchQuery.toLowerCase());
    const matchSub = menu.submenu?.some((sub) =>
      sub.name.toLowerCase().includes(searchQuery.toLowerCase()),
    );
    return matchMain || matchSub;
  });

  return (
    <>
      {/* Mobile Overlay Backdrop */}
      {isMobileMenuOpen && (
        <div
          onClick={() => setIsMobileMenuOpen(false)}
          className="fixed inset-0 bg-black/60 backdrop-blur-sm z-40 md:hidden transition-opacity duration-300"
        />
      )}

      {/* Sidebar Container */}
      <aside
        onMouseEnter={handleMouseEnter}
        onMouseLeave={handleMouseLeave}
        style={{
          transition:
            "width 350ms cubic-bezier(0.4, 0, 0.2, 1), transform 350ms cubic-bezier(0.4, 0, 0.2, 1)",
        }}
        className={`fixed top-0 left-0 z-50 h-screen bg-[#090414]/95 backdrop-blur-2xl border-r border-purple-500/20 text-white shadow-[10px_0_40px_rgba(0,0,0,0.8)] flex flex-col justify-between overflow-hidden
          ${
            isMobileMenuOpen
              ? "translate-x-0 w-72"
              : "-translate-x-full md:translate-x-0"
          }
          ${isExpanded ? "md:w-72" : "md:w-20"}
        `}
      >
        {/* Top Section: Brand + Navigation */}
        <div className="p-3 flex flex-col h-full overflow-y-auto no-scrollbar">
          {/* Logo & Header */}
          <div className="flex items-center justify-between mb-5 px-1 relative">
            <div className="flex items-center space-x-3 min-w-0">
              <Link to="/" className="flex-shrink-0">
                <div className="w-10 h-10 rounded-xl bg-gradient-to-tr from-[#7e22ce] via-[#c026d3] to-[#eaff00] p-[1.5px] flex items-center justify-center shadow-lg shadow-purple-500/30">
                  <div className="w-full h-full bg-[#07030e] rounded-[10px] flex items-center justify-center overflow-hidden">
                    <img
                      src="/logo.png"
                      className="w-8 h-8 object-contain"
                      alt="NextGen Logo"
                    />
                  </div>
                </div>
              </Link>

              <div
                className={`transition-all duration-350 ease-[cubic-bezier(0.4,0,0.2,1)] whitespace-nowrap overflow-hidden ${
                  isExpanded
                    ? "opacity-100 max-w-[200px]"
                    : "opacity-0 max-w-0 pointer-events-none"
                }`}
              >
                <h1 className="font-heading font-extrabold text-white text-sm leading-tight tracking-wide truncate">
                  NextGen
                </h1>
                <p className="text-[10px] font-mono text-[#eaff00] tracking-widest uppercase mt-0.5 truncate">
                  Crypto Suite v2.4
                </p>
              </div>
            </div>

            {/* Mobile Close Button */}
            <button
              onClick={() => setIsMobileMenuOpen(false)}
              className="md:hidden text-zinc-400 hover:text-white p-1 transition-colors"
            >
              <X className="w-5 h-5" />
            </button>
          </div>

          {/* Search Bar Section */}
          {!isExpanded ? (
            <button
              onClick={() => {
                setIsSidebarOpen(true);
              }}
              className="w-full flex items-center justify-center p-2.5 mb-3 rounded-xl text-zinc-400 hover:text-white hover:bg-white/[0.04] transition-all cursor-pointer"
              title="Search menu"
            >
              <Search className="w-5 h-5 text-zinc-400" />
            </button>
          ) : (
            <div className="mb-4 px-1 transition-all duration-300">
              <div className="relative">
                <Search className="absolute left-3 top-2.5 w-4 h-4 text-zinc-400" />
                <input
                  type="text"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  placeholder="Search menu..."
                  className="w-full bg-[#05020a] border border-purple-500/25 rounded-xl py-2 pl-9 pr-8 text-xs text-white placeholder-zinc-500 focus:outline-none focus:border-[#eaff00] focus:ring-1 focus:ring-[#eaff00]/50 transition-all font-mono"
                />
                {searchQuery && (
                  <button
                    onClick={() => setSearchQuery("")}
                    className="absolute right-2.5 top-2.5 text-zinc-400 hover:text-white"
                  >
                    <X className="w-3.5 h-3.5" />
                  </button>
                )}
              </div>
            </div>
          )}

          {/* Navigation Links */}
          <nav className="space-y-1.5 flex-1">
            {filteredMenus.map((menu, index) => {
              const isActive = activeTab === menu.name;
              const hasSubmenu = menu.submenu && menu.submenu.length > 0;
              const isOpen = openMenu === menu.name;
              const Icon = menu.icon;

              return (
                <div key={menu.name || index}>
                  {!hasSubmenu ? (
                    <Link
                      to={menu.to}
                      className={`relative flex items-center rounded-xl transition-all duration-200 group ${
                        isExpanded
                          ? "px-3 py-2.5 justify-between"
                          : "p-2.5 justify-center"
                      } ${
                        isActive
                          ? "bg-gradient-to-r from-purple-600/30 via-purple-900/15 to-transparent text-[#eaff00] border-l-2 border-[#eaff00] shadow-[0_0_15px_rgba(168,85,247,0.15)] font-bold"
                          : "text-zinc-400 hover:text-white hover:bg-white/[0.04]"
                      }`}
                      title={!isExpanded ? menu.name : undefined}
                      onClick={() => {
                        setActiveTab(menu.name);
                        setOpenMenu(null);
                        if (isMobileMenuOpen) setIsMobileMenuOpen(false);
                      }}
                    >
                      <div className="flex items-center space-x-3 min-w-0">
                        {Icon && (
                          <Icon
                            className={`w-5 h-5 flex-shrink-0 transition-colors ${
                              isActive
                                ? "text-[#eaff00] drop-shadow-[0_0_8px_rgba(234,255,0,0.5)]"
                                : "text-zinc-400 group-hover:text-purple-400"
                            }`}
                          />
                        )}
                        <span
                          className={`transition-all duration-350 ease-[cubic-bezier(0.4,0,0.2,1)] text-xs whitespace-nowrap overflow-hidden ${
                            isExpanded
                              ? "opacity-100 max-w-[200px]"
                              : "opacity-0 max-w-0 pointer-events-none"
                          }`}
                        >
                          {menu.name}
                        </span>
                      </div>
                    </Link>
                  ) : (
                    <>
                      <button
                        type="button"
                        aria-expanded={isOpen}
                        className={`w-full relative flex items-center rounded-xl transition-all duration-200 group ${
                          isExpanded
                            ? "px-3 py-2.5 justify-between"
                            : "p-2.5 justify-center"
                        } ${
                          isActive || (isExpanded && isOpen)
                            ? "bg-purple-600/20 text-[#eaff00] border-l-2 border-[#eaff00] font-bold"
                            : "text-zinc-400 hover:text-white hover:bg-white/[0.04]"
                        }`}
                        title={!isExpanded ? menu.name : undefined}
                        onClick={() => {
                          setActiveTab(menu.name);
                          setOpenMenu((currentOpen) =>
                            currentOpen === menu.name ? null : menu.name,
                          );
                        }}
                      >
                        <div className="flex items-center space-x-3 min-w-0">
                          {Icon && (
                            <Icon
                              className={`w-5 h-5 flex-shrink-0 transition-colors ${
                                isActive || (isExpanded && isOpen)
                                  ? "text-[#eaff00] drop-shadow-[0_0_8px_rgba(234,255,0,0.5)]"
                                  : "text-zinc-400 group-hover:text-purple-400"
                              }`}
                            />
                          )}
                          <span
                            className={`transition-all duration-350 ease-[cubic-bezier(0.4,0,0.2,1)] text-xs whitespace-nowrap overflow-hidden ${
                              isExpanded
                                ? "opacity-100 max-w-[200px]"
                                : "opacity-0 max-w-0 pointer-events-none"
                            }`}
                          >
                            {menu.name}
                          </span>
                        </div>

                        <ChevronDown
                          className={`w-4 h-4 text-zinc-400 transition-all duration-350 ease-[cubic-bezier(0.4,0,0.2,1)] ${
                            isOpen ? "rotate-180 text-[#eaff00]" : ""
                          } ${
                            isExpanded
                              ? "opacity-100 max-w-5 ml-auto"
                              : "opacity-0 max-w-0 overflow-hidden pointer-events-none"
                          }`}
                        />
                      </button>

                      {/* Smooth Curved Tree-Branch Submenu Panel */}
                      <div
                        className={`relative ml-6 pl-4 space-y-1.5 my-2 transition-all duration-350 ease-[cubic-bezier(0.4,0,0.2,1)] overflow-hidden ${
                          isExpanded && isOpen
                            ? "max-h-[600px] opacity-100"
                            : "max-h-0 opacity-0 pointer-events-none"
                        }`}
                      >
                        {menu.submenu.map((submenu, subIndex, arr) => {
                          const isSubActive = activeTab === submenu.name;
                          const SubIcon = submenu.icon;
                          const isLast = subIndex === arr.length - 1;

                          return (
                            <div
                              key={submenu.name || subIndex}
                              className="relative group/sub flex items-center"
                            >
                              {/* Curved Branch Elbow Line */}
                              <span
                                className={`absolute -left-4 top-0 w-3.5 h-[50%] border-l-2 border-b-2 rounded-bl-xl pointer-events-none transition-colors duration-200 ${
                                  isSubActive
                                    ? "border-[#eaff00]"
                                    : "border-purple-500/20"
                                }`}
                              />
                              {/* Vertical Continuation Line (Only for non-last items) */}
                              {!isLast && (
                                <span className="absolute -left-4 top-[50%] bottom-0 w-0 border-l-2 border-purple-500/20 pointer-events-none" />
                              )}

                              <Link
                                to={submenu.to}
                                className={`relative w-full flex items-center px-3 py-2 text-xs rounded-xl transition-all duration-200 ${
                                  isSubActive
                                    ? "bg-purple-600/20 text-[#eaff00] font-bold border-l-2 border-[#eaff00] shadow-sm"
                                    : "text-zinc-400 hover:text-white hover:bg-white/[0.04]"
                                }`}
                                onClick={() => {
                                  setActiveTab(submenu.name);
                                  if (isMobileMenuOpen)
                                    setIsMobileMenuOpen(false);
                                }}
                              >
                                {SubIcon && (
                                  <SubIcon
                                    className={`w-3.5 h-3.5 mr-2.5 flex-shrink-0 transition-colors ${
                                      isSubActive ? "text-[#eaff00]" : "text-zinc-500 group-hover/sub:text-purple-400"
                                    }`}
                                  />
                                )}
                                <span className="truncate">{submenu.name}</span>
                              </Link>
                            </div>
                          );
                        })}
                      </div>
                    </>
                  )}
                </div>
              );
            })}
          </nav>

          {/* Bottom Utilities */}
          <div className="pt-4 border-t border-purple-500/20 mt-auto">
            <div
              className={`flex items-center justify-between rounded-xl transition-all duration-300 ${isExpanded ? "p-2 bg-[#0c061a] border border-purple-500/20" : "p-0"}`}
            >
              <Link
                to={`/user/profile/${auth?.id}`}
                className={`flex items-center min-w-0 hover:opacity-80 transition-opacity ${isExpanded ? "gap-3" : "w-full justify-center p-2 rounded-xl bg-[#0c061a] border border-purple-500/20"}`}
                title={
                  !isExpanded ? singleuser?.fullname || "Profile" : undefined
                }
                onClick={() => {
                  if (isMobileMenuOpen) setIsMobileMenuOpen(false);
                }}
              >
                <div className="flex-shrink-0 w-8 h-8 rounded-full bg-purple-500/20 border border-purple-500/40 flex items-center justify-center overflow-hidden">
                  <User className="w-4 h-4 text-purple-300" />
                </div>
                <div
                  className={`flex flex-col min-w-0 transition-all duration-350 ease-[cubic-bezier(0.4,0,0.2,1)] ${isExpanded ? "opacity-100 max-w-[120px]" : "opacity-0 max-w-0 pointer-events-none"}`}
                >
                  <p className="text-[12px] font-semibold text-white truncate leading-tight">
                    {singleuser?.username || auth?.username || "MW673874"}
                  </p>
                  <p className="text-[10px] text-zinc-400 truncate leading-tight">
                    {singleuser?.email || auth?.email || "demo@yopmail.com"}
                  </p>
                  <p className="text-[10px] text-[#eaff00] font-mono truncate leading-tight">
                    {isConnected && address
                      ? `${address.slice(0, 5)}....${address.slice(-4)}`
                      : singleuser?.bep20 || auth?.bep20
                      ? `${(singleuser?.bep20 || auth?.bep20).slice(0, 5)}....${(singleuser?.bep20 || auth?.bep20).slice(-4)}`
                      : "0x45E....3A13A32"}
                  </p>
                </div>
              </Link>

              {/* Logout Button */}
              <button
                onClick={handleLogout}
                className={`flex-shrink-0 text-zinc-400 hover:text-rose-400 hover:bg-rose-500/10 rounded-lg transition-colors flex items-center justify-center ${isExpanded ? "w-8 h-8" : "hidden"}`}
                title="Logout"
              >
                <LogOut className="w-4 h-4" />
              </button>
            </div>

            {!isExpanded && (
              <button
                onClick={handleLogout}
                className="w-full flex items-center justify-center p-2 mt-2 text-zinc-400 hover:text-rose-400 hover:bg-rose-500/10 rounded-xl transition-colors bg-[#0c061a] border border-purple-500/20"
                title="Logout"
              > 
                <LogOut className="w-4 h-4" />
              </button>
            )}
          </div>
        </div>
      </aside>
    </>
  );
}