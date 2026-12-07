import { useState, useEffect } from "react";
import { Outlet, useNavigate } from "react-router-dom";
import Sidebar from "./Sidebar";
import {
  Menu,
  User,
  LogOut,
  HomeIcon,
  Bell,
  Settings,
  ChevronDown,
  Shield,
} from "lucide-react";
import { useSelector, useDispatch } from "react-redux";
import { signoutadmin } from "../../../redux/authSlice";

export const Layout = ({ PageName }) => {
  const [isSidebarOpen, setIsSidebarOpen] = useState(true);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [activeTab, setActiveTab] = useState("Dashboard");
  const [profileOpen, setProfileOpen] = useState(false);
  const [notificationOpen, setNotificationOpen] = useState(false);

  const dispatch = useDispatch();
  const navigate = useNavigate();
  const admin = useSelector((state) => state.auth.admin);

  // Handle window resize - close mobile menu on larger screens
  useEffect(() => {
    const handleResize = () => {
      if (window.innerWidth >= 768) {
        setIsMobileMenuOpen(false);
      }
    };
    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, []);

  /* =======================
     LOGOUT BUTTON
  ======================= */
  const handleLogout = async () => {
    localStorage.clear();
    await dispatch(signoutadmin());
    window.location.href = "/admin-login";
  };

  // Sample notifications
  const notifications = [
    { id: 1, title: "New user registered", time: "2 min ago", read: false },
    { id: 2, title: "Deposit request pending", time: "15 min ago", read: false },
    { id: 3, title: "Withdrawal completed", time: "1 hour ago", read: true },
  ];

  return (
    <div className="flex h-screen bg-[var(--color-abyss)] text-[var(--color-ink)]">
      {/* Sidebar */}
      <Sidebar
        isSidebarOpen={isSidebarOpen}
        setIsSidebarOpen={setIsSidebarOpen}
        isMobileMenuOpen={isMobileMenuOpen}
        setIsMobileMenuOpen={setIsMobileMenuOpen}
        activeTab={activeTab}
        setActiveTab={setActiveTab}
      />

      {/* Main Content Area */}
      <div
        className={`flex flex-col flex-1 transition-all duration-300 overflow-x-hidden ${
          isSidebarOpen && !isMobileMenuOpen ? "md:ml-64" : "md:ml-16"
        }`}
      >
        {/* Header */}
        <header className="sticky top-0 z-30 flex justify-between items-center w-full bg-[var(--color-navy)] border-b border-[var(--color-navy-light)] px-4 py-2 shadow-sm">
          {/* Left Section */}
          <nav aria-label="Breadcrumb" className="flex items-center gap-3">
            {/* Mobile Menu Button */}
            <button
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
              className="md:hidden p-2 text-[var(--color-muted)] hover:text-[var(--color-ink)] hover:bg-purple-500/15 rounded-lg transition-all duration-200"
            >
              <Menu className="w-5 h-5" />
            </button>

            {/* Breadcrumb */}
            <div className="hidden md:flex items-center gap-2">
              <div className="p-1.5 rounded-lg bg-purple-500/15">
                <HomeIcon className="w-4 h-4 text-[var(--color-primary)]" />
              </div>
              <span className="text-sm text-[var(--color-muted)]">Admin</span>
              <span className="text-[var(--color-muted)] text-sm">/</span>
              <span className="text-sm font-medium text-[var(--color-ink)]">{PageName || "Dashboard"}</span>
            </div>
          </nav>

          {/* Right Section */}
          <div className="flex items-center gap-2 sm:gap-3">
            {/* Notification Bell */}
            <div className="relative">
              <button
                onClick={() => setNotificationOpen(!notificationOpen)}
                className="relative p-2 text-[var(--color-muted)] hover:text-[var(--color-ink)] hover:bg-purple-500/15 rounded-lg transition-all duration-200"
              >
                <Bell className="w-5 h-5" />
                <span className="absolute top-1.5 right-1.5 h-2 w-2 rounded-full bg-[var(--color-error)] ring-2 ring-[var(--color-navy)]" />
              </button>

              {/* Notification Dropdown */}
              {notificationOpen && (
                <div className="absolute right-0 mt-2 w-80 bg-[var(--color-navy)] rounded-xl shadow-2xl border border-[var(--color-navy-light)] z-50 animate-in slide-in-from-top-2 duration-200">
                  <div className="p-3 border-b border-[var(--color-navy-light)]">
                    <h3 className="text-sm font-semibold text-[var(--color-ink)]">Notifications</h3>
                  </div>
                  <div className="max-h-96 overflow-y-auto">
                    {notifications.map((notif) => (
                      <div
                        key={notif.id}
                        className={`p-3 hover:bg-purple-500/15 transition-colors cursor-pointer ${
                          !notif.read ? "bg-purple-500/15/50" : ""
                        }`}
                      >
                        <p className="text-sm font-medium text-[var(--color-ink)]">{notif.title}</p>
                        <p className="text-xs text-[var(--color-muted)] mt-1">{notif.time}</p>
                      </div>
                    ))}
                  </div>
                  <div className="p-3 border-t border-[var(--color-navy-light)]">
                    <button className="text-xs text-[var(--color-primary)] hover:text-[#00f2fe] w-full text-center font-medium">
                      View all notifications
                    </button>
                  </div>
                </div>
              )}
            </div>

            {/* Profile Dropdown */}
            <div className="relative">
              <button
                onClick={() => setProfileOpen(!profileOpen)}
                className="flex items-center gap-2 p-1.5 pr-3 bg-[var(--color-abyss)] hover:bg-purple-500/15 rounded-xl border border-[var(--color-navy-light)] transition-all duration-200"
              >
                <div className="w-8 h-8 rounded-full bg-[var(--color-primary)] flex items-center justify-center shadow-sm text-[var(--color-ink)]">
                  <User className="w-4 h-4" />
                </div>
                <div className="hidden sm:block text-left">
                  <p className="text-sm font-medium text-[var(--color-ink)]">{admin?.fullname || "Admin"}</p>
                  <p className="text-xs text-[var(--color-muted)]">Administrator</p>
                </div>
                <ChevronDown className="w-4 h-4 text-[var(--color-muted)] hidden sm:block" />
              </button>

              {/* Dropdown Menu */}
              {profileOpen && (
                <div className="absolute right-0 mt-2 w-56 bg-[var(--color-navy)] border border-[var(--color-navy-light)] rounded-xl shadow-2xl py-1 z-50 animate-in slide-in-from-top-2 duration-200">
                  <div className="px-4 py-3 flex items-center gap-3 border-b border-[var(--color-navy-light)]">
                    <div className="w-10 h-10 rounded-full bg-[var(--color-primary)] flex items-center justify-center shadow-sm text-[var(--color-ink)]">
                      <span className="font-bold">
                        {admin?.fullname?.charAt(0) || "A"}
                      </span>
                    </div>
                    <div>
                      <p className="text-sm font-semibold text-[var(--color-ink)]">{admin?.fullname || "Admin User"}</p>
                      <p className="text-xs text-[var(--color-muted)]">{admin?.email || "admin@example.com"}</p>
                    </div>
                  </div>

                  <button
                    type="button"
                    onClick={() => {
                      setProfileOpen(false);
                      navigate(admin?.id ? `/admin/check/profile/${admin.id}` : "/admin/dashboard");
                    }}
                    className="flex w-full items-center gap-3 px-4 py-2.5 text-sm text-[var(--color-ink)] hover:bg-purple-500/15 transition-colors cursor-pointer"
                  >
                    <User className="w-4 h-4 text-[var(--color-muted)]" />
                    My Profile
                  </button>

                  <button
                    type="button"
                    onClick={() => {
                      setProfileOpen(false);
                      navigate("/admin/settings");
                    }}
                    className="flex w-full items-center gap-3 px-4 py-2.5 text-sm text-[var(--color-ink)] hover:bg-purple-500/15 transition-colors cursor-pointer"
                  >
                    <Settings className="w-4 h-4 text-[var(--color-muted)]" />
                    Settings
                  </button>

                  <div className="border-t border-[var(--color-navy-light)] my-1"></div>

                  <button
                    onClick={handleLogout}
                    className="flex w-full items-center gap-3 px-4 py-2.5 text-sm text-[var(--color-error-text)] font-medium hover:bg-[var(--color-error-bg)] transition-colors"
                  >
                    <LogOut className="w-4 h-4" />
                    Logout
                  </button>
                </div>
              )}
            </div>
          </div>
        </header>

        {/* Main Content */}
        <main className="flex-1 overflow-y-auto custom-scroll">
          <Outlet />
        </main>
      </div>
    </div>
  );
};

export default Layout;
