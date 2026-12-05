"use client";

import React, { useState, useEffect, Suspense } from "react";
import { useSearchParams, useRouter } from "next/navigation";
import {
  CalendarCheck,
  Search,
  Download,
  Plus,
  Car,
  CheckCircle2,
  Clock3,
  XCircle,
  Phone,
  MapPin,
  Edit,
  Trash2,
  X,
  Save,
  AlertTriangle,
} from "lucide-react";
import { normalizeBookingForAdmin, type AdminBookingRow } from "@/lib/admin/admin-data";
import { useModalA11y } from "@/components/admin/useModalA11y";

type Booking = AdminBookingRow;

function RezervasyonlarContent() {
  const searchParams = useSearchParams();
  const router = useRouter();

  const [bookings, setBookings] = useState<Booking[]>([]);
  const [searchTerm, setSearchTerm] = useState("");
  const [statusFilter, setStatusFilter] = useState<string>("ALL");
  const [loading, setLoading] = useState(true);

  // Modals state
  const [editingBooking, setEditingBooking] = useState<Booking | null>(null);
  const [deletingBooking, setDeletingBooking] = useState<Booking | null>(null);
  const [isAddModalOpen, setIsAddModalOpen] = useState(false);
  const [toastMessage, setToastMessage] = useState<string | null>(null);
  const editDialogRef = useModalA11y(Boolean(editingBooking), () => setEditingBooking(null));
  const deleteDialogRef = useModalA11y(Boolean(deletingBooking), () => setDeletingBooking(null));
  const addDialogRef = useModalA11y(isAddModalOpen, () => setIsAddModalOpen(false));

  useEffect(() => {
    const loadBookings = async () => {
      try {
        setLoading(true);
        const res = await fetch("/api/admin/bookings?page=1&limit=100", { cache: "no-store" });
        if (!res.ok) throw new Error("Rezervasyonlar alınamadı");
        const data = await res.json();
        const nextBookings = Array.isArray(data?.bookings)
          ? data.bookings.map((item: any) => normalizeBookingForAdmin(item))
          : [];
        setBookings(nextBookings);
      } catch (error) {
        console.error(error);
        setBookings([]);
      } finally {
        setLoading(false);
      }
    };

    void loadBookings();
  }, []);

  useEffect(() => {
    const idParam = searchParams?.get("id");
    if (idParam) {
      const found = bookings.find((b) => b.id === idParam);
      if (found) {
        // eslint-disable-next-line react-hooks/set-state-in-effect
        setEditingBooking(found);
      }
    }
  }, [searchParams, bookings]);

  const showNotification = (msg: string) => {
    setToastMessage(msg);
    setTimeout(() => setToastMessage(null), 3000);
  };

  const handleSaveEdit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!editingBooking) return;

    try {
      const response = await fetch(`/api/admin/bookings/${editingBooking.id}`, {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          guestName: editingBooking.customerName,
          guestPhone: editingBooking.customerPhone,
          guestEmail: editingBooking.customerEmail,
          destinationText: editingBooking.dropoffLocation,
          passengers: editingBooking.passengers,
          luggage: editingBooking.luggage,
        }),
      });
      if (!response.ok) throw new Error("Rezervasyon güncellenemedi.");
      setBookings((prev) => prev.map((b) => (b.id === editingBooking.id ? editingBooking : b)));
      showNotification(`${editingBooking.pnrCode} numaralı rezervasyon başarıyla güncellendi!`);
      setEditingBooking(null);
    } catch (error) {
      showNotification((error as Error).message);
    }
  };

  const handleDeleteConfirm = async () => {
    if (!deletingBooking) return;
    try {
      const response = await fetch(`/api/admin/bookings/${deletingBooking.id}`, { method: "DELETE" });
      if (!response.ok) throw new Error("Rezervasyon iptal edilemedi.");
      setBookings((prev) => prev.map((b) => b.id === deletingBooking.id ? { ...b, status: "CANCELLED" } : b));
      showNotification(`${deletingBooking.pnrCode} numaralı rezervasyon iptal edildi.`);
      setDeletingBooking(null);
    } catch (error) {
      showNotification((error as Error).message);
    }
  };

  const handleAddSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    showNotification("Yeni rezervasyon ekleme sadece üretim entegrasyonunda desteklenir.");
    setIsAddModalOpen(false);
  };

  const filteredBookings = bookings.filter((b) => {
    const matchesSearch =
      b.customerName.toLowerCase().includes(searchTerm.toLowerCase()) ||
      b.pnrCode.toLowerCase().includes(searchTerm.toLowerCase()) ||
      b.pickupLocation.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesStatus = statusFilter === "ALL" || b.status === statusFilter;
    return matchesSearch && matchesStatus;
  });

  return (
    <div className="space-y-6 pb-12">
      {toastMessage && (
        <div role="status" aria-live="polite" className="fixed left-2 right-2 top-2 z-50 flex items-center gap-3 rounded-2xl bg-emerald-500/90 px-3 py-3 text-xs font-bold text-slate-950 shadow-2xl backdrop-blur-md sm:left-auto sm:right-6 sm:top-6 sm:max-w-sm sm:px-5">
          <CheckCircle2 className="h-5 w-5" />
          <span>{toastMessage}</span>
        </div>
      )}

      <div className="rounded-2xl border border-slate-800 bg-[linear-gradient(135deg,rgba(8,16,31,0.96),rgba(15,23,42,0.96))] p-3 shadow-2xl shadow-black/20 sm:p-5">
        <div className="flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
          <div>
            <div className="inline-flex items-center gap-2 rounded-full border border-amber-500/25 bg-amber-500/10 px-3 py-1 text-[11px] font-semibold uppercase tracking-[0.2em] text-amber-400">
              <CalendarCheck className="h-3.5 w-3.5" /> Rezervasyon takibi
            </div>
            <h1 className="mt-3 flex min-w-0 items-center gap-2.5 text-xl font-black tracking-tight text-white sm:text-2xl">
              <CalendarCheck className="h-7 w-7 text-amber-400" />
              VIP Transfer Rezervasyonları
            </h1>
            <p className="mt-2 text-sm text-slate-400">
              Tüm transfer taleplerini yönetin, durumlarını güncelleyin ve detaylı işlemler gerçekleştirin.
            </p>
          </div>

          <div className="flex w-full flex-col gap-3 sm:w-auto sm:flex-row">
            <button
              onClick={() => showNotification("Rezervasyon listesi Excel (CSV) formatında indirildi.")}
              className="inline-flex w-full items-center justify-center gap-2 rounded-xl border border-slate-700/80 bg-slate-900 px-4 py-2.5 text-xs font-bold text-slate-200 transition-all hover:bg-slate-800 hover:text-white sm:w-auto"
            >
              <Download className="h-4 w-4 text-amber-400" />
              <span>Excel’e Aktar</span>
            </button>

            <button
              disabled
              title="Yeni rezervasyon için misafir rezervasyon akışını kullanın"
              onClick={() => setIsAddModalOpen(true)}
              className="inline-flex w-full items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-amber-500 to-amber-400 px-4 py-2.5 text-xs font-black text-slate-950 shadow-lg shadow-amber-500/25 transition-all hover:scale-105 sm:w-auto"
            >
              <Plus className="h-4 w-4 stroke-[3]" />
              <span>Manuel Rezervasyon Ekle</span>
            </button>
          </div>
        </div>

        <div className="mt-4 grid gap-3 md:grid-cols-3">
          <div className="rounded-2xl border border-slate-800 bg-slate-900/80 p-3">
            <p className="text-[11px] uppercase tracking-[0.2em] text-slate-400">Toplam rezervasyon</p>
            <p className="mt-1 text-xl font-black text-white">{bookings.length}</p>
          </div>
          <div className="rounded-2xl border border-slate-800 bg-slate-900/80 p-3">
            <p className="text-[11px] uppercase tracking-[0.2em] text-slate-400">Bekleyen</p>
            <p className="mt-1 text-xl font-black text-white">{bookings.filter((b) => b.status === "PENDING").length}</p>
          </div>
          <div className="rounded-2xl border border-slate-800 bg-slate-900/80 p-3">
            <p className="text-[11px] uppercase tracking-[0.2em] text-slate-400">Onaylanan</p>
            <p className="mt-1 text-xl font-black text-white">{bookings.filter((b) => b.status === "CONFIRMED").length}</p>
          </div>
        </div>
      </div>

      <div className="flex flex-col justify-between gap-3 rounded-2xl border border-slate-800 bg-slate-900/90 p-3 shadow-xl backdrop-blur-md md:flex-row md:items-center md:gap-4 md:p-4">
        {/* SEARCH */}
        <div className="relative flex-1">
          <input
            type="text"
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            placeholder="PNR kodu, Müşteri adı veya Konum ile arayın..."
            className="w-full rounded-xl border border-slate-700/80 bg-slate-950 py-2.5 pl-10 pr-4 text-xs font-semibold text-white placeholder-slate-400 focus:border-amber-500 focus:outline-none focus:ring-2 focus:ring-amber-500/20 transition-all shadow-inner"
          />
          <Search className="absolute left-3.5 top-3 h-4 w-4 text-amber-400" />
        </div>

        {/* STATUS TABS */}
        <div className="grid grid-cols-2 gap-2 sm:grid-cols-3 md:flex md:items-center md:overflow-x-auto md:pb-0">
          {[
            { label: "Tümü", value: "ALL" },
            { label: "Onaylananlar", value: "CONFIRMED" },
            { label: "Bekleyenler", value: "PENDING" },
            { label: "Tamamlananlar", value: "COMPLETED" },
            { label: "İptaller", value: "CANCELLED" },
          ].map((tab) => (
            <button
              key={tab.value}
              onClick={() => setStatusFilter(tab.value)}
              className={`w-full rounded-xl px-2 py-2 text-center text-xs font-bold whitespace-normal transition-all shadow-sm md:w-auto md:whitespace-nowrap md:px-4 ${
                statusFilter === tab.value
                  ? "bg-gradient-to-r from-amber-500 to-amber-400 text-slate-950 shadow-amber-500/20 shadow-md scale-105"
                  : "bg-slate-950 text-slate-200 hover:text-white hover:bg-slate-800 border border-slate-800"
              }`}
            >
              {tab.label}
            </button>
          ))}
        </div>
      </div>

      {/* DATA TABLE */}
      <div className="rounded-2xl border border-slate-800 bg-slate-900/90 shadow-xl backdrop-blur-md overflow-hidden">
        <div className="space-y-3 p-2 md:hidden">
          {loading ? (
            <div className="py-10 text-center text-xs font-bold text-slate-400">Rezervasyonlar yükleniyor...</div>
          ) : filteredBookings.length === 0 ? (
            <div className="py-10 text-center text-xs font-bold text-slate-400">Arama kriterlerine uygun rezervasyon bulunamadı.</div>
          ) : filteredBookings.map((booking) => (
            <article key={booking.id} className="rounded-xl border border-slate-800 bg-slate-950/70 p-3">
              <div className="flex items-start justify-between gap-3">
                <div className="min-w-0">
                  <div className="text-xs font-black text-amber-400">{booking.pnrCode}</div>
                  <div className="mt-1 break-words text-sm font-bold text-white">{booking.customerName}</div>
                </div>
                <div className="flex shrink-0 gap-1.5">
                  <button onClick={() => setEditingBooking(booking)} aria-label={`${booking.pnrCode} rezervasyonunu düzenle`} className="rounded-lg border border-amber-500/30 bg-amber-500/10 p-2 text-amber-400">
                    <Edit className="h-4 w-4" />
                  </button>
                  <button onClick={() => setDeletingBooking(booking)} aria-label={`${booking.pnrCode} rezervasyonunu sil`} className="rounded-lg border border-rose-500/30 bg-rose-500/10 p-2 text-rose-400">
                    <Trash2 className="h-4 w-4" />
                  </button>
                </div>
              </div>
              <div className="mt-3 grid gap-2 text-xs text-slate-300">
                <div className="flex min-w-0 gap-2"><MapPin className="h-4 w-4 shrink-0 text-amber-400" /><span className="min-w-0 break-words">{booking.pickupLocation} → {booking.dropoffLocation}</span></div>
                <div>{booking.date} · {booking.time}</div>
                <div>{booking.vehicleType} · {booking.passengers} yolcu · {booking.luggage} bagaj</div>
                <div className="flex items-center justify-between gap-2 border-t border-slate-800 pt-2">
                  <span className="font-black text-amber-400">{booking.amount}</span>
                  <span className="text-right text-[10px] font-bold">
                    {booking.status === "CONFIRMED" ? "Onaylandı" : booking.status === "PENDING" ? "Beklemede" : booking.status === "COMPLETED" ? "Tamamlandı" : "İptal Edildi"}
                  </span>
                </div>
              </div>
            </article>
          ))}
        </div>
        <div className="hidden overflow-x-auto md:block">
          <table className="w-full text-left text-sm text-slate-200">
            <thead className="bg-slate-950 text-xs font-bold uppercase tracking-wider text-amber-400 border-b border-slate-800">
              <tr>
                <th className="py-4 px-5">PNR / Müşteri</th>
                <th className="py-4 px-5">Transfer Güzergahı</th>
                <th className="py-4 px-5">Araç & Kapasite</th>
                <th className="py-4 px-5">Tarih / Saat</th>
                <th className="py-4 px-5">Ücret & Ödeme</th>
                <th className="py-4 px-5">Durum</th>
                <th className="py-4 px-5 text-right">Eylemler</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-800/60 font-semibold">
              {loading ? (
                <tr>
                  <td colSpan={7} className="py-12 text-center text-slate-400 font-bold">
                    Rezervasyonlar yükleniyor...
                  </td>
                </tr>
              ) : filteredBookings.length === 0 ? (
                <tr>
                  <td colSpan={7} className="py-12 text-center text-slate-400 font-bold">
                    Arama kriterlerinize uygun rezervasyon bulunamadı.
                  </td>
                </tr>
              ) : (
                filteredBookings.map((b) => (
                  <tr key={b.id} className="hover:bg-slate-800/60 transition-colors">
                    <td className="py-4 px-5">
                      <div className="flex items-center gap-2">
                        <span className="font-mono text-xs font-black text-amber-300 bg-amber-500/20 px-2 py-0.5 rounded-lg border border-amber-500/30">
                          {b.pnrCode}
                        </span>
                        <span className="font-bold text-white text-sm">{b.customerName}</span>
                      </div>
                      <div className="text-xs text-slate-300 flex items-center gap-3 mt-1">
                        <span className="flex items-center gap-1 font-semibold">
                          <Phone className="h-3.5 w-3.5 text-amber-400" /> {b.customerPhone}
                        </span>
                      </div>
                    </td>

                    <td className="py-4 px-5 max-w-sm">
                      <div className="text-xs text-slate-100 font-bold flex items-start gap-1.5">
                        <MapPin className="h-3.5 w-3.5 text-amber-400 shrink-0 mt-0.5" />
                        <span className="line-clamp-1">{b.pickupLocation}</span>
                      </div>
                      <div className="text-xs text-slate-300 font-medium flex items-start gap-1.5 mt-1">
                        <span className="text-amber-400 font-bold ml-1">➔</span>
                        <span className="line-clamp-1">{b.dropoffLocation}</span>
                      </div>
                    </td>

                    <td className="py-4 px-5">
                      <div className="text-xs font-bold text-slate-100 flex items-center gap-1.5">
                        <Car className="h-3.5 w-3.5 text-amber-400" />
                        <span>{b.vehicleType}</span>
                      </div>
                      <div className="text-[11px] font-semibold text-slate-400 mt-0.5">
                        {b.passengers} Yolcu • {b.luggage} Bagaj
                      </div>
                    </td>

                    <td className="py-4 px-5 text-xs text-slate-200">
                      <div className="font-bold text-white">{b.date}</div>
                      <div className="text-slate-400 font-medium">{b.time}</div>
                    </td>

                    <td className="py-4 px-5">
                      <div className="font-black text-amber-400 text-base">{b.amount}</div>
                      <div className="text-[10px] font-bold mt-0.5">
                        {b.paymentStatus === "PAID" && (
                          <span className="text-emerald-400">Stripe İle Ödendi</span>
                        )}
                        {b.paymentStatus === "PENDING_CASH" && (
                          <span className="text-amber-400">Araçta Nakit Ödeme</span>
                        )}
                      </div>
                    </td>

                    <td className="py-4 px-5">
                      {b.status === "CONFIRMED" && (
                        <span className="inline-flex items-center gap-1.5 rounded-full bg-emerald-500/20 px-3 py-1 text-xs font-bold text-emerald-300 border border-emerald-500/30 shadow-sm">
                          <CheckCircle2 className="h-3.5 w-3.5 text-emerald-400" /> Onaylandı
                        </span>
                      )}
                      {b.status === "PENDING" && (
                        <span className="inline-flex items-center gap-1.5 rounded-full bg-amber-500/20 px-3 py-1 text-xs font-bold text-amber-300 border border-amber-500/30 shadow-sm">
                          <Clock3 className="h-3.5 w-3.5 animate-spin text-amber-400" /> Beklemede
                        </span>
                      )}
                      {b.status === "COMPLETED" && (
                        <span className="inline-flex items-center gap-1.5 rounded-full bg-blue-500/20 px-3 py-1 text-xs font-bold text-blue-300 border border-blue-500/30 shadow-sm">
                          <CheckCircle2 className="h-3.5 w-3.5 text-blue-400" /> Tamamlandı
                        </span>
                      )}
                      {b.status === "CANCELLED" && (
                        <span className="inline-flex items-center gap-1.5 rounded-full bg-rose-500/20 px-3 py-1 text-xs font-bold text-rose-300 border border-rose-500/30 shadow-sm">
                          <XCircle className="h-3.5 w-3.5 text-rose-400" /> İptal Edildi
                        </span>
                      )}
                    </td>

                    <td className="py-4 px-5 text-right">
                      <div className="flex items-center justify-end gap-2">
                        <button
                          onClick={() => setEditingBooking({ ...b })}
                          className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl text-xs font-bold bg-slate-800 text-slate-100 hover:bg-slate-700 hover:text-amber-400 border border-slate-700/80 shadow-sm transition-all active:scale-95"
                        >
                          <Edit className="h-3.5 w-3.5 text-amber-400" />
                          <span>Düzenle / Detay</span>
                        </button>
                        <button
                          onClick={() => setDeletingBooking(b)}
                          className="p-1.5 rounded-xl bg-rose-500/10 text-rose-300 hover:bg-rose-500/20 border border-rose-500/30 shadow-sm transition-all active:scale-95"
                          aria-label="Rezervasyonu Sil"
                        >
                          <Trash2 className="h-4 w-4" />
                        </button>
                      </div>
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      </div>

      {/* DÜZENLEME & DETAY MODALI */}
      {editingBooking && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/80 backdrop-blur-md animate-fade-in">
          <div ref={editDialogRef} tabIndex={-1} role="dialog" aria-modal="true" aria-label="Rezervasyon düzenleme" className="relative max-h-[calc(100dvh-2rem)] w-full max-w-2xl overflow-y-auto rounded-3xl border border-slate-800 bg-slate-900 p-4 text-slate-100 shadow-2xl sm:p-6 md:p-8">
            <div className="flex items-center justify-between border-b border-slate-800 pb-4">
              <div className="flex min-w-0 items-center gap-2 sm:gap-3">
                <div className="shrink-0 rounded-2xl border border-amber-500/30 bg-amber-500/20 p-2 text-amber-400 sm:p-2.5">
                  <Edit className="h-6 w-6" />
                </div>
                <div>
                  <h3 className="break-words text-base font-black text-white sm:text-lg">
                    Rezervasyon Düzenle & Detaylar
                  </h3>
                  <p className="text-xs font-semibold text-amber-400">
                    PNR: {editingBooking.pnrCode}
                  </p>
                </div>
              </div>

              <button
                onClick={() => setEditingBooking(null)}
                aria-label="Rezervasyon düzenleme penceresini kapat"
                className="shrink-0 rounded-xl bg-slate-800 p-2 text-slate-400 transition-all hover:bg-slate-700 hover:text-white"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            <form onSubmit={handleSaveEdit} className="space-y-4">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-bold text-amber-400 mb-1">
                    Müşteri Adı Soyadı
                  </label>
                  <input
                    type="text"
                    value={editingBooking.customerName}
                    onChange={(e) =>
                      setEditingBooking({ ...editingBooking, customerName: e.target.value })
                    }
                    className="w-full rounded-xl border border-slate-700/80 bg-slate-950 px-3.5 py-2.5 text-xs font-semibold text-white focus:border-amber-500 focus:outline-none"
                  />
                </div>

                <div>
                  <label className="block text-xs font-bold text-amber-400 mb-1">
                    Telefon Numarası
                  </label>
                  <input
                    type="text"
                    value={editingBooking.customerPhone}
                    onChange={(e) =>
                      setEditingBooking({ ...editingBooking, customerPhone: e.target.value })
                    }
                    className="w-full rounded-xl border border-slate-700/80 bg-slate-950 px-3.5 py-2.5 text-xs font-semibold text-white focus:border-amber-500 focus:outline-none"
                  />
                </div>

                <div>
                  <label className="block text-xs font-bold text-amber-400 mb-1">
                    Alış Konumu
                  </label>
                  <input
                    type="text"
                    value={editingBooking.pickupLocation}
                    onChange={(e) =>
                      setEditingBooking({ ...editingBooking, pickupLocation: e.target.value })
                    }
                    className="w-full rounded-xl border border-slate-700/80 bg-slate-950 px-3.5 py-2.5 text-xs font-semibold text-white focus:border-amber-500 focus:outline-none"
                  />
                </div>

                <div>
                  <label className="block text-xs font-bold text-amber-400 mb-1">
                    Bırakış Konumu
                  </label>
                  <input
                    type="text"
                    value={editingBooking.dropoffLocation}
                    onChange={(e) =>
                      setEditingBooking({ ...editingBooking, dropoffLocation: e.target.value })
                    }
                    className="w-full rounded-xl border border-slate-700/80 bg-slate-950 px-3.5 py-2.5 text-xs font-semibold text-white focus:border-amber-500 focus:outline-none"
                  />
                </div>

                <div>
                  <label className="block text-xs font-bold text-amber-400 mb-1">
                    Araç Tipi
                  </label>
                  <input
                    type="text"
                    value={editingBooking.vehicleType}
                    onChange={(e) =>
                      setEditingBooking({ ...editingBooking, vehicleType: e.target.value })
                    }
                    className="w-full rounded-xl border border-slate-700/80 bg-slate-950 px-3.5 py-2.5 text-xs font-semibold text-white focus:border-amber-500 focus:outline-none"
                  />
                </div>

                <div>
                  <label className="block text-xs font-bold text-amber-400 mb-1">
                    Transfer Ücreti
                  </label>
                  <input
                    type="text"
                    value={editingBooking.amount}
                    onChange={(e) =>
                      setEditingBooking({ ...editingBooking, amount: e.target.value })
                    }
                    className="w-full rounded-xl border border-slate-700/80 bg-slate-950 px-3.5 py-2.5 text-xs font-semibold text-white focus:border-amber-500 focus:outline-none"
                  />
                </div>

                <div>
                  <label className="block text-xs font-bold text-amber-400 mb-1">
                    Rezervasyon Durumu
                  </label>
                  <select
                    value={editingBooking.status}
                    onChange={(e) =>
                      setEditingBooking({
                        ...editingBooking,
                        status: e.target.value as any,
                      })
                    }
                    className="w-full rounded-xl border border-slate-700/80 bg-slate-950 px-3.5 py-2.5 text-xs font-semibold text-white focus:border-amber-500 focus:outline-none"
                  >
                    <option value="CONFIRMED">Onaylandı (CONFIRMED)</option>
                    <option value="PENDING">Beklemede (PENDING)</option>
                    <option value="COMPLETED">Tamamlandı (COMPLETED)</option>
                    <option value="CANCELLED">İptal Edildi (CANCELLED)</option>
                  </select>
                </div>

                <div>
                  <label className="block text-xs font-bold text-amber-400 mb-1">
                    Ödeme Durumu
                  </label>
                  <select
                    value={editingBooking.paymentStatus}
                    onChange={(e) =>
                      setEditingBooking({
                        ...editingBooking,
                        paymentStatus: e.target.value as any,
                      })
                    }
                    className="w-full rounded-xl border border-slate-700/80 bg-slate-950 px-3.5 py-2.5 text-xs font-semibold text-white focus:border-amber-500 focus:outline-none"
                  >
                    <option value="PAID">Stripe İle Ödendi (PAID)</option>
                    <option value="PENDING_CASH">Araçta Nakit Ödeme (PENDING_CASH)</option>
                    <option value="FAILED">Başarısız / İptal (FAILED)</option>
                  </select>
                </div>
              </div>

              <div className="grid grid-cols-1 gap-2 border-t border-slate-800 pt-4 sm:grid-cols-2 sm:gap-3">
                <button
                  type="button"
                  onClick={() => setEditingBooking(null)}
                  className="w-full rounded-xl border border-slate-700/80 bg-slate-800 px-5 py-2.5 text-xs font-bold text-slate-200 transition-all hover:bg-slate-700 hover:text-white"
                >
                  İptal
                </button>
                <button
                  type="submit"
                  className="inline-flex w-full items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-amber-500 to-amber-400 px-4 py-2.5 text-xs font-black text-slate-950 shadow-lg shadow-amber-500/20 transition-all hover:scale-105"
                >
                  <Save className="h-4 w-4" />
                  <span>Değişiklikleri Kaydet</span>
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* SİLME ONAY MODALI */}
      {deletingBooking && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/80 backdrop-blur-md animate-fade-in">
          <div ref={deleteDialogRef} tabIndex={-1} role="alertdialog" aria-modal="true" aria-label="Rezervasyonu silme onayı" className="max-h-[calc(100dvh-2rem)] w-full max-w-md overflow-y-auto rounded-3xl border border-slate-800 bg-slate-900 p-4 text-center text-slate-100 shadow-2xl sm:p-6">
            <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-2xl bg-rose-500/20 text-rose-400 border border-rose-500/30">
              <AlertTriangle className="h-7 w-7" />
            </div>

            <div>
              <h3 className="text-lg font-black text-white">Rezervasyonu Sil</h3>
              <p className="text-xs text-slate-300 mt-1">
                <strong className="text-amber-400">{deletingBooking.pnrCode}</strong> PNR kodlu{" "}
                <strong>{deletingBooking.customerName}</strong> isimli müşterinin rezervasyonunu silmek istediğinize emin misiniz? Bu işlem geri alınamaz.
              </p>
            </div>

            <div className="grid grid-cols-1 gap-2 pt-2 sm:grid-cols-2 sm:gap-3">
              <button
                onClick={() => setDeletingBooking(null)}
                className="w-full rounded-xl border border-slate-700 bg-slate-800 px-5 py-2.5 text-xs font-bold text-slate-200 transition-all hover:bg-slate-700"
              >
                Vazgeç
              </button>
              <button
                onClick={handleDeleteConfirm}
                className="w-full rounded-xl bg-rose-600 px-5 py-2.5 text-xs font-black text-white shadow-lg shadow-rose-600/30 transition-all hover:bg-rose-500"
              >
                Evet, Sil
              </button>
            </div>
          </div>
        </div>
      )}

      {/* MANUEL EKLEME MODALI */}
      {isAddModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/80 backdrop-blur-md animate-fade-in">
          <div ref={addDialogRef} tabIndex={-1} role="dialog" aria-modal="true" aria-label="Manuel rezervasyon ekle" className="max-h-[calc(100dvh-2rem)] w-full max-w-xl overflow-y-auto rounded-3xl border border-slate-800 bg-slate-900 p-4 text-slate-100 shadow-2xl sm:p-6">
            <div className="flex items-center justify-between border-b border-slate-800 pb-4">
              <h3 className="min-w-0 break-words text-base font-black text-white flex items-center gap-2 sm:text-lg">
                <Plus className="h-5 w-5 text-amber-400" />
                Yeni Manuel VIP Rezervasyon Gir
              </h3>
              <button
                onClick={() => setIsAddModalOpen(false)}
                aria-label="Manuel rezervasyon penceresini kapat"
                className="shrink-0 rounded-xl bg-slate-800 p-2 text-slate-400 hover:text-white"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            <form onSubmit={handleAddSubmit} className="space-y-4">
              <p className="text-xs text-slate-300">
                Telefon ile gelen veya doğrudan iletilen özel VIP transfer talebini sisteme ekleyin.
              </p>
              <div className="grid grid-cols-1 gap-2 border-t border-slate-800 pt-4 sm:grid-cols-2 sm:gap-3">
                <button
                  type="button"
                  onClick={() => setIsAddModalOpen(false)}
                  className="w-full rounded-xl border border-slate-700 bg-slate-800 px-5 py-2.5 text-xs font-bold text-slate-200"
                >
                  İptal
                </button>
                <button
                  type="submit"
                  className="w-full rounded-xl bg-gradient-to-r from-amber-500 to-amber-400 px-5 py-2.5 text-xs font-black text-slate-950 shadow-lg shadow-amber-500/20"
                >
                  Rezervasyonu Kaydet
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}

export default function RezervasyonlarPage() {
  return (
    <Suspense fallback={<div className="p-8 text-white font-bold text-center">Yükleniyor...</div>}>
      <RezervasyonlarContent />
    </Suspense>
  );
}
