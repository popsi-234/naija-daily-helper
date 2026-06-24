"use client";

import { useEffect } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import { useAuth } from "@/hooks/useAuth";
import {
  User, TrendingUp, Fuel, Zap, Clock, History,
  Settings, ArrowRight, Shield,
} from "lucide-react";
import { logoutUser } from "@/lib/firebase/auth";
import toast from "react-hot-toast";

export default function DashboardPage() {
  const { user, isAuthenticated, loading } = useAuth();
  const router = useRouter();

  useEffect(() => {
    if (!loading && !isAuthenticated) {
      router.push("/auth/login");
    }
  }, [loading, isAuthenticated, router]);

  if (loading) {
    return (
      <div className="min-h-screen bg-background flex items-center justify-center">
        <div className="animate-spin h-8 w-8 border-2 border-primary border-t-transparent rounded-full" />
      </div>
    );
  }

  if (!isAuthenticated) return null;

  const recentTools = [
    { name: "Exchange Rate", icon: TrendingUp, date: "2 hours ago", result: "₦1,580/USD" },
    { name: "Fuel Tracker", icon: Fuel, date: "Yesterday", result: "₦617/L (Lagos)" },
    { name: "Electricity Calc", icon: Zap, date: "3 days ago", result: "₦12,450/mo" },
  ];

  return (
    <div className="min-h-screen bg-background animated-bg">
      {/* Dashboard Nav */}
      <nav className="border-b border-white/10 bg-surface/80 backdrop-blur-md">
        <div className="container-custom max-w-[1280px] mx-auto h-16 flex items-center justify-between">
          <Link href="/" className="flex items-center gap-2">
            <div className="h-8 w-8 rounded-lg bg-primary-container flex items-center justify-center">
              <Shield className="h-4 w-4 text-white" />
            </div>
            <span className="font-inter font-bold text-on-surface">Dashboard</span>
          </Link>
          <div className="flex items-center gap-4">
            <span className="font-inter text-sm text-on-surface-variant hidden sm:inline">{user?.email}</span>
            <button
              onClick={async () => { await logoutUser(); toast.success("Logged out"); router.push("/"); }}
              className="font-inter text-sm text-error hover:bg-error/10 px-3 py-1.5 rounded-lg transition-colors"
            >
              Logout
            </button>
          </div>
        </div>
      </nav>

      <div className="container-custom max-w-[1280px] mx-auto py-8">
        {/* Welcome */}
        <div className="mb-8">
          <h1 className="font-inter text-2xl font-bold text-on-surface mb-1">
            Welcome back, {user?.displayName?.split(" ")[0] || "User"}!
          </h1>
          <p className="font-inter text-on-surface-variant">Here&apos;s your activity overview</p>
        </div>

        {/* Stats Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 mb-8">
          {[
            { label: "Tools Used", value: "12", icon: TrendingUp },
            { label: "Saved Results", value: "8", icon: Clock },
            { label: "Streak", value: "5 days", icon: Zap },
          ].map((stat) => (
            <div key={stat.label} className="glass-card p-6 rounded-xl">
              <div className="flex items-center gap-3 mb-2">
                <stat.icon className="h-5 w-5 text-primary" />
                <span className="font-inter text-sm text-on-surface-variant">{stat.label}</span>
              </div>
              <p className="font-inter text-2xl font-bold text-on-surface">{stat.value}</p>
            </div>
          ))}
        </div>

        {/* Recent Activity */}
        <div className="glass-card p-6 mb-8 rounded-xl">
          <h2 className="font-inter text-lg font-bold text-on-surface mb-4 flex items-center gap-2">
            <History className="h-5 w-5 text-primary" />
            Recent Tool Usage
          </h2>
          <div className="space-y-3">
            {recentTools.map((tool) => (
              <div
                key={tool.name}
                className="flex items-center justify-between p-4 rounded-lg bg-white/5 hover:bg-white/[0.07] transition-colors"
              >
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-lg bg-primary/10 flex items-center justify-center text-primary">
                    <tool.icon className="h-5 w-5" />
                  </div>
                  <div>
                    <p className="font-inter font-medium text-on-surface text-sm">{tool.name}</p>
                    <p className="font-inter text-xs text-on-surface-variant">{tool.date}</p>
                  </div>
                </div>
                <span className="font-mono text-sm text-primary">{tool.result}</span>
              </div>
            ))}
          </div>
        </div>

        {/* Quick Actions */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <Link href="/tools" className="glass-card p-6 hover:border-primary/30 transition-colors group rounded-xl">
            <h3 className="font-inter font-bold text-on-surface mb-1 flex items-center gap-2">
              Explore Tools
              <ArrowRight className="h-4 w-4 group-hover:translate-x-1 transition-transform" />
            </h3>
            <p className="font-inter text-sm text-on-surface-variant">Discover all 12+ available tools</p>
          </Link>
          <div className="glass-card p-6 rounded-xl">
            <h3 className="font-inter font-bold text-on-surface mb-1 flex items-center gap-2">
              <Settings className="h-4 w-4" />
              Account Settings
            </h3>
            <p className="font-inter text-sm text-on-surface-variant">Manage your profile and preferences</p>
          </div>
        </div>
      </div>
    </div>
  );
}
