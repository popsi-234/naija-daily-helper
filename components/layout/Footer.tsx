"use client";

import Link from "next/link";
import { Shield } from "lucide-react";

export default function Footer() {
  return (
    <footer className="w-full py-xl bg-surface-container-lowest border-t border-white/5">
      <div className="container-custom max-w-[1280px] mx-auto">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-gutter">
          {/* Brand */}
          <div className="space-y-md">
            <div className="flex items-center gap-sm">
              <div className="h-8 w-8 rounded-lg bg-primary-container flex items-center justify-center">
                <Shield className="h-4 w-4 text-white" />
              </div>
              <span className="font-inter text-headline-sm font-bold text-on-surface">
                Naija Daily Helper
              </span>
            </div>
            <p className="font-mono text-label-sm text-on-surface-variant leading-relaxed max-w-xs">
              Precision in every utility. Empowering Nigerians with real-time digital tools.
            </p>
          </div>

          {/* Resources */}
          <div className="grid grid-cols-2 gap-md">
            <div className="space-y-sm">
              <h5 className="font-mono text-label-md text-primary uppercase tracking-wider">Resources</h5>
              <ul className="space-y-xs">
                <li>
                  <Link href="/tools" className="font-mono text-label-sm text-on-surface-variant hover:text-primary hover:underline transition-all">
                    Tools Marketplace
                  </Link>
                </li>
                <li>
                  <Link href="#" className="font-mono text-label-sm text-on-surface-variant hover:text-primary hover:underline transition-all">
                    API Documentation
                  </Link>
                </li>
                <li>
                  <Link href="#" className="font-mono text-label-sm text-on-surface-variant hover:text-primary hover:underline transition-all">
                    Help Center
                  </Link>
                </li>
              </ul>
            </div>
            <div className="space-y-sm">
              <h5 className="font-mono text-label-md text-primary uppercase tracking-wider">Legal</h5>
              <ul className="space-y-xs">
                <li>
                  <Link href="#" className="font-mono text-label-sm text-on-surface-variant hover:text-primary hover:underline transition-all">
                    Privacy Policy
                  </Link>
                </li>
                <li>
                  <Link href="#" className="font-mono text-label-sm text-on-surface-variant hover:text-primary hover:underline transition-all">
                    Terms of Service
                  </Link>
                </li>
                <li>
                  <Link href="#" className="font-mono text-label-sm text-on-surface-variant hover:text-primary hover:underline transition-all">
                    Cookie Settings
                  </Link>
                </li>
              </ul>
            </div>
          </div>

          {/* Status */}
          <div className="md:text-right flex flex-col justify-between">
            <div className="flex items-center gap-xs justify-start md:justify-end">
              <div className="w-2 h-2 rounded-full bg-primary animate-pulse" />
              <span className="font-mono text-label-sm text-on-surface-variant">
                All Systems Operational
              </span>
            </div>
            <p className="font-mono text-label-sm text-on-surface-variant/50 mt-md md:mt-0">
              &copy; 2024 Naija Daily Helper. All rights reserved.
            </p>
          </div>
        </div>
      </div>
    </footer>
  );
}
