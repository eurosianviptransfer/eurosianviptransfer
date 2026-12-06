"use client";

import React, { useState, useEffect } from "react";
import { usePathname, useRouter } from "next/navigation";
import { useSession } from "next-auth/react";
import { VercelSidebar } from "./VercelSidebar";
import { VercelTopBar } from "./VercelTopBar";
import { VercelCommandKModal } from "./VercelCommandKModal";
import { VercelCmsDrawer, type CmsEntry } from "./VercelCmsDrawer";

export const VercelAdminLayout: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const pathname = usePathname();
  const router = useRouter();
  const { status } = useSession();
  const [commandKOpen, setCommandKOpen] = useState(false);
  const [cmsDrawerOpen, setCmsDrawerOpen] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const isLoginPage = pathname === "/admin/giris" || pathname?.endsWith("/admin/giris");

  useEffect(() => {
    if (!isLoginPage && status === "unauthenticated") {
      router.push("/admin/giris");
    }
  }, [isLoginPage, status, router]);

  useEffect(() => {
    const modalOpen = mobileMenuOpen || commandKOpen || cmsDrawerOpen;
    document.body.style.overflow = modalOpen ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [mobileMenuOpen, commandKOpen, cmsDrawerOpen]);

  useEffect(() => {
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setMobileMenuOpen(false);
        setCommandKOpen(false);
        setCmsDrawerOpen(false);
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, []);

  const handleSaveCmsEntry = async (entry: CmsEntry) => {
    try {
      const res = await fetch("/api/admin/content", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          key: entry.key,
          title: entry.title,
          body: entry.content,
          locale: entry.lang.toLowerCase(),
          published: entry.status === "PUBLISHED",
          type: "PAGE",
          meta: null,
          slug: null,
          sortOrder: 0,
        }),
      });

      if (!res.ok) {
        console.error("CMS create failed", await res.text());
        return false;
      }

      return true;
    } catch (error) {
      console.error("CMS create error:", error);
      return false;
    }
  };

  if (isLoginPage) {
    return (
      <div className="min-h-screen bg-zinc-950 text-zinc-100 font-sans antialiased m-0 p-0 flex flex-col justify-start">
        {children}
      </div>
    );
  }

  return (
    <div className="admin-shell relative flex min-h-screen min-w-0 bg-[#070b15] font-sans text-amber-400 antialiased selection:bg-amber-500 selection:text-slate-950">
      {/* VERTICAL LEFT SIDEBAR */}
      <VercelSidebar
        onOpenCommandK={() => setCommandKOpen(true)}
        onOpenNewDrawer={() => setCmsDrawerOpen(true)}
        isMobileOpen={mobileMenuOpen}
        setIsMobileOpen={setMobileMenuOpen}
      />

      {/* RIGHT MAIN CONTENT AREA */}
      <div className="flex-1 lg:pl-72 flex flex-col min-w-0">
        {/* TOP BAR */}
        <VercelTopBar
          onOpenCommandK={() => setCommandKOpen(true)}
          onOpenNewDrawer={() => setCmsDrawerOpen(true)}
          onToggleMobileMenu={() => setMobileMenuOpen((prev) => !prev)}
        />

        {/* MAIN PAGE BODY */}
        <main className="min-w-0 flex-1 p-2 pb-6 sm:p-5 lg:p-6 overflow-x-hidden overflow-y-auto">
          <div className="mx-auto max-w-7xl space-y-6">
            {children}
          </div>
        </main>
      </div>

      {/* COMMAND K MODAL */}
      <VercelCommandKModal
        isOpen={commandKOpen}
        onClose={() => setCommandKOpen(false)}
      />

      {/* VERCEL CMS DRAWER */}
      <VercelCmsDrawer
        isOpen={cmsDrawerOpen}
        onClose={() => setCmsDrawerOpen(false)}
        onSave={handleSaveCmsEntry}
      />
    </div>
  );
};
