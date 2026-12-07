import { useEffect } from "react";
import { useDispatch } from "react-redux";
import { useNavigate } from "react-router-dom";
import { signoutuser } from "@/redux/authSlice";
import { Menu, MenuButton, MenuItems, MenuItem } from "@headlessui/react";
import { User, Settings, LogOut } from "lucide-react";

const UserDropdown = ({ user }) => {
  const dispatch = useDispatch();
  const navigate = useNavigate();

  /* =======================
     LOGOUT BUTTON
  ======================= */
  const handleLogout = async () => {
    localStorage.clear();        // ✅ clear localStorage
    await dispatch(signoutuser());
    navigate("/login");
  };

  /* =======================
     WINDOW / TAB CLOSE
  ======================= */
  useEffect(() => {
    const handleWindowClose = () => {
      localStorage.clear();      // ✅ clear localStorage on close
    };

    window.addEventListener("beforeunload", handleWindowClose);

    return () => {
      window.removeEventListener("beforeunload", handleWindowClose);
    };
  }, []);

  return (
    <Menu as="div" className="relative inline-block text-left">
      <MenuButton className="flex items-center space-x-2 rounded-full bg-user-bg-deep-2 border border-user-cobalt/20 px-3 py-2 text-user-brushed-silver hover:text-white hover:bg-user-bg-deep-1 transition">
        <User className="h-5 w-5 text-user-cobalt" />
        <span className="text-sm font-medium">{user?.username || "User"}</span>
      </MenuButton>

      <MenuItems className="absolute right-0 mt-2 w-48 origin-top-right rounded-lg bg-user-bg-deep-2 border border-user-cobalt/30 shadow-[0_4px_20px_rgba(0,0,0,0.5)] focus:outline-none">
        <div className="py-1">
          <MenuItem>
            {({ active }) => (
              <button
                onClick={() => navigate("/account")}
                className={`${
                  active ? "bg-user-cobalt/10 text-white" : "text-user-brushed-silver"
                } flex w-full items-center px-4 py-2 text-sm transition-colors`}
              >
                <Settings className="mr-2 h-4 w-4 text-user-cobalt" /> Account Settings
              </button>
            )}
          </MenuItem>

          <MenuItem>
            {({ active }) => (
              <button
                onClick={handleLogout}
                className={`${
                  active ? "bg-user-cobalt/10 text-white" : "text-user-brushed-silver"
                } flex w-full items-center px-4 py-2 text-sm transition-colors`}
              >
                <LogOut className="mr-2 h-4 w-4 text-red-400" /> Logout
              </button>
            )}
          </MenuItem>
        </div>
      </MenuItems>
    </Menu>
  );
};

export default UserDropdown;

