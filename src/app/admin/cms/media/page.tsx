"use client";

import React, { useEffect, useRef, useState } from "react";
import { Image as ImageIcon, Upload, Search, Trash2, Copy, Check } from "lucide-react";
import { CmsNav } from "@/components/admin/cms/CmsNav";
import { uploadFile } from "@/components/admin/cms/MediaUploader";

interface MediaItem {
  id: string;
  name: string;
  url: string;
  size: string;
  createdAt: string;
}

export default function CMSMediaPage() {
  const [copiedId, setCopiedId] = useState<string | null>(null);
  const [items, setItems] = useState<MediaItem[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [uploading, setUploading] = useState(false);
  const fileInputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    fetch("/api/admin/media")
      .then(async (response) => {
        const data = await response.json();
        if (!response.ok) throw new Error(data.error || "Medya listesi yüklenemedi.");
        return data;
      })
      .then((data) => setItems((Array.isArray(data.results) ? data.results : []).map((item: any) => ({
        id: item.id,
        name: item.filename,
        url: item.url,
        size: typeof item.size === "number" ? `${(item.size / 1024 / 1024).toFixed(1)} MB` : "—",
        createdAt: new Date(item.createdAt).toLocaleDateString("tr-TR"),
      }))))
      .catch((err) => setError((err as Error).message))
      .finally(() => setLoading(false));
  }, []);

  async function handleFiles(files: FileList | null) {
    if (!files || files.length === 0) return;
    setUploading(true);
    setError(null);

    try {
      for (const file of Array.from(files)) {
        const uploaded = await uploadFile(file);
        const registerRes = await fetch("/api/media", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify(uploaded),
        });
        const registered = await registerRes.json();
        if (!registerRes.ok) throw new Error(registered.error || "Medya kaydedilemedi.");

        const media = registered.media;
        setItems((current) => [{
          id: media.id,
          name: media.filename,
          url: media.url,
          size: typeof media.size === "number" ? `${(media.size / 1024 / 1024).toFixed(1)} MB` : "—",
          createdAt: new Date(media.createdAt).toLocaleDateString("tr-TR"),
        }, ...current]);
      }
    } catch (err) {
      setError((err as Error).message || "Dosya yüklenemedi.");
    } finally {
      setUploading(false);
      if (fileInputRef.current) fileInputRef.current.value = "";
    }
  }

  async function deleteMedia(id: string) {
    if (!window.confirm("Bu medya dosyasını silmek istiyor musunuz?")) return;
    const response = await fetch(`/api/admin/media/${id}`, { method: "DELETE" });
    if (!response.ok) return setError("Medya dosyası silinemedi.");
    setItems((current) => current.filter((item) => item.id !== id));
  }

  const copyUrl = (id: string, url: string) => {
    navigator.clipboard.writeText(url);
    setCopiedId(id);
    setTimeout(() => setCopiedId(null), 2000);
  };

  return (
    <div className="space-y-6">
      {/* CMS pill menu */}
      <CmsNav />

      <div className="rounded-2xl border border-slate-800 bg-[linear-gradient(135deg,rgba(8,16,31,0.96),rgba(15,23,42,0.96))] p-3 shadow-2xl shadow-black/20 sm:p-5">
        <div className="flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
          <div>
            <div className="inline-flex items-center gap-2 rounded-full border border-amber-500/25 bg-amber-500/10 px-3 py-1 text-[11px] font-semibold uppercase tracking-[0.2em] text-amber-400">
              <ImageIcon className="h-3.5 w-3.5" /> Medya yönetimi
            </div>
            <h1 className="mt-3 flex min-w-0 items-center gap-2 text-xl font-black tracking-tight text-white sm:gap-2.5 sm:text-2xl">
              <ImageIcon className="h-7 w-7 text-amber-400" />
              Medya Kütüphanesi
            </h1>
            <p className="mt-2 text-sm text-slate-400">
              Araç görselleri, bannerlar ve promosyon fotoğraflarını yönetin ve CDN bağlantılarını kopyalayın.
            </p>
          </div>

          <input ref={fileInputRef} type="file" accept="image/jpeg,image/png,image/webp,image/svg+xml" multiple className="hidden" onChange={(event) => handleFiles(event.target.files)} />
          <button type="button" disabled={uploading} onClick={() => fileInputRef.current?.click()} className="inline-flex w-full items-center justify-center gap-2 rounded-xl bg-gradient-to-tr from-amber-500 to-amber-400 px-4 py-2.5 text-xs font-black text-slate-950 shadow-lg shadow-amber-500/20 transition-all hover:scale-105 disabled:cursor-not-allowed disabled:opacity-70 sm:w-auto">
            <Upload className="h-4 w-4 stroke-[2.5]" />
            <span>{uploading ? "Yükleniyor..." : "Yeni Dosya Yükle"}</span>
          </button>
        </div>

        <div className="mt-4 grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-3">
          <div className="rounded-2xl border border-slate-800 bg-slate-900/80 p-3">
            <p className="text-[11px] uppercase tracking-[0.2em] text-slate-400">Toplam dosya</p>
            <p className="mt-1 text-xl font-black text-white">{items.length}</p>
          </div>
          <div className="rounded-2xl border border-slate-800 bg-slate-900/80 p-3">
            <p className="text-[11px] uppercase tracking-[0.2em] text-slate-400">Yükleme hacmi</p>
            <p className="mt-1 text-xl font-black text-white">{items.length ? "Veritabanındaki kayıtlar" : "—"}</p>
          </div>
          <div className="rounded-2xl border border-slate-800 bg-slate-900/80 p-3">
            <p className="text-[11px] uppercase tracking-[0.2em] text-slate-400">Aktif asset</p>
            <p className="mt-1 text-xl font-black text-white">{items.length}</p>
          </div>
        </div>
      </div>

      {error && <div role="alert" className="rounded-xl border border-rose-500/30 bg-rose-500/10 px-4 py-3 text-sm text-rose-200">{error}</div>}
      {loading && <div className="rounded-xl border border-slate-800 px-4 py-8 text-center text-slate-400">Medya kayıtları yükleniyor…</div>}
      {!loading && !error && items.length === 0 && <div className="rounded-xl border border-slate-800 px-4 py-8 text-center text-slate-400">Medya kaydı bulunamadı.</div>}
      <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
        {items.map((m) => (
          <div
            key={m.id}
            className="group rounded-2xl border border-slate-800 bg-slate-900/90 p-4 shadow-xl backdrop-blur-md hover:border-amber-500/40 transition-all flex flex-col justify-between"
          >
            <div className="relative aspect-video w-full rounded-xl bg-slate-950 overflow-hidden flex items-center justify-center border border-slate-800">
              <ImageIcon className="h-8 w-8 text-amber-400/60 group-hover:scale-110 transition-transform" />
            </div>

            <div className="mt-3 space-y-1">
              <p className="min-w-0 truncate text-xs font-bold text-white">{m.name}</p>
              <p className="text-[11px] font-semibold text-slate-400">{m.size} • {m.createdAt}</p>
            </div>

            <div className="mt-4 flex items-center justify-between gap-2 border-t border-slate-800 pt-3">
              <button
                onClick={() => copyUrl(m.id, m.url)}
                className="flex-1 inline-flex items-center justify-center gap-1.5 px-3 py-1.5 rounded-xl text-xs font-bold bg-amber-500/10 text-amber-300 hover:bg-amber-500/20 border border-amber-500/30 transition-all"
              >
                {copiedId === m.id ? (
                  <>
                    <Check className="h-3.5 w-3.5 text-emerald-400" />
                    <span className="text-emerald-400">Kopyalandı!</span>
                  </>
                ) : (
                  <>
                    <Copy className="h-3.5 w-3.5" />
                    <span>URL Kopyala</span>
                  </>
                )}
              </button>

              <button
                onClick={() => deleteMedia(m.id)}
                aria-label="Dosyayı Sil"
                className="p-1.5 rounded-xl bg-rose-500/10 text-rose-300 hover:bg-rose-500/20 border border-rose-500/30 transition-all"
              >
                <Trash2 className="h-3.5 w-3.5" />
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
