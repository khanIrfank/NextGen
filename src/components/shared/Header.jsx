import React, { useEffect, useState } from "react";
import {UserPlus, User, X, Menu} from 'lucide-react'
import { Link } from "react-router-dom";

const navItems = [
  { name: "Home", href: "/" },
  { name: "About", href: "/about" },
  // { name: "Blogs", href: "/blog" },
  { name: "Contact Us", href: "/contact" },
  { name: "Terms", href: "/terms" },
  { name: "Privacy", href: "/privacy" },
];

export default function Header() {
  const [activeTab, setActiveTab] = useState("Home");
  const [scrolled, setScrolled] = useState(false);
  const [isOpen, setIsOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 10);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <header
      className={`fixed top-0 w-full z-50 transition duration-300 ${
        scrolled ? "bg-user-bg-deep-1/80 backdrop-blur-md border-b border-user-cobalt/10 shadow-lg" : "bg-transparent"
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-3 flex items-center justify-between">
        {/* Left: Logo */}
        <div className="text-xl font-bold text-white drop-shadow-md">
          <img src="/logo.jpg" className="w-28"/>
        </div>

        {/* Center: Nav Items */}
        <nav className="hidden md:flex space-x-8">
          {navItems.map((item, index) => (
            <Link to={item.href}
              key={index}
              onClick={() => setActiveTab(item)}
              className={`text-sm font-medium transition-all duration-200 ${
                activeTab === item
                  ? "text-user-champagne-gold border-b-2 border-user-champagne-gold"
                  : "text-white/80 hover:text-white"
              }`}
            >
              {item.name}
            </Link>
          ))}
        </nav>

        {/* Right: Buttons */}
        <div className="hidden md:flex space-x-4 items-center">
          <Link to="/user/login" className="flex items-center space-x-1 px-4 py-2 text-white border border-user-cobalt/30 rounded-xl hover:bg-user-cobalt/10 transition">
            <User className="text-sm text-user-champagne-gold" />
            <span>Sign In</span>
          </Link>
          <Link to="/register" className="flex items-center space-x-1 px-4 py-2 text-white bg-user-cobalt rounded-xl hover:bg-user-cobalt/85 transition shadow-lg shadow-user-cobalt/25">
            <UserPlus className="text-sm" />
            <span>Sign Up</span>
          </Link>
        </div>

        {/* Mobile Menu Button */}
        <div className="md:hidden">
          <button onClick={() => setIsOpen(!isOpen)}>
            {isOpen ? (
              <X className="h-6 w-6 text-white" />
            ) : (
              <Menu className="h-6 w-6 text-white" />
            )}
          </button>
        </div>
      </div>

      {/* Mobile Menu */}
      {isOpen && (
        <div className="md:hidden bg-user-bg-deep-1 backdrop-blur-md px-4 pb-4 space-y-2 border-b border-user-cobalt/10">
          {navItems.map((item) => (
            <Link
              key={item}
              to={item.href}
              onClick={() => {
                setActiveTab(item);
                setIsOpen(false);
              }}
              className={`block w-full text-left py-2 text-sm font-medium ${
                activeTab === item
                  ? "text-user-champagne-gold font-semibold"
                  : "text-gray-300 hover:text-white"
              }`}
            >
              {item.name}
            </Link>
          ))}
          <div className="flex flex-col space-y-2 pt-2">
            <Link to="/user/login" className="flex items-center space-x-2 px-4 py-2 text-white border border-user-cobalt/35 rounded-xl hover:bg-user-cobalt/10 transition">
              <User className="text-sm text-user-champagne-gold" />
              <span>Sign In</span>
            </Link>
            <Link to="/register" className="flex items-center space-x-2 px-4 py-2 text-white bg-user-cobalt rounded-xl hover:bg-user-cobalt/85 transition shadow-lg shadow-user-cobalt/25">
              <UserPlus className="text-sm" />
              <span>Sign Up</span>
            </Link>
          </div>
        </div>
      )}
    </header>
  );
}
