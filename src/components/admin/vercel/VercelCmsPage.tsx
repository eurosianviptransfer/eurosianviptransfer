"use client";

import React, { useState, useEffect } from "react";
import {
  FileText,
  Plus,
  Search,
  Globe2,
  CheckCircle2,
  Edit,
  Trash2,
  LayoutGrid,
  List,
  Sparkles,
  X,
} from "lucide-react";
import { VercelCmsDrawer, type CmsEntry } from "./VercelCmsDrawer";

const emptyContents: CmsEntry[] = [];

export const VercelCmsPage: React.FC = () => {
  const [contents, setContents] = useState<CmsEntry[]>(emptyContents);
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedLang, setSelectedLang] = useState<string>("ALL");
  const [selectedStatus, setSelectedStatus] = useState<string>("ALL");
  const [viewMode, setViewMode] = useState<"list" | "grid">("list");
  const [notification, setNotification] = useState<string | null>(null);
  const [loading, setLoading] = useState(true);

  // Drawer state
  const [drawerOpen, setDrawerOpen] = useState(false);
  const [editingEntry, setEditingEntry] = useState<CmsEntry | null>(null);

  const showFeedback = (msg: string) => {
    setNotification(msg);
    setTimeout(() => setNotification(null), 3000);
  };

  const handleOpenCreate = () => {
    setEditingEntry(null);
    setDrawerOpen(true);
  };

  const handleOpenEdit = (entry: CmsEntry) => {
    setEditingEntry(entry);
    setDrawerOpen(true);
  };

  const handleDelete = async (id?: string) => {
    if (!id) return;
    const target = contents.find((c) => c.id === id);
    if (!confirm(`"${target?.title || 'İçerik'}" silinsin mi?`)) return;

    try {
      const res = await fetch(`/api/admin/content/${id}`, { method: "DELETE" });
      if (!res.ok) throw new Error("Silme işlemi başarısız.");
      setContents((prev) => prev.filter((item) => item.id !== id));
      showFeedback("İçerik başarıyla silindi.");
    } catch (error) {
      console.error(error);
      showFeedback("İçerik silinirken hata oluştu.");
    }
  };

  const handleSaveEntry = async (savedEntry: CmsEntry) => {
    try {
      if (savedEntry.id) {
        const res = await fetch(`/api/admin/content/${savedEntry.id}`, {
          method: "PATCH",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            title: savedEntry.title,
            body: savedEntry.content,
            locale: savedEntry.lang.toLowerCase(),
            published: savedEntry.status === "PUBLISHED",
            type: "PAGE",
            meta: null,
            sortOrder: 0,
          }),
        });
        if (!res.ok) {
        const data = await res.json().catch(() => null);
        throw new Error(data?.error || "Güncelleme başarısız.");
      }
        const json = await res.json();
        setContents((prev) => prev.map((item) => (item.id === savedEntry.id ? { ...item, ...savedEntry } : item)));
        showFeedback(`"${savedEntry.title}" güncellendi.`);
        return true;
      }

      const res = await fetch(`/api/admin/content`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          key: savedEntry.key,
          title: savedEntry.title,
          body: savedEntry.content,
          locale: savedEntry.lang.toLowerCase(),
          published: savedEntry.status === "PUBLISHED",
          type: "PAGE",
          meta: null,
          slug: null,
          sortOrder: 0,
        }),
      });
      if (!res.ok) {
        const data = await res.json().catch(() => null);
        throw new Error(data?.error || "Ekleme başarısız.");
      }
      const json = await res.json();
      const created = json?.content;
      if (created) {
        setContents((prev) => [
          {
            ...savedEntry,
            id: created.id,
            locale: created.locale?.toUpperCase?.() || savedEntry.lang,
          },
          ...prev,
        ]);
      }
      showFeedback(`"${savedEntry.title}" eklendi.`);
      return true;
    } catch (error) {
      console.error(error);
      showFeedback(error instanceof Error ? error.message : "İçerik kaydedilirken hata oluştu.");
      return false;
    }
  };

  useEffect(() => {
    const loadContents = async () => {
      try {
        setLoading(true);
        const res = await fetch("/api/admin/content?q=&locale=", { cache: "no-store" });
        if (!res.ok) throw new Error("İçerikler yüklenemedi.");
        const data = await res.json();
        const list = Array.isArray(data?.results) ? data.results : [];
        setContents(
          list.map((item: any) => ({
            id: item.id,
            key: item.key,
            title: item.title || "",
            lang: (item.locale || "tr").toUpperCase(),
            category: item.type || "Hizmetler",
            content: item.body || "",
            status: item.published ? "PUBLISHED" : "DRAFT",
          }))
        );
      } catch (error) {
        console.error(error);
        setContents([]);
      } finally {
        setLoading(false);
      }
    };

    void loadContents();
  }, []);

  const filteredContents = contents.filter((item) => {
    const matchesSearch =
      item.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      item.key.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesLang = selectedLang === "ALL" || item.lang === selectedLang;
    const matchesStatus = selectedStatus === "ALL" || item.status === selectedStatus;

    return matchesSearch && matchesLang && matchesStatus;
  });

  return (
    <div className="space-y-3 font-sans text-xs">
      {/* NOTIFICATION FEEDBACK TOAST */}
      {notification && (
        <div className="flex items-center justify-between rounded-md border border-emerald-500/30 bg-emerald-50 dark:bg-emerald-500/10 px-3 py-2 text-[11px] font-semibold text-emerald-800 dark:text-emerald-300 shadow-sm animate-fadeIn">
          <div className="flex items-center gap-1.5">
            <CheckCircle2 className="h-3.5 w-3.5 text-emerald-600 dark:text-emerald-400" />
            <span>{notification}</span>
          </div>
          <button onClick={() => setNotification(null)} className="text-emerald-700 dark:text-emerald-400 hover:text-emerald-900">
            <X className="h-3.5 w-3.5" />
          </button>
        </div>
      )}

      {/* PAGE HEADER */}
      <div className="flex flex-col gap-3 border-b border-zinc-200 pb-2 dark:border-zinc-800 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h1 className="flex min-w-0 flex-wrap items-center gap-1.5 text-sm font-bold tracking-tight text-zinc-900 dark:text-zinc-100">
            İçerik Yönetim Sistemi (CMS)
            <span className="inline-flex items-center gap-1 rounded-full bg-blue-50 dark:bg-emerald-500/10 px-2 py-0.2 text-[9px] font-mono text-blue-700 dark:text-emerald-400 border border-blue-200 dark:border-emerald-500/20">
              {contents.length} Kayıt
            </span>
          </h1>
          <p className="text-[11px] text-zinc-500 dark:text-zinc-400 mt-0.5">
            Sayfa metinlerini çok dilli olarak ekleyin, düzenleyin ve yayınlayın.
          </p>
        </div>

        <button
          onClick={handleOpenCreate}
          className="inline-flex w-full items-center justify-center gap-1 rounded-md bg-zinc-900 px-3 py-2 text-[11px] font-bold text-white shadow-sm hover:opacity-90 active:scale-95 transition-all sm:w-auto sm:py-1.5 dark:bg-zinc-100 dark:text-zinc-950"
        >
          <Plus className="h-3.5 w-3.5 stroke-[2.5]" />
          <span>Yeni İçerik Ekle</span>
        </button>
      </div>

      {/* FILTER & SEARCH ACTION BAR */}
      <div className="flex flex-col sm:flex-row items-center justify-between gap-2 rounded-lg border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-900/60 p-2 shadow-sm">
        <div className="flex w-full flex-col gap-2 sm:flex-row sm:items-center">
          {/* Search Input */}
          <div className="relative flex-1">
            <Search className="absolute left-2.5 top-2 h-3 w-3 text-zinc-400" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Başlık veya key ile ara..."
              className="w-full rounded-md border border-zinc-200 dark:border-zinc-800 bg-zinc-50 dark:bg-zinc-950 pl-7 pr-3 py-1 text-[11px] text-zinc-900 dark:text-zinc-100 placeholder-zinc-400 focus:border-zinc-400 focus:outline-none"
            />
          </div>

          {/* Lang Filter */}
          <select
            value={selectedLang}
            onChange={(e) => setSelectedLang(e.target.value)}
            className="w-full rounded-md border border-zinc-200 dark:border-zinc-800 bg-zinc-50 dark:bg-zinc-950 px-2 py-2 text-[11px] text-zinc-700 sm:w-auto sm:py-1 dark:text-zinc-300 focus:border-zinc-400 focus:outline-none"
          >
            <option value="ALL">Tüm Diller</option>
            <option value="TR">Türkçe (TR)</option>
            <option value="EN">English (EN)</option>
            <option value="DE">Deutsch (DE)</option>
            <option value="RU">Русский (RU)</option>
          </select>

          {/* Status Filter */}
          <select
            value={selectedStatus}
            onChange={(e) => setSelectedStatus(e.target.value)}
            className="w-full rounded-md border border-zinc-200 bg-zinc-50 px-2 py-2 text-[11px] text-zinc-700 sm:w-auto sm:py-1 dark:border-zinc-800 dark:bg-zinc-950 dark:text-zinc-300 focus:border-zinc-400 focus:outline-none"
          >
            <option value="ALL">Tüm Durumlar</option>
            <option value="PUBLISHED">Yayında</option>
            <option value="DRAFT">Taslak</option>
          </select>
        </div>

        {/* View Mode Switcher */}
        <div className="flex w-full items-center justify-end gap-1 border-t border-zinc-200 pt-2 sm:w-auto sm:border-l sm:border-t-0 sm:pl-2 sm:pt-0 dark:border-zinc-800">
          <button
            onClick={() => setViewMode("list")}
            className={`p-1 rounded text-[11px] transition-colors ${
              viewMode === "list"
                ? "bg-zinc-200 dark:bg-zinc-800 text-zinc-900 dark:text-zinc-100 font-bold"
                : "text-zinc-400 hover:text-zinc-700 dark:hover:text-zinc-200"
            }`}
            title="Liste Görünümü"
          >
            <List className="h-3.5 w-3.5" />
          </button>
          <button
            onClick={() => setViewMode("grid")}
            className={`p-1 rounded text-[11px] transition-colors ${
              viewMode === "grid"
                ? "bg-zinc-200 dark:bg-zinc-800 text-zinc-900 dark:text-zinc-100 font-bold"
                : "text-zinc-400 hover:text-zinc-700 dark:hover:text-zinc-200"
            }`}
            title="Izgara Görünümü"
          >
            <LayoutGrid className="h-3.5 w-3.5" />
          </button>
        </div>
      </div>

      {/* CONTENT PRESENTATION */}
      {viewMode === "list" ? (
        <>
          <div className="space-y-2 lg:hidden">
            {filteredContents.map((item) => (
              <article key={item.id} className="rounded-lg border border-zinc-200 bg-white p-3 shadow-sm dark:border-zinc-800 dark:bg-zinc-900/50">
                <div className="flex items-start justify-between gap-3"><div className="min-w-0"><h3 className="truncate text-xs font-semibold text-zinc-900 dark:text-zinc-100">{item.title}</h3><code className="mt-1 block break-all text-[10px] text-zinc-500">{item.key}</code></div><span className="shrink-0 text-[10px] font-bold text-zinc-500">{item.lang}</span></div>
                <p className="mt-2 line-clamp-2 text-[10px] leading-relaxed text-zinc-500">{item.content}</p>
                <div className="mt-3 flex items-center justify-between border-t border-zinc-100 pt-2 dark:border-zinc-800"><span className="text-[10px] text-zinc-500">{item.category}</span><div className="flex gap-1"><button onClick={() => handleOpenEdit(item)} aria-label="İçeriği düzenle" className="rounded border border-zinc-200 p-2 text-zinc-600 dark:border-zinc-800 dark:text-zinc-300"><Edit className="h-3.5 w-3.5" /></button><button onClick={() => handleDelete(item.id)} aria-label="İçeriği sil" className="rounded border border-rose-200 p-2 text-rose-600 dark:border-rose-900/30 dark:text-rose-400"><Trash2 className="h-3.5 w-3.5" /></button></div></div>
              </article>
            ))}
          </div>
        <div className="hidden overflow-x-auto rounded-lg border border-zinc-200 bg-white shadow-sm lg:block dark:border-zinc-800 dark:bg-zinc-900/40">
          <table className="w-full text-left text-[11px]">
            <thead className="border-b border-zinc-200 dark:border-zinc-800 bg-zinc-50 dark:bg-zinc-950 font-mono uppercase text-zinc-500 dark:text-zinc-400">
              <tr>
                <th className="py-2.5 px-3">İçerik Başlığı & Key</th>
                <th className="py-2.5 px-3">Dil</th>
                <th className="py-2.5 px-3">Kategori</th>
                <th className="py-2.5 px-3">Durum</th>
                <th className="py-2.5 px-3 text-right">İşlem</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-zinc-200 dark:divide-zinc-800/60 font-medium">
              {filteredContents.length === 0 ? (
                <tr>
                  <td colSpan={5} className="py-8 text-center text-zinc-400 text-[11px]">
                    Arama kriterlerinize uygun içerik bulunamadı.
                  </td>
                </tr>
              ) : (
                filteredContents.map((item) => (
                  <tr key={item.id} className="hover:bg-zinc-50 dark:hover:bg-zinc-900/80 transition-colors group">
                    <td className="py-2.5 px-3">
                      <div className="font-semibold text-zinc-900 dark:text-zinc-100 text-xs group-hover:text-blue-600 dark:group-hover:text-white">
                        {item.title}
                      </div>
                      <div className="text-[10px] font-mono text-zinc-500 dark:text-zinc-400 mt-0.5 flex items-center gap-1">
                        <span>key:</span>
                        <code className="bg-zinc-100 dark:bg-zinc-950 px-1 py-0.2 rounded text-zinc-700 dark:text-zinc-300 border border-zinc-200 dark:border-zinc-800">
                          {item.key}
                        </code>
                      </div>
                    </td>
                    <td className="py-2.5 px-3">
                      <span className="inline-flex items-center gap-1 rounded border border-zinc-200 dark:border-zinc-800 bg-zinc-100 dark:bg-zinc-950 px-1.5 py-0.5 text-[9px] font-mono font-bold text-zinc-800 dark:text-zinc-200">
                        <Globe2 className="h-2.5 w-2.5 text-zinc-500" />
                        {item.lang}
                      </span>
                    </td>
                    <td className="py-2.5 px-3 text-zinc-700 dark:text-zinc-300">
                      <span className="inline-flex items-center gap-1 rounded bg-zinc-100 dark:bg-zinc-900 px-1.5 py-0.5 text-[9px] text-zinc-600 dark:text-zinc-400 border border-zinc-200 dark:border-zinc-800">
                        {item.category}
                      </span>
                    </td>
                    <td className="py-2.5 px-3">
                      {item.status === "PUBLISHED" ? (
                        <span className="inline-flex items-center gap-1 rounded-full bg-emerald-500/10 px-2 py-0.2 text-[9px] font-bold text-emerald-700 dark:text-emerald-400 border border-emerald-500/20">
                          <span className="h-1 w-1 rounded-full bg-emerald-500 animate-pulse" />
                          Yayında
                        </span>
                      ) : (
                        <span className="inline-flex items-center gap-1 rounded-full bg-amber-500/10 px-2 py-0.2 text-[9px] font-bold text-amber-700 dark:text-amber-400 border border-amber-500/20">
                          Taslak
                        </span>
                      )}
                    </td>
                    <td className="py-2.5 px-3 text-right">
                      <div className="flex items-center justify-end gap-1">
                        <button
                          onClick={() => handleOpenEdit(item)}
                          className="inline-flex items-center gap-1 rounded border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-900 px-2 py-1 text-[10px] font-semibold text-zinc-700 dark:text-zinc-300 hover:border-zinc-400 hover:text-blue-600 dark:hover:text-white transition-colors"
                        >
                          <Edit className="h-3 w-3 text-zinc-500" />
                          <span>Düzenle</span>
                        </button>
                        <button
                          onClick={() => handleDelete(item.id)}
                          className="inline-flex items-center gap-1 rounded border border-rose-200 dark:border-rose-900/30 bg-rose-50 dark:bg-rose-950/20 px-2 py-1 text-[10px] font-semibold text-rose-700 dark:text-rose-400 hover:bg-rose-100 dark:hover:bg-rose-900/40 transition-colors"
                        >
                          <Trash2 className="h-3 w-3" />
                          <span>Sil</span>
                        </button>
                      </div>
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
        </>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-2.5">
          {filteredContents.map((item) => (
            <div
              key={item.id}
              className="flex flex-col justify-between rounded-lg border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-900/50 p-3 hover:border-zinc-400 dark:hover:border-zinc-700 transition-all shadow-sm group"
            >
              <div>
                <div className="flex items-center justify-between gap-2 mb-1.5">
                  <span className="inline-flex items-center gap-1 rounded border border-zinc-200 dark:border-zinc-800 bg-zinc-100 dark:bg-zinc-950 px-1.5 py-0.2 text-[9px] font-mono text-zinc-600 dark:text-zinc-400">
                    <Globe2 className="h-2.5 w-2.5" />
                    {item.lang}
                  </span>
                  {item.status === "PUBLISHED" ? (
                    <span className="inline-flex items-center gap-1 text-[9px] font-bold text-emerald-700 dark:text-emerald-400">
                      <span className="h-1 w-1 rounded-full bg-emerald-500 animate-pulse" />
                      Yayında
                    </span>
                  ) : (
                    <span className="inline-flex items-center gap-1 text-[9px] font-bold text-amber-700 dark:text-amber-400">
                      Taslak
                    </span>
                  )}
                </div>

                <h3 className="font-semibold text-zinc-900 dark:text-zinc-100 text-xs group-hover:text-blue-600 dark:group-hover:text-white leading-snug">
                  {item.title}
                </h3>
                <p className="text-[10px] text-zinc-500 dark:text-zinc-400 mt-1 line-clamp-2 leading-relaxed">
                  {item.content}
                </p>
              </div>

              <div className="mt-3 pt-2 border-t border-zinc-100 dark:border-zinc-800/80 flex items-center justify-between text-[10px] text-zinc-500 font-mono">
                <span className="truncate max-w-[120px]">key: {item.key}</span>
                <div className="flex items-center gap-1">
                  <button
                    onClick={() => handleOpenEdit(item)}
                    className="p-1 rounded text-zinc-500 hover:bg-zinc-100 dark:hover:bg-zinc-800 hover:text-zinc-900 dark:hover:text-zinc-100 transition-colors"
                  >
                    <Edit className="h-3 w-3" />
                  </button>
                  <button
                    onClick={() => handleDelete(item.id)}
                    className="p-1 rounded text-rose-600 dark:text-rose-400 hover:bg-rose-50 dark:hover:bg-rose-950/40 transition-colors"
                  >
                    <Trash2 className="h-3 w-3" />
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}

      {/* DRAWER COMPONENT INTEGRATION */}
      <VercelCmsDrawer
        isOpen={drawerOpen}
        onClose={() => setDrawerOpen(false)}
        onSave={handleSaveEntry}
        initialData={editingEntry}
      />
    </div>
  );
};
