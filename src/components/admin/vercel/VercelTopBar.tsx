"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { signOut } from "next-auth/react";
import {
  Menu,
  Search,
  Plus,
  LogOut,
  ShieldCheck,
  ChevronRight,
  MoonStar,
  Sun,
} from "lucide-react";
import { initTheme, setTheme, type Theme } from "@/lib/theme";

interface TopBarProps {
  onOpenCommandK: () => void;
  onOpenNewDrawer: () => void;
  onToggleMobileMenu: () => void;
}

const pageTitles: Record<string, string> = {
  "/admin/dashboard": "Genel Bakış",
  "/admin/rezervasyonlar": "Canlı Rezervasyon Yönetimi",
  "/admin/filo": "VIP Araç Filosu",
  "/admin/personel": "Personel & Başvuru Yönetimi",
  "/admin/fiyatlandirma": "Bölgesel Fiyat Tarifeleri",
  "/admin/cms/content": "CMS İçerik Yönetimi",
  "/admin/cms/media": "Medya Kütüphanesi",
  "/admin/cms/settings": "Sistem Ayarları",
};

export const VercelTopBar: React.FC<TopBarProps> = ({
  onOpenCommandK,
  onOpenNewDrawer,
  onToggleMobileMenu,
}) => {
  const pathname = usePathname();
  const [theme, setThemeState] = useState<Theme>("dark");

  useEffect(() => {
    setThemeState(initTheme());
  }, []);

  const toggleTheme = () => {
    const nextTheme: Theme = theme === "dark" ? "light" : "dark";
    setTheme(nextTheme);
    setThemeState(nextTheme);
  };

  const title =
    Object.entries(pageTitles).find(([route]) => pathname?.startsWith(route))?.[1] ||
    "Yönetim Paneli";

  return (
    <header className="sticky top-0 z-30 flex h-16 w-full items-center justify-between border-b border-[color:var(--line)] bg-[color:var(--panel)]/95 px-4 shadow-[0_10px_40px_rgba(0,0,0,0.16)] backdrop-blur-md lg:px-8">
      {/* LEFT: Mobile Menu Button & Breadcrumb Navigation */}
      <div className="flex items-center gap-3">
        <button
          type="button"
          onClick={onToggleMobileMenu}
          className="lg:hidden p-2 rounded-xl bg-slate-900 border border-slate-800 text-amber-400 hover:bg-slate-800 transition-colors"
          aria-label="Menüyü Aç"
        >
          <Menu className="h-5 w-5" />
        </button>

        <div className="flex items-center gap-2">
          <Link
            href="/admin/dashboard"
            className="hidden items-center gap-1.5 text-xs font-bold text-[color:var(--text-muted)] transition-colors hover:text-amber-400 sm:inline-flex"
          >
            <ShieldCheck className="h-4 w-4 text-amber-400" /> Admin
          </Link>
          <ChevronRight className="h-3.5 w-3.5 text-slate-600 hidden sm:inline" />
          <h1 className="flex items-center gap-2 text-sm font-black tracking-tight text-[color:var(--text)] sm:text-base">
            {title}
          </h1>
        </div>
      </div>

      {/* RIGHT: Global Search & Quick Actions */}
      <div className="flex items-center gap-2.5">
        <button
          type="button"
          onClick={toggleTheme}
          className="inline-flex items-center gap-2 rounded-xl border border-[color:var(--line)] bg-[color:var(--surface-soft)] px-3 py-1.5 text-xs font-bold text-[color:var(--text-muted)] transition-all hover:border-amber-500/40 hover:text-amber-400"
        >
          {theme === "dark" ? <MoonStar className="h-4 w-4" /> : <Sun className="h-4 w-4" />}
          <span>{theme === "dark" ? "Gece" : "Gündüz"}</span>
        </button>

        <button
          type="button"
          onClick={onOpenCommandK}
          className="hidden items-center gap-2 rounded-xl border border-[color:var(--line)] bg-[color:var(--surface-soft)] px-3.5 py-1.5 text-xs font-bold text-[color:var(--text-muted)] font-mono shadow-sm transition-all hover:border-amber-500/40 hover:bg-[color:var(--surface)] hover:text-[color:var(--text)] sm:flex"
        >
          <Search className="h-3.5 w-3.5 text-amber-400" />
          <span>Arama</span>
          <kbd className="rounded bg-slate-800 px-1.5 py-0.5 text-[9px] font-black text-slate-400 border border-slate-700">
            ⌘K
          </kbd>
        </button>

        <button
          type="button"
          onClick={onOpenNewDrawer}
          className="inline-flex items-center gap-1.5 rounded-xl bg-gradient-to-r from-amber-500 via-amber-400 to-amber-500 px-3.5 py-1.5 text-xs font-black text-slate-950 shadow-md shadow-amber-500/10 hover:brightness-110 active:scale-95 transition-all cursor-pointer"
        >
          <Plus className="h-4 w-4 stroke-[3]" />
          <span className="hidden md:inline">Yeni İçerik</span>
        </button>

        <div className="hidden h-4 w-px bg-[color:var(--line)] sm:block" />

        <button
          type="button"
          onClick={async () => {
            await signOut({ callbackUrl: "/admin/giris" });
          }}
          className="inline-flex items-center gap-1.5 rounded-xl border border-rose-500/30 bg-rose-500/10 px-3 py-1.5 text-xs font-bold text-rose-400 hover:bg-rose-500/20 hover:border-rose-500/50 active:scale-95 transition-all shadow-sm cursor-pointer"
          title="Oturumu Kapat"
        >
          <LogOut className="h-4 w-4 stroke-[2.2]" />
          <span className="hidden md:inline">Çıkış Yap</span>
        </button>
      </div>
    </header>
  );
};
