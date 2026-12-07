import { useState } from "react";
import { Link } from "react-router-dom";
import { ChevronDown, ChevronLeft, X } from "lucide-react";
import { MainMenu } from "./menuData";

export default function Sidebar({
  isSidebarOpen,
  setIsSidebarOpen,
  isMobileMenuOpen,
  setIsMobileMenuOpen,
  activeTab,
  setActiveTab,
}) {
  const [openMenu, setOpenMenu] = useState(() => {
    const activeMenu = MainMenu.find(
      (menu) =>
        menu.name === activeTab ||
        menu.submenu?.some((submenu) => submenu.name === activeTab),
    );
    return activeMenu?.submenu?.length ? activeMenu.name : null;
  });

  return (
    <>
      {/* Mobile Overlay */}
      {isMobileMenuOpen && (
        <div
          className="fixed inset-0 bg-black/75 backdrop-blur-sm z-40 md:hidden"
          onClick={() => setIsMobileMenuOpen(false)}
        />
      )}

      <aside
        className={`fixed top-0 left-0 h-full bg-[var(--color-navy)] border-r border-[var(--color-navy-light)] text-[var(--color-ink)] transition-all duration-300 z-50 shadow-xl
          ${isMobileMenuOpen ? "w-72" : isSidebarOpen ? "w-64" : "md:w-20"}
          ${isMobileMenuOpen ? "translate-x-0" : "-translate-x-full md:translate-x-0"}
        `}
      >
        {/* Logo Section */}
        <div className="flex items-center justify-between px-4 py-4 border-b border-[var(--color-navy-light)]">
          <Link to="/" className="flex items-center gap-2">
            <img src="/logo.png" className="w-11" alt="logo" />

            {(isSidebarOpen || isMobileMenuOpen) && (
              <span className="text-lg font-bold text-[var(--color-ink)]">
                Admin Panel
              </span>
            )}
          </Link>
          <button
            onClick={() => setIsMobileMenuOpen(false)}
            className="md:hidden p-2 text-[var(--color-muted)] hover:text-[var(--color-ink)] hover:bg-purple-500/15 rounded-lg transition-all"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Toggle Button */}
        <button
          onClick={() => setIsSidebarOpen(!isSidebarOpen)}
          className="absolute top-20 -right-3.5 p-1.5 text-[var(--color-ink)] bg-[var(--color-primary)] hover:bg-[var(--color-primary-dark)] border-2 border-[var(--color-navy)] rounded-full hidden md:block shadow-lg hover:scale-110 transition-all duration-300 z-50"
        >
          <ChevronLeft
            className={`w-3.5 h-3.5 transition-transform duration-300 ${
              isSidebarOpen ? "" : "rotate-180"
            }`}
          />
        </button>

        {/* Menu Items - No scrollbar */}
        <div className="flex flex-col h-full overflow-y-auto [scrollbar-width:none] [-ms-overflow-style:none] [&::-webkit-scrollbar]:hidden">
          <ul className="flex flex-col gap-1 p-3">
            {MainMenu.map((menu, index) => {
              const isActive = activeTab === menu.name;
              const hasSubmenu = menu.submenu && menu.submenu.length > 0;
              const isOpen = openMenu === menu.name;
              const submenuId = `admin-submenu-${index}`;

              return (
                <div key={menu.name}>
                  {!hasSubmenu ? (
                    <Link
                      to={menu.to}
                      className={`flex items-center w-full transition-all duration-300 rounded-xl group ${
                        isSidebarOpen || isMobileMenuOpen
                          ? "px-3 py-2.5"
                          : "p-2 justify-center"
                      } ${
                        isActive
                          ? "bg-purple-500/15 text-[#00f2fe] border border-[var(--color-primary)]/30 font-semibold"
                          : "hover:bg-purple-500/15 hover:text-[#00f2fe]"
                      }`}
                      onClick={() => {
                        setActiveTab(menu.name);
                        setOpenMenu(null);
                        if (isMobileMenuOpen) setIsMobileMenuOpen(false);
                      }}
                    >
                      <div
                        className={`${isActive ? "text-[#00f2fe]" : "text-[var(--color-muted)] group-hover:text-[#00f2fe]"} transition-colors duration-200`}
                      >
                        {menu.icon && <menu.icon className="w-5 h-5" />}
                      </div>
                      {(isSidebarOpen || isMobileMenuOpen) && (
                        <span
                          className={`ml-3 text-sm font-medium transition-colors duration-200 ${
                            isActive
                              ? "text-[#00f2fe] font-semibold"
                              : "text-[var(--color-ink)] group-hover:text-[#00f2fe]"
                          }`}
                        >
                          {menu.name}
                        </span>
                      )}
                    </Link>
                  ) : (
                    <>
                      <button
                        type="button"
                        aria-expanded={isOpen}
                        aria-controls={submenuId}
                        className={`flex items-center w-full transition-all duration-300 rounded-xl group ${
                          isSidebarOpen || isMobileMenuOpen
                            ? "px-3 py-2.5"
                            : "p-2 justify-center"
                        } ${
                          isActive
                            ? "bg-purple-500/15 text-[#00f2fe] border border-[var(--color-primary)]/30 font-semibold"
                            : "hover:bg-purple-500/15 hover:text-[#00f2fe]"
                        }`}
                        onClick={() => {
                          setActiveTab(menu.name);
                          setOpenMenu((currentOpen) =>
                            currentOpen === menu.name ? null : menu.name,
                          );
                        }}
                      >
                        <div
                          className={`${isActive ? "text-[#00f2fe]" : "text-[var(--color-muted)] group-hover:text-[#00f2fe]"} transition-colors duration-200`}
                        >
                          {menu.icon && <menu.icon className="w-5 h-5" />}
                        </div>
                        {(isSidebarOpen || isMobileMenuOpen) && (
                          <span
                            className={`ml-3 text-sm font-medium transition-colors duration-200 ${
                              isActive
                                ? "text-[#00f2fe] font-semibold"
                                : "text-[var(--color-ink)] group-hover:text-[#00f2fe]"
                            }`}
                          >
                            {menu.name}
                          </span>
                        )}
                        {(isSidebarOpen || isMobileMenuOpen) && (
                          <ChevronDown
                            className={`w-4 h-4 ml-auto transition-transform duration-300 ${
                              isOpen ? "rotate-180" : ""
                            } ${isActive ? "text-[#00f2fe]" : "text-[var(--color-muted)]"}`}
                          />
                        )}
                      </button>

                      {isOpen && (isSidebarOpen || isMobileMenuOpen) && (
                        <div
                          id={submenuId}
                          className="ml-6 mt-1 space-y-1"
                        >
                          {menu.submenu.map((submenu, subIndex) => (
                            <Link
                              key={subIndex}
                              to={submenu.to}
                              className={`flex items-center gap-3 px-3 py-2 rounded-lg text-sm transition-all duration-200 ${
                                activeTab === submenu.name
                                  ? "bg-purple-500/15 text-[#00f2fe] border-l-2 border-[var(--color-primary)] font-semibold"
                                  : "text-[var(--color-muted)] hover:text-[#00f2fe] hover:bg-purple-500/15"
                              }`}
                              onClick={() => {
                                setActiveTab(submenu.name);
                                if (isMobileMenuOpen)
                                  setIsMobileMenuOpen(false);
                              }}
                            >
                              {submenu.icon && (
                                <submenu.icon className="w-4 h-4" />
                              )}
                              <span>{submenu.name}</span>
                            </Link>
                          ))}
                        </div>
                      )}
                    </>
                  )}
                </div>
              );
            })}
          </ul>

          {/* Bottom Section */}
          <div className="mt-auto p-3 border-t border-[var(--color-navy-light)]">
            <div
              className={`flex items-center gap-3 rounded-xl p-2 bg-[var(--color-abyss)] border border-[var(--color-navy-light)] ${isSidebarOpen || isMobileMenuOpen ? "" : "justify-center"}`}
            >
              <div className="w-8 h-8 rounded-full bg-[var(--color-primary)] flex items-center justify-center text-[var(--color-ink)] shadow-sm font-bold text-xs">
                V
              </div>
              {(isSidebarOpen || isMobileMenuOpen) && (
                <div>
                  <p className="text-xs font-medium text-[var(--color-ink)]">
                    Version 1.0.0
                  </p>
                  <p className="text-xs text-[var(--color-muted)]">© 2024</p>
                </div>
              )}
            </div>
          </div>
        </div>
      </aside>
    </>
  );
}
