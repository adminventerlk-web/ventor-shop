'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useAuth } from '@/lib/auth/AuthContext';
import {
  LayoutDashboard,
  ShoppingBag,
  Package,
  Layers,
  Users,
  Store,
  Ticket,
  Settings,
  ArrowLeft,
  ShieldCheck,
  LogOut,
  Clock,
  Menu,
  X,
  Sparkles,
  HeartHandshake,
  Megaphone,
} from 'lucide-react';
import BrandLogo from '@/components/common/BrandLogo';

export default function AdminSidebar() {
  const pathname = usePathname();
  const { user, logoutUser } = useAuth();
  const [mobileDrawerOpen, setMobileDrawerOpen] = useState(false);

  const linkGroups = [
    {
      group: 'Core Operations',
      links: [
        { label: 'Overview', href: '/admin', icon: <LayoutDashboard className="w-4 h-4" /> },
        { label: 'Shop Approvals', href: '/admin/shops', icon: <Store className="w-4 h-4 text-[#FFB800]" />, highlight: true },
        { label: 'Vouchers & Offers', href: '/admin/vouchers', icon: <Ticket className="w-4 h-4 text-purple-400" />, highlight: true },
        { label: 'Orders', href: '/admin/orders', icon: <ShoppingBag className="w-4 h-4 text-emerald-400" /> },
        { label: 'Products & Stock', href: '/admin/products', icon: <Package className="w-4 h-4 text-blue-400" /> },
      ],
    },
    {
      group: 'Community & Members',
      links: [
        { label: 'V2CC-PMS Members', href: '/admin/communities', icon: <Users className="w-4 h-4 text-sky-400" /> },
        { label: 'Customers & B2B', href: '/admin/customers', icon: <Users className="w-4 h-4 text-gray-300" /> },
      ],
    },
    {
      group: 'Storefront & Promos',
      links: [
        { label: 'Storefront Ads', href: '/admin/ads', icon: <Megaphone className="w-4 h-4 text-[#FFB800]" /> },
        { label: 'Categories', href: '/admin/categories', icon: <Layers className="w-4 h-4" /> },
        { label: 'Featured Products', href: '/admin/featured', icon: <Sparkles className="w-4 h-4 text-[#FFB800]" /> },
        { label: 'Revenue Donations', href: '/admin/donations', icon: <HeartHandshake className="w-4 h-4 text-rose-400" /> },
      ],
    },
    {
      group: 'System Control',
      links: [
        { label: 'Global Settings', href: '/admin/settings', icon: <Settings className="w-4 h-4" /> },
        { label: 'Audit Logs', href: '/admin/audit', icon: <Clock className="w-4 h-4" /> },
      ],
    },
  ];

  return (
    <>
      {/* ── MOBILE HEADER BAR (< lg) ── */}
      <header className="lg:hidden w-full bg-[#021838] text-white p-4 flex items-center justify-between border-b border-[#0052CC]/30 sticky top-0 z-40 shadow-md">
        <div className="flex items-center gap-3">
          <button
            onClick={() => setMobileDrawerOpen(true)}
            className="p-2 bg-[#0052CC] hover:bg-[#003893] rounded-xl text-white transition-colors"
            aria-label="Open admin menu"
          >
            <Menu className="w-5 h-5" />
          </button>
          <div className="flex items-center gap-2">
            <ShieldCheck className="w-5 h-5 text-[#FFB800]" />
            <span className="font-black text-xs tracking-wider uppercase font-mono text-white">VENTERPRISE ADMIN</span>
          </div>
        </div>

        <Link
          href="/"
          className="flex items-center gap-1.5 text-[10px] font-extrabold uppercase tracking-wider bg-[#0052CC] hover:bg-[#FFB800] hover:text-[#021838] py-1.5 px-3 rounded-lg transition-colors text-white shadow-xs"
        >
          <ArrowLeft className="w-3.5 h-3.5" />
          <span>Store</span>
        </Link>
      </header>

      {/* ── MOBILE DRAWER OVERLAY & PANEL (< lg) ── */}
      {mobileDrawerOpen && (
        <>
          <div
            className="fixed inset-0 z-50 bg-black/70 backdrop-blur-xs transition-opacity lg:hidden"
            onClick={() => setMobileDrawerOpen(false)}
          />
          <div className="fixed top-0 left-0 bottom-0 z-50 w-72 bg-[#021838] text-white flex flex-col justify-between shadow-2xl border-r border-[#0052CC]/30 lg:hidden">
            <div>
              {/* Drawer Top Header */}
              <div className="p-4 border-b border-[#0052CC]/30 bg-[#010e24] flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <ShieldCheck className="w-5 h-5 text-[#FFB800]" />
                  <div>
                    <h2 className="font-black text-xs tracking-widest uppercase text-white">VENTERPRISE</h2>
                    <span className="text-[9px] text-[#FFB800] font-extrabold uppercase">CONTROL PANEL</span>
                  </div>
                </div>
                <button
                  onClick={() => setMobileDrawerOpen(false)}
                  className="p-1.5 hover:bg-white/10 rounded-full text-gray-400 hover:text-white"
                  aria-label="Close menu"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>

              {/* User Profile Card */}
              {user && (
                <div className="p-4 border-b border-[#0052CC]/30 bg-[#0052CC]/10 flex items-center gap-3">
                  <div className="w-9 h-9 rounded-full bg-[#FFB800] text-[#021838] flex items-center justify-center font-black text-sm shadow-sm">
                    {user.firstName[0]}
                  </div>
                  <div className="min-w-0">
                    <p className="font-bold text-xs truncate leading-normal text-white">{user.firstName} {user.lastName}</p>
                    <span className="bg-[#FFB800]/20 text-[#FFB800] text-[8px] font-extrabold px-1.5 py-0.5 rounded-sm uppercase tracking-wider inline-block mt-0.5">
                      {user.role}
                    </span>
                  </div>
                </div>
              )}

              {/* Navigation Links */}
              <nav className="p-3 space-y-3 overflow-y-auto max-h-[calc(100vh-230px)]">
                {linkGroups.map((group, gIdx) => (
                  <div key={gIdx} className="space-y-1">
                    <p className="px-3 text-[9px] font-black uppercase tracking-wider text-blue-300/60">
                      {group.group}
                    </p>
                    {group.links.map((link, idx) => {
                      const isActive = pathname === link.href;
                      return (
                        <Link
                          key={idx}
                          href={link.href}
                          onClick={() => setMobileDrawerOpen(false)}
                          className={`flex items-center justify-between gap-3 py-2 px-3 rounded-xl text-xs font-bold transition-all uppercase tracking-wider ${
                            isActive
                              ? 'bg-[#0052CC] text-white shadow-md border border-blue-400/30'
                              : 'text-gray-300 hover:text-white hover:bg-white/5'
                          }`}
                        >
                          <div className="flex items-center gap-2.5">
                            <span className={isActive ? 'text-[#FFB800]' : 'text-gray-400'}>{link.icon}</span>
                            <span>{link.label}</span>
                          </div>
                          {link.highlight && (
                            <span className="w-1.5 h-1.5 rounded-full bg-[#FFB800] animate-pulse" />
                          )}
                        </Link>
                      );
                    })}
                  </div>
                ))}
              </nav>
            </div>

            {/* Footer actions */}
            <div className="p-4 border-t border-[#0052CC]/30 space-y-2 bg-[#010e24]">
              <Link
                href="/"
                onClick={() => setMobileDrawerOpen(false)}
                className="flex items-center justify-center gap-2 py-2.5 px-4 rounded-xl text-xs font-bold uppercase tracking-wider text-gray-200 hover:text-white bg-[#0052CC] transition-colors"
              >
                <ArrowLeft className="w-4 h-4" />
                <span>Exit to Store</span>
              </Link>
              <button
                onClick={() => { setMobileDrawerOpen(false); logoutUser(); }}
                className="w-full flex items-center justify-center gap-2 py-2.5 px-4 rounded-xl text-xs font-bold uppercase tracking-wider text-red-400 hover:bg-red-500/20 transition-colors border border-red-500/30 cursor-pointer"
              >
                <LogOut className="w-4 h-4" />
                <span>Log Out</span>
              </button>
            </div>
          </div>
        </>
      )}

      {/* ── DESKTOP SIDEBAR (lg+) ── */}
      <aside className="hidden lg:flex w-64 shrink-0 bg-[#021838] text-white flex-col justify-between border-r border-[#0052CC]/30 fixed top-0 left-0 bottom-0 h-screen shadow-2xl overflow-hidden z-30">
        <div className="flex flex-col min-h-0 flex-1">
          {/* Brand Header */}
          <div className="p-4 border-b border-[#0052CC]/30 bg-[#010e24] flex items-center gap-3 shrink-0">
            <img
              src="/images/logo-emblem.webp"
              alt="VENTERPRISE"
              className="w-9 h-9 rounded-full object-contain shrink-0 shadow-sm"
            />
            <div>
              <h1 className="font-black text-xs tracking-widest uppercase text-white font-sans">VENTERPRISE</h1>
              <span className="text-[9px] text-[#FFB800] font-black uppercase tracking-widest flex items-center gap-1">
                <Sparkles className="w-2.5 h-2.5" /> Admin Panel
              </span>
            </div>
          </div>

          {/* User Card */}
          {user && (
            <div className="p-3 border-b border-[#0052CC]/30 bg-[#0052CC]/10 flex items-center gap-2.5 shrink-0">
              <div className="w-8 h-8 rounded-full bg-[#FFB800] text-[#021838] flex items-center justify-center font-black text-xs shadow-sm shrink-0">
                {user.firstName[0]}
              </div>
              <div className="min-w-0">
                <p className="font-bold text-xs truncate leading-normal text-white">{user.firstName} {user.lastName}</p>
                <span className="bg-[#FFB800]/20 text-[#FFB800] text-[8px] font-extrabold px-1.5 py-0.5 rounded-sm uppercase tracking-wider inline-block border border-[#FFB800]/30">
                  {user.role}
                </span>
              </div>
            </div>
          )}

          {/* Menu Navigation (Independently scrollable) */}
          <nav className="p-3 space-y-2.5 flex-1 overflow-y-auto min-h-0 scrollbar-thin scrollbar-thumb-white/10">
            {linkGroups.map((group, gIdx) => (
              <div key={gIdx} className="space-y-0.5">
                <p className="px-3 text-[9px] font-black uppercase tracking-wider text-blue-300/60 mb-1">
                  {group.group}
                </p>
                {group.links.map((link, idx) => {
                  const isActive = pathname === link.href;
                  return (
                    <Link
                      key={idx}
                      href={link.href}
                      className={`flex items-center justify-between gap-2.5 py-2 px-3 rounded-xl text-xs font-bold transition-all uppercase tracking-wider ${
                        isActive
                          ? 'bg-[#0052CC] text-white shadow-md border border-blue-400/30'
                          : 'text-gray-300 hover:text-white hover:bg-white/5'
                      }`}
                    >
                      <div className="flex items-center gap-2.5">
                        <span className={isActive ? 'text-[#FFB800]' : 'text-gray-400'}>{link.icon}</span>
                        <span>{link.label}</span>
                      </div>
                      {link.highlight && (
                        <span className="w-1.5 h-1.5 rounded-full bg-[#FFB800] animate-pulse" />
                      )}
                    </Link>
                  );
                })}
              </div>
            ))}
          </nav>
        </div>

        {/* Footer controls (Cleanly docked right at bottom with no extra gap) */}
        <div className="p-3 border-t border-[#0052CC]/30 space-y-1.5 bg-[#010e24] shrink-0">
          <Link
            href="/"
            className="flex items-center justify-center gap-2 py-2 px-3 rounded-xl text-xs font-bold uppercase tracking-wider text-white bg-[#0052CC] hover:bg-[#003893] transition-colors shadow-sm text-center"
          >
            <ArrowLeft className="w-4 h-4 text-[#FFB800]" />
            <span>Exit to Store</span>
          </Link>
          <button
            onClick={logoutUser}
            className="w-full flex items-center justify-center gap-2 py-1.5 px-3 rounded-xl text-xs font-bold uppercase tracking-wider text-red-400 hover:bg-red-500/10 transition-colors cursor-pointer text-center"
          >
            <LogOut className="w-3.5 h-3.5" />
            <span>Log Out</span>
          </button>
        </div>
      </aside>
    </>
  );
}
