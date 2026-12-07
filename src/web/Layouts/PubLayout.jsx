import { Outlet } from "react-router-dom";
import Navbar from "./Navbar";
import Footer from "./Footer";
import { useTheme } from "../components/common/ThemeContext";
import "../../index.css";

export default function PubLayout() {
  const { theme } = useTheme();
  return (
    <div className="public-site relative" data-theme={theme}>
      <Navbar />
      <main>
        <Outlet />
      </main>
      <Footer />
    </div>
  );
}
