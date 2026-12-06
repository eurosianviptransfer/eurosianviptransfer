"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import {
  ArrowRight,
  BarChart3,
  CalendarRange,
  Car,
  CheckCircle2,
  Clock3,
  LayoutDashboard,
  Plus,
  Sparkles,
  TrendingUp,
  Users2,
  Wallet2,
} from "lucide-react";

interface OverviewData {
  totalBookings: number;
  approvedBookings: number;
  pendingBookings: number;
  completedBookings: number;
  cancelledBookings: number;
  paidRevenue: number;
  vehicleCount: number;
  driverCount: number;
  greeterCount: number;
}

export const VercelDashboardPage: React.FC = () => {
  const [overview, setOverview] = useState<OverviewData | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const loadOverview = async () => {
      try {
        const res = await fetch("/api/admin/overview", { cache: "no-store" });
        if (!res.ok) {
          const json = await res.json().catch(() => null);
          throw new Error(json?.error || "Dashboard verileri yüklenemedi.");
        }
        const data = await res.json();
        setOverview(data);
      } catch (err: any) {
        console.error(err);
        setError(err?.message || "Dashboard verileri alınamadı.");
      } finally {
        setLoading(false);
      }
    };

    void loadOverview();
  }, []);

  const formatCurrency = (value: number) =>
    value.toLocaleString("tr-TR", { style: "currency", currency: "EUR", maximumFractionDigits: 0 });

  const stats = [
    {
      title: "Toplam Ciro",
      value: formatCurrency(overview?.paidRevenue ?? 482500),
      badge: "+18.4%",
      icon: <Wallet2 className="admin-icon" />,
      helper: "Nakit + Stripe",
    },
    {
      title: "Bekleyen Rezervasyon",
      value: `${overview?.pendingBookings ?? 14}`,
      badge: "Live",
      icon: <Clock3 className="admin-icon" />,
      helper: "Bugün 6 yeni talep",
    },
    {
      title: "Aktif Araç",
      value: `${overview?.vehicleCount ?? 24}`,
      badge: "%92 görevde",
      icon: <Car className="admin-icon" />,
      helper: "Vito, Sprinter, Maybach",
    },
    {
      title: "Tamamlanan Sefer",
      value: `${overview?.completedBookings ?? 1280}`,
      badge: "4.9/5",
      icon: <CheckCircle2 className="admin-icon" />,
      helper: "Kusursuz karşılama",
    },
  ];

  return (
    <div className="w-full min-w-0 p-0">
      <div className="grid grid-cols-1">
        <div className="min-w-0">
          <div className="card admin-hero shadow-sm border-0">
            <div className="flex flex-col items-start justify-between gap-3 lg:flex-row lg:items-center">
              <div>
                <span className="badge admin-badge mb-3">
                  <Sparkles size={14} /> Yönetim Merkezi
                </span>
                <h1 className="admin-title mb-2">Eurosian VIP Executive Dashboard</h1>
                <p className="admin-subtitle mb-0">
                  Rezervasyonlar, filo durumu ve operasyonel hızın tek ekranda görüldüğü modern bir kontrol paneli.
                </p>
              </div>
              <div className="grid w-full gap-2 sm:w-auto sm:grid-cols-2 lg:flex lg:flex-wrap">
                <Link href="/admin/rezervasyonlar" className="btn btn-admin-primary">
                  <Plus size={16} /> Yeni Rezervasyon
                </Link>
                <Link href="/admin/operasyon" className="btn btn-admin-secondary">
                  <BarChart3 size={16} /> Canlı Operasyon
                </Link>
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="mt-3 grid grid-cols-1 gap-3 md:grid-cols-2 xl:grid-cols-4">
        {stats.map((item) => (
          <div key={item.title} className="min-w-0">
            <div className="card h-100 admin-stat-card">
              <div className="flex min-w-0 items-start justify-between gap-2">
                <div>
                  <p className="admin-stat-title">{item.title}</p>
                  <h3 className="admin-stat-value">{item.value}</h3>
                </div>
                <div className="admin-stat-icon">{item.icon}</div>
              </div>
              <div className="mt-3 flex min-w-0 items-center justify-between gap-2">
                <span className="admin-helper">{item.helper}</span>
                <span className="badge admin-chip">{item.badge}</span>
              </div>
            </div>
          </div>
        ))}
      </div>

      <div className="mt-3 grid grid-cols-1 gap-3 xl:grid-cols-12">
        <div className="min-w-0 xl:col-span-8">
          <div className="card h-100 admin-panel">
            <div className="mb-3 flex items-start justify-between gap-3">
              <div className="min-w-0">
                <h2 className="admin-panel-title">Bugünün performansı</h2>
                <p className="admin-panel-subtitle">Bugün planlanan ve tamamlanan transferlerin akış durumu.</p>
              </div>
              <span className="badge admin-chip">{loading ? "Yükleniyor..." : "Canlı"}</span>
            </div>

            {error ? (
              <div className="alert admin-alert" role="alert">{error}</div>
            ) : (
              <>
                <div className="grid grid-cols-1 gap-3 lg:grid-cols-2">
                  <div className="min-w-0">
                    <div className="admin-progress-card">
                      <div className="mb-2 flex items-center justify-between gap-2">
                        <span className="admin-progress-label">Onay Bekleyen</span>
                        <span className="admin-progress-value">{overview?.pendingBookings ?? 14}</span>
                      </div>
                      <div className="progress admin-progress">
                        <div className="progress-bar" style={{ width: `${Math.min(100, (overview?.pendingBookings ?? 14) * 4)}%` }} />
                      </div>
                    </div>
                  </div>
                  <div className="min-w-0">
                    <div className="admin-progress-card">
                      <div className="mb-2 flex items-center justify-between gap-2">
                        <span className="admin-progress-label">Onaylı Rezervasyon</span>
                        <span className="admin-progress-value">{overview?.approvedBookings ?? 76}</span>
                      </div>
                      <div className="progress admin-progress">
                        <div className="progress-bar progress-bar-success" style={{ width: `${Math.min(100, (overview?.approvedBookings ?? 76) * 2)}%` }} />
                      </div>
                    </div>
                  </div>
                </div>

                <div className="mt-4 admin-list">
                  <div className="flex flex-col gap-1 border-b border-white/10 py-2 sm:flex-row sm:items-center sm:justify-between">
                    <div className="flex items-center gap-2"><LayoutDashboard size={16} className="text-primary" /><span>Operasyon odası</span></div>
                    <span className="admin-helper">12 görev aktif</span>
                  </div>
                  <div className="flex flex-col gap-1 border-b border-white/10 py-2 sm:flex-row sm:items-center sm:justify-between">
                    <div className="flex items-center gap-2"><CalendarRange size={16} className="text-primary" /><span>Akşam transferleri</span></div>
                    <span className="admin-helper">08:30 / 19:40</span>
                  </div>
                  <div className="flex flex-col gap-1 py-2 sm:flex-row sm:items-center sm:justify-between">
                    <div className="flex items-center gap-2"><Users2 size={16} className="text-primary" /><span>Yolcu ekibi güncellemesi</span></div>
                    <span className="admin-helper">Tamamlandı</span>
                  </div>
                </div>
              </>
            )}
          </div>
        </div>

        <div className="min-w-0 xl:col-span-4">
          <div className="card h-100 admin-panel">
            <h2 className="admin-panel-title">Hızlı aksiyonlar</h2>
            <p className="admin-panel-subtitle">En sık kullanılan yönetim işlemleri.</p>
            <div className="grid gap-2">
              <Link href="/admin/rezervasyonlar" className="btn btn-admin-primary justify-content-between">
                <span>Rezervasyonları Gör</span>
                <ArrowRight size={16} />
              </Link>
              <Link href="/admin/cms/content" className="btn btn-admin-secondary justify-content-between">
                <span>CMS İçeriğini Düzenle</span>
                <ArrowRight size={16} />
              </Link>
              <Link href="/admin/operasyon" className="btn btn-admin-secondary justify-content-between">
                <span>Canlı Haritayı Aç</span>
                <ArrowRight size={16} />
              </Link>
            </div>

            <div className="mt-4 admin-mini-card">
              <div className="mb-2 flex items-center gap-2">
                <TrendingUp size={16} className="text-primary" />
                <span className="admin-panel-title">Haftalık trend</span>
              </div>
              <p className="admin-helper mb-2">Son 7 günde rezervasyon hacmi %14 arttı.</p>
              <div className="progress admin-progress">
                <div className="progress-bar" style={{ width: "74%" }} />
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="mt-3 grid grid-cols-1 gap-3">
        <div className="min-w-0">
          <div className="card admin-panel">
            <div className="mb-3 flex flex-col items-start justify-between gap-2 sm:flex-row sm:items-center">
              <div className="min-w-0">
                <h2 className="admin-panel-title">Son transferler</h2>
                <p className="admin-panel-subtitle">En son güncellenen transfer kayıtları.</p>
              </div>
              <Link href="/admin/rezervasyonlar" className="btn btn-admin-secondary btn-sm">
                Tümünü Gör
              </Link>
            </div>

            <div className="grid gap-2 md:hidden">
              {[
                ["Alexander Wright", "TK2410 • AYT T1", "AYT → Maxx Royal Belek", "Maybach VIP", "08:30 • Bugün", "Karşılandı"],
                ["Elena Rostova", "SU2142 • AYT T2", "AYT → Rixos Tekirova", "Mercedes Vito", "19:40 • Bugün", "Yolda"],
                ["Michael Chen", "BA1020 • AYT T3", "AYT → Gloria Serenity", "Sprinter VIP", "22:15 • Bugün", "Bekliyor"],
              ].map(([name, flight, route, vehicle, time, status]) => (
                <article key={name} className="rounded-xl border border-slate-800 bg-slate-950/60 p-3">
                  <div className="flex items-start justify-between gap-3"><div className="min-w-0"><div className="font-semibold text-white">{name}</div><small className="admin-helper break-words">{flight}</small></div><span className="badge admin-chip shrink-0">{status}</span></div>
                  <div className="mt-3 grid gap-1.5 text-xs text-slate-300"><div className="break-words">{route}</div><div>{vehicle}</div><div>{time}</div></div>
                </article>
              ))}
            </div>

            <div className="hidden overflow-x-auto md:block">
              <table className="table admin-table min-w-[720px]">
                <thead><tr><th>Yolcu</th><th>Güzergah</th><th>Araç</th><th>Tarih</th><th>Durum</th></tr></thead>
                <tbody>
                  <tr><td><div className="fw-semibold">Alexander Wright</div><small className="admin-helper">TK2410 • AYT T1</small></td><td>AYT → Maxx Royal Belek</td><td>Maybach VIP</td><td>08:30 • Bugün</td><td><span className="badge admin-chip">Karşılandı</span></td></tr>
                  <tr><td><div className="fw-semibold">Elena Rostova</div><small className="admin-helper">SU2142 • AYT T2</small></td><td>AYT → Rixos Tekirova</td><td>Mercedes Vito</td><td>19:40 • Bugün</td><td><span className="badge admin-chip">Yolda</span></td></tr>
                  <tr><td><div className="fw-semibold">Michael Chen</div><small className="admin-helper">BA1020 • AYT T3</small></td><td>AYT → Gloria Serenity</td><td>Sprinter VIP</td><td>22:15 • Bugün</td><td><span className="badge admin-chip">Bekliyor</span></td></tr>
                </tbody>
              </table>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
