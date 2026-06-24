"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Menu, X, Shield } from "lucide-react";
import { useAuth } from "@/hooks/useAuth";
import { logoutUser } from "@/lib/firebase/auth";
import toast from "react-hot-toast";

const navLinks = [
  { href: "/", label: "Home" },
  { href: "/tools", label: "Tools" },
  { href: "/about", label: "About" },
  { href: "/contact", label: "Contact" },
];

export default function Navbar() {
  const pathname = usePathname();
  const [mobileOpen, setMobileOpen] = useState(false);
  const { user, isAuthenticated } = useAuth();

  const handleLogout = async () => {
    try {
      await logoutUser();
      toast.success("Logged out successfully");
    } catch {
      toast.error("Logout failed");
    }
  };

  return (
    <header className="fixed top-0 w-full z-50 bg-surface/60 backdrop-blur-md border-b border-white/10 shadow-sm">
      <nav className="flex justify-between items-center h-16 container-custom max-w-[1280px] mx-auto">
        {/* Logo */}
        <Link href="/" className="flex items-center gap-sm">
          <div className="h-8 w-8 rounded-lg bg-primary-container flex items-center justify-center">
            <Shield className="h-4 w-4 text-white" />
          </div>
          <span className="font-inter text-headline-md font-bold text-primary tracking-tight">
            Naija Daily Helper
          </span>
        </Link>

        {/* Desktop Nav */}
        <div className="hidden md:flex items-center gap-lg">
          {navLinks.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className={`font-inter text-body-md transition-colors duration-200 pb-1 ${
                pathname === link.href
                  ? "text-primary border-b-2 border-primary font-semibold"
                  : "text-on-surface-variant hover:text-on-surface"
              }`}
            >
              {link.label}
            </Link>
          ))}
        </div>

        {/* Auth Buttons */}
        <div className="hidden md:flex items-center gap-md">
          {isAuthenticated ? (
            <div className="flex items-center gap-md">
              <Link
                href="/dashboard"
                className="text-on-surface-variant hover:text-primary transition-colors text-sm"
              >
                Dashboard
              </Link>
              <button
                onClick={handleLogout}
                className="bg-primary-container text-on-primary-container px-md py-xs rounded-lg font-mono text-label-md active:scale-95 transition-transform"
              >
                Logout
              </button>
            </div>
          ) : (
            <Link
              href="/auth/login"
              className="bg-primary text-on-primary px-md py-sm rounded-lg font-bold text-sm active:scale-95 transition-transform hover:brightness-110"
            >
              Login
            </Link>
          )}
        </div>

        {/* Mobile Toggle */}
        <button
          className="md:hidden text-primary p-sm"
          onClick={() => setMobileOpen(!mobileOpen)}
        >
          {mobileOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
        </button>
      </nav>

      {/* Mobile Menu */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            className="md:hidden bg-surface-container border-b border-white/10 overflow-hidden"
          >
            <div className="px-margin-mobile py-md space-y-sm">
              {navLinks.map((link) => (
                <Link
                  key={link.href}
                  href={link.href}
                  onClick={() => setMobileOpen(false)}
                  className={`block py-sm font-inter text-body-md ${
                    pathname === link.href ? "text-primary font-semibold" : "text-on-surface-variant"
                  }`}
                >
                  {link.label}
                </Link>
              ))}
              <div className="pt-md border-t border-white/10">
                {isAuthenticated ? (
                  <div className="space-y-sm">
                    <Link href="/dashboard" className="block text-primary">Dashboard</Link>
                    <button onClick={handleLogout} className="text-error text-sm">Logout</button>
                  </div>
                ) : (
                  <Link
                    href="/auth/login"
                    className="block bg-primary text-on-primary px-md py-sm rounded-lg font-bold text-center"
                  >
                    Login
                  </Link>
                )}
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
