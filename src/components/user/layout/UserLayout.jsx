import { useState, useEffect, Fragment, useRef } from "react";
import { useDispatch, useSelector } from "react-redux";
import { Outlet, useNavigate, Link } from "react-router-dom";
import { Menu, Transition } from "@headlessui/react";
// import "../../../user.css";
import {
  ChevronDown,
  LogOut,
  User,
  Menu as MenuIcon,
  X,
  Wallet,
} from "lucide-react";
import axios from "axios";
import { signoutuser } from "../../../redux/authSlice";
import { defaulterNotification, getMyProfile } from "../../../redux/userSlice";
import { userMenus } from "../../../constant";
import BoosterTimer from "../../common/BoosterTimer";
import { ROOT_API } from "../../../baseurl";
import Sidebar from "./Sidebar";


export default function UserLayout() {

  const [isSidebarOpen, setIsSidebarOpen] = useState(false);
  const [isHovered, setIsHovered] = useState(false);
  const [activeTab, setActiveTab] = useState("dashboard");
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const isExpanded = isSidebarOpen || isHovered;

  const [walletOpen, setWalletOpen] = useState(false);
  const [activeDropdown, setActiveDropdown] = useState(null);
  const [tokenPrice, setTokenPrice] = useState(null);
  const [tokenSymbol, setTokenSymbol] = useState("");
  const [scrolled, setScrolled] = useState(false);

  const walletRef = useRef(null);
  const navRef = useRef(null);
  const dispatch = useDispatch();
  const navigate = useNavigate();

  const { auth } = useSelector((state) => state.auth);
  const { myprofile: singleuser } = useSelector((state) => state.users);

  useEffect(() => {
    if (auth?.id) {
      dispatch(getMyProfile());
      dispatch(defaulterNotification(auth.id));
    }
  }, [auth?.id, dispatch]);

  useEffect(() => {
    const fetchTokens = async () => {
      try {
        const res = await axios.get(`${ROOT_API}/api/v1/tokens`);
        const tokens = res.data.data || [];
        const active = tokens.find((t) => t.is_active === 1);
        if (active) {
          setTokenPrice(parseFloat(active.current_price));
          setTokenSymbol(active.symbol);
        }
      } catch (e) {
        console.error(e);
      }
    };
    fetchTokens();
  }, []);

  useEffect(() => {
    const fn = () => setScrolled(window.scrollY > 8);
    window.addEventListener("scroll", fn);
    return () => window.removeEventListener("scroll", fn);
  }, []);

  useEffect(() => {
    const fn = (e) => {
      if (walletRef.current && !walletRef.current.contains(e.target))
        setWalletOpen(false);
    };
    document.addEventListener("mousedown", fn);
    document.addEventListener("touchstart", fn);
    return () => {
      document.removeEventListener("mousedown", fn);
      document.removeEventListener("touchstart", fn);
    };
  }, []);

  useEffect(() => {
    const fn = (e) => {
      if (navRef.current && !navRef.current.contains(e.target)) {
        setActiveDropdown(null);
      }
    };
    document.addEventListener("click", fn);
    return () => document.removeEventListener("click", fn);
  }, []);

  const handleLogout = () => {
    dispatch(signoutuser());
    navigate("/");
  };

  const greeting = () => {
    const h = new Date().getHours();
    return h < 12 ? "Good Morning" : h < 17 ? "Good Afternoon" : "Good Evening";
  };

  const fmt = (v) =>
    Number(v || 0).toLocaleString("en-US", {
      minimumFractionDigits: 3,
      maximumFractionDigits: 3,
    });

  return (
    <div
      className="user-portal flex flex-col min-h-screen text-zinc-100 bg-[#06020e]"
    >
      {/* ══════════════════════════════════
          SIDEBAR
      ══════════════════════════════════ */}
      <Sidebar
        isSidebarOpen={isSidebarOpen}
        setIsSidebarOpen={setIsSidebarOpen}
        isHovered={isHovered}
        setIsHovered={setIsHovered}
        isMobileMenuOpen={mobileMenuOpen}
        setIsMobileMenuOpen={setMobileMenuOpen}
        activeTab={activeTab}
        setActiveTab={setActiveTab}
        singleuser={singleuser}
        auth={auth}
        handleLogout={handleLogout}
      />

      {/* Mobile Top Header */}
      <header className="md:hidden flex items-center justify-between bg-abyss border-b border-border-subtle px-4 py-3 sticky top-0 z-30 shadow-md">
        <div className="flex items-center space-x-3">
          <button
            onClick={() => setMobileMenuOpen(true)}
            className="w-9 h-9 rounded-xl bg-navy hover:bg-[var(--color-primary-light)] flex items-center justify-center text-muted border border-border-subtle transition-colors focus:outline-none"
            aria-label="Open Sidebar Menu"
          >
            <MenuIcon className="w-5 h-5 text-primary" />
          </button>
          <div className="flex items-center space-x-2">
            <img src="/logo.png" className="w-7 h-7 object-contain" alt="NextGen Logo" />
            <span className="font-bold text-white tracking-tight text-sm">NextGen Portal</span>
          </div>
        </div>
      </header>

      {/* MAIN CONTENT AREA */}
      <div
        className={`flex-1 flex flex-col ${isExpanded ? "md:pl-72" : "md:pl-20"}`}
        style={{ transition: "padding-left 350ms cubic-bezier(0.4, 0, 0.2, 1)" }}
      >
        <main className="min-h-screen bg-[#06020e] text-zinc-100">
          <Outlet />
        </main>
      </div>
    </div>
  );
}

// ── Wallet Card Component ─────────────────────────────────────────
// function WalletCard({ label, value, gold }) {
//   const color = gold ? "var(--user-champagne-gold)" : "var(--user-cobalt)";
//   const borderColor = gold ? "rgba(196, 166, 132, 0.25)" : "rgba(42, 109, 217, 0.25)";
//   const bgColor = gold ? "rgba(196, 166, 132, 0.04)" : "rgba(42, 109, 217, 0.04)";
//   const glowColor = gold ? "rgba(196, 166, 132, 0.15)" : "rgba(42, 109, 217, 0.15)";

//   return (

//     <div
//       className="relative px-4 py-2.5 rounded-xl text-center min-w-[120px] transition-all duration-200 cursor-default"
//       style={{ border: `1px solid ${borderColor}`, background: bgColor }}
//       onMouseEnter={(e) => { e.currentTarget.style.boxShadow = `0 0 16px 2px ${glowColor}`; e.currentTarget.style.borderColor = color; }}
//       onMouseLeave={(e) => { e.currentTarget.style.boxShadow = "none"; e.currentTarget.style.borderColor = borderColor; }}
//     >
//       <div className="absolute top-0 left-1/2 -translate-x-1/2 h-[2px] w-8 rounded-full" style={{ background: color, opacity: 0.6 }} />
//       <div className="flex items-center justify-center gap-1 mb-1">
//         <div className="w-1.5 h-1.5 rounded-full" style={{ background: color, opacity: 0.7 }} />
//         <p className="text-[11px] font-medium uppercase tracking-wider" style={{ color: "var(--user-brushed-silver)" }}>{label}</p>
//       </div>
//       <p className="text-sm font-extrabold leading-none tracking-wide" style={{ color, textShadow: `0 0 8px ${glowColor}` }}>
//         {value}  <span style={{ fontSize: "12px" }}>mw</span>
//       </p>
//     </div>
//   );
// }

// function WalletCard({ label, value, gold }) {
//   const color = gold ? "var(--user-champagne-gold)" : "var(--user-cobalt)";
//   const glowColor = gold ? "rgba(245,197,24,0.15)" : "rgba(42,191,191,0.15)";
//   const spinGradient = gold
//     ? "conic-gradient(from 0deg, transparent 70%, #F5C518 100%)"
//     : "conic-gradient(from 0deg, transparent 70%, #2ABFBF 100%)";

//   return (
//     <div
//       className="relative p-[1px] rounded-lg text-center min-w-[100px] transition-all duration-200 cursor-default overflow-hidden group"
//       onMouseEnter={(e) => { e.currentTarget.style.boxShadow = `0 0 16px 2px ${glowColor}`; }}
//       onMouseLeave={(e) => { e.currentTarget.style.boxShadow = "none"; }}
//     >
//       {/* Animated Spinning Border Layer */}
//       <div
//         className="absolute inset-[-100%] animate-[spin_3s_linear_infinite]"
//         style={{ backgroundImage: spinGradient }}
//       />

//       {/* Inner Content Background */}
//       <div
//         className="relative z-10 w-full h-full rounded-[7px] px-2 py-1.5 flex flex-col items-center justify-center"
//         style={{ background: "rgba(10, 20, 32, 0.9)", backdropFilter: "blur(10px)" }}
//       >
//         <div className="absolute top-0 left-1/2 -translate-x-1/2 h-[2px] w-6 rounded-full" style={{ background: color, opacity: 0.6 }} />
//         <div className="flex items-center justify-center gap-1 mb-0.5">
//           <div className="w-1.5 h-1.5 rounded-full" style={{ background: color, opacity: 0.7 }} />
//           <p className="text-[9px] font-medium uppercase tracking-wider" style={{ color: "#4a7a8a" }}>{label}</p>
//         </div>
//         <p className="text-xs font-extrabold leading-none tracking-wide" style={{ color, textShadow: `0 0 8px ${glowColor}` }}>
//           {value}
//         </p>
//       </div>
//     </div>
//   );
// }

