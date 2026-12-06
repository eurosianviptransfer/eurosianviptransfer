"use client";

import React, { useEffect, useState } from "react";
import { MapPin, Plus, Edit, Trash2, ArrowRight, DollarSign } from "lucide-react";

interface RoutePricing {
  id: string;
  origin: string;
  destination: string;
  vitoPriceEur: number;
  sprinterPriceEur: number;
  maybachPriceEur: number;
  distanceKm: number;
  durationMin: number;
}

export default function FiyatlandirmaPage() {
  const [routes, setRoutes] = useState<RoutePricing[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [showCreate, setShowCreate] = useState(false);
  const [editingId, setEditingId] = useState<string | null>(null);
  const [saving, setSaving] = useState(false);
  const [form, setForm] = useState({
    regionName: "",
    km: "",
    basePriceSmall: "",
    basePriceLarge: "",
  });

  useEffect(() => {
    fetch("/api/pricing-rules")
      .then(async (response) => {
        const data = await response.json();
        if (!response.ok) throw new Error(data.error || "Fiyat tarifeleri yüklenemedi.");
        return data;
      })
      .then((data) => {
        const items = Array.isArray(data.rules) ? data.rules : [];
        setRoutes(items.filter((item: any) => item.active !== false).map((item: any) => ({
          id: item.id,
          origin: "Antalya Havalimanı (AYT)",
          destination: item.regionName,
          vitoPriceEur: Number(item.basePriceSmall),
          sprinterPriceEur: Number(item.basePriceLarge),
          maybachPriceEur: Number(item.basePriceLarge * 1.7),
          distanceKm: Number(item.km),
          durationMin: Math.round(Number(item.km) * 1.2),
        })));
      })
      .catch((err) => setError((err as Error).message))
      .finally(() => setLoading(false));
  }, []);

  function openCreate() {
    setEditingId(null);
    setForm({ regionName: "", km: "", basePriceSmall: "", basePriceLarge: "" });
    setShowCreate(true);
  }

  function openEdit(route: RoutePricing) {
    setEditingId(route.id);
    setForm({
      regionName: route.destination,
      km: String(route.distanceKm),
      basePriceSmall: String(route.vitoPriceEur),
      basePriceLarge: String(route.sprinterPriceEur),
    });
    setShowCreate(true);
  }

  async function saveRoute(e: React.FormEvent) {
    e.preventDefault();
    setSaving(true);
    setError(null);

    try {
      const payload = {
        regionName: form.regionName.trim(),
        km: Number(form.km),
        basePriceSmall: Number(form.basePriceSmall),
        basePriceLarge: Number(form.basePriceLarge),
        waitingFreeMinutes: 60,
      };

      if (!payload.regionName || !payload.km || !payload.basePriceSmall || !payload.basePriceLarge) {
        throw new Error("Bölge, km ve fiyat alanları zorunludur.");
      }

      const response = await fetch(editingId ? `/api/pricing-rules/${editingId}` : "/api/pricing-rules", {
        method: editingId ? "PATCH" : "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });
      const data = await response.json();
      if (!response.ok) throw new Error(data.error || "Tarife kaydedilemedi.");

      setShowCreate(false);
      setEditingId(null);
      window.location.reload();
    } catch (err) {
      setError((err as Error).message);
    } finally {
      setSaving(false);
    }
  }

  async function deactivateRoute(id: string) {
    if (!window.confirm("Bu fiyat tarifesi pasife alınsın mı?")) return;
    const response = await fetch(`/api/pricing-rules/${id}`, { method: "DELETE" });
    if (!response.ok) return setError("Tarife pasife alınamadı.");
    setRoutes((current) => current.filter((route) => route.id !== id));
  }

  return (
    <div className="space-y-6">
      <div className="flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
        <div>
          <h1 className="flex min-w-0 items-center gap-2 text-xl font-black tracking-tight text-white sm:gap-2.5 sm:text-2xl">
            <MapPin className="h-7 w-7 text-amber-400" />
            Transfer Bölgeleri & Fiyatlandırma Tarifesi
          </h1>
          <p className="text-xs text-slate-400 mt-1">
            Havalimanı - Otel ve Şehirlerarası VIP transfer sabit rota fiyat tarifelerinizi yönetin.
          </p>
        </div>

        <button type="button" onClick={openCreate} className="inline-flex w-full items-center justify-center gap-2 rounded-xl bg-gradient-to-tr from-amber-500 to-amber-400 px-4 py-2.5 text-xs font-black text-slate-950 shadow-lg shadow-amber-500/20 sm:w-auto">
          <Plus className="h-4 w-4 stroke-[3]" />
          <span>Yeni Tarife Ekle</span>
        </button>
      </div>

      {error && <div role="alert" className="rounded-xl border border-rose-500/30 bg-rose-500/10 px-4 py-3 text-sm text-rose-200">{error}</div>}
      {loading && <div className="rounded-xl border border-slate-800 px-4 py-8 text-center text-slate-400">Fiyat tarifeleri yükleniyor…</div>}
      {!loading && !error && routes.length === 0 && <div className="rounded-xl border border-slate-800 px-4 py-8 text-center text-slate-400">Aktif fiyat tarifesi bulunamadı.</div>}
      <div className="grid grid-cols-1 gap-4">
        {routes.map((r) => (
          <div
            key={r.id}
            className="flex flex-col justify-between gap-5 rounded-2xl border border-slate-800 bg-slate-900/90 p-3 shadow-xl backdrop-blur-md transition-all hover:border-amber-500/30 sm:p-5 lg:flex-row lg:items-center lg:gap-6"
          >
            <div>
              <div className="flex min-w-0 flex-wrap items-center gap-2 text-sm font-bold text-white">
                <span className="break-words">{r.origin}</span>
                <ArrowRight className="h-4 w-4 shrink-0 text-amber-400" />
                <span className="min-w-0 break-words text-amber-400">{r.destination}</span>
              </div>
              <p className="text-xs text-slate-400 mt-1">
                Tahmini Mesafe: {r.distanceKm} km • Yolculuk Süresi: ~{r.durationMin} dakika
              </p>
            </div>

            <div className="grid w-full grid-cols-1 gap-3 sm:grid-cols-3 lg:w-auto lg:flex lg:flex-wrap lg:items-center">
              <div className="w-full rounded-xl border border-slate-800 bg-slate-950 px-3.5 py-2 text-center sm:w-auto">
                <span className="block text-[10px] text-slate-400 uppercase font-bold">Vito VIP</span>
                <span className="text-sm font-black text-amber-400">€{r.vitoPriceEur}</span>
              </div>

              <div className="w-full rounded-xl border border-slate-800 bg-slate-950 px-3.5 py-2 text-center sm:w-auto">
                <span className="block text-[10px] text-slate-400 uppercase font-bold">Sprinter VIP</span>
                <span className="text-sm font-black text-amber-400">€{r.sprinterPriceEur}</span>
              </div>

              <div className="w-full rounded-xl border border-slate-800 bg-slate-950 px-3.5 py-2 text-center sm:w-auto">
                <span className="block text-[10px] text-slate-400 uppercase font-bold">Maybach VIP</span>
                <span className="text-sm font-black text-amber-400">€{r.maybachPriceEur}</span>
              </div>

              <div className="flex w-full flex-col gap-2 border-t border-slate-800 pt-3 sm:col-span-3 sm:flex-row sm:flex-wrap sm:items-center lg:w-auto lg:border-l lg:border-t-0 lg:pl-4 lg:pt-0">
                <button disabled className="inline-flex w-full cursor-not-allowed items-center justify-center gap-1.5 rounded-xl border border-slate-700/60 bg-slate-800 px-3 py-2 text-xs font-bold text-slate-500 sm:w-auto">
                  <Edit className="h-3.5 w-3.5" />
                  <span>Düzenleme yakında</span>
                </button>
                <button onClick={() => deactivateRoute(r.id)} className="inline-flex w-full items-center justify-center gap-1.5 rounded-xl border border-rose-500/30 bg-rose-500/10 px-3 py-2 text-xs font-bold text-rose-300 transition-all hover:bg-rose-500/20 sm:w-auto">
                  <Trash2 className="h-3.5 w-3.5" />
                  <span>Sil</span>
                </button>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
