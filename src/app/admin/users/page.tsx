"use client";

import React, { useEffect, useState } from "react";
import { Users, Plus, ShieldCheck, Mail, KeyRound, CheckCircle2 } from "lucide-react";

interface AdminUser {
  id: string;
  name: string;
  email: string;
  role: "SUPER_ADMIN" | "DISPATCHER" | "CONTENT_MANAGER";
  createdAt: string;
  status: "ACTIVE" | "INACTIVE";
}

export default function UsersPage() {
  const [users, setUsers] = useState<AdminUser[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetch("/api/admin/users")
      .then((response) => response.json())
      .then((data) => {
        const items = Array.isArray(data.users) ? data.users : [];
        setUsers(items.map((item: any) => ({
          id: item.id,
          name: item.name,
          email: item.email ?? "",
          role: "SUPER_ADMIN" as const,
          createdAt: new Date(item.createdAt).toLocaleDateString("tr-TR"),
          status: item.active ? "ACTIVE" as const : "INACTIVE" as const,
        })));
      })
      .catch(() => setUsers([]))
      .finally(() => setLoading(false));
  }, []);

  return (
    <div className="space-y-6 pb-12">
      <div className="rounded-2xl border border-slate-800 bg-[linear-gradient(135deg,rgba(8,16,31,0.96),rgba(15,23,42,0.96))] p-3 shadow-2xl shadow-black/20 sm:p-5">
        <div className="flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
          <div>
            <div className="inline-flex items-center gap-2 rounded-full border border-amber-500/25 bg-amber-500/10 px-3 py-1 text-[11px] font-semibold uppercase tracking-[0.2em] text-amber-400">
              <ShieldCheck className="h-3.5 w-3.5" /> Erişim yönetimi
            </div>
            <h1 className="mt-3 flex min-w-0 items-center gap-2 text-xl font-black tracking-tight text-white sm:gap-2.5 sm:text-2xl">
              <Users className="h-7 w-7 text-amber-400" />
              Yöneticiler & Kullanıcı Yetkileri
            </h1>
            <p className="mt-2 text-sm text-slate-400">
              Admin paneline erişimi olan yöneticileri ve rol yetkilerini düzenleyin.
            </p>
          </div>

          <button disabled className="inline-flex w-full cursor-not-allowed items-center justify-center gap-2 rounded-xl bg-slate-700 px-4 py-2.5 text-xs font-bold text-slate-300 opacity-70 sm:w-auto">
            <Plus className="h-4 w-4 stroke-[3]" />
            <span>Davet akışı yakında</span>
          </button>
        </div>

        <div className="mt-4 grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-3">
          <div className="rounded-2xl border border-slate-800 bg-slate-900/80 p-3">
            <p className="text-[11px] uppercase tracking-[0.2em] text-slate-400">Toplam kullanıcı</p>
            <p className="mt-1 text-xl font-black text-white">{users.length}</p>
          </div>
          <div className="rounded-2xl border border-slate-800 bg-slate-900/80 p-3">
            <p className="text-[11px] uppercase tracking-[0.2em] text-slate-400">Süper admin</p>
            <p className="mt-1 text-xl font-black text-white">{users.filter((u) => u.role === "SUPER_ADMIN").length}</p>
          </div>
          <div className="rounded-2xl border border-slate-800 bg-slate-900/80 p-3">
            <p className="text-[11px] uppercase tracking-[0.2em] text-slate-400">Aktif hesap</p>
            <p className="mt-1 text-xl font-black text-white">{users.filter((u) => u.status === "ACTIVE").length}</p>
          </div>
        </div>
      </div>

      <div className="overflow-hidden rounded-2xl border border-slate-800 bg-slate-900/90 shadow-xl backdrop-blur-md">
        <div className="space-y-3 p-3 lg:hidden">
          {users.map((u) => (
            <article key={u.id} className="rounded-xl border border-slate-800 bg-slate-950/70 p-4">
              <div className="flex items-start justify-between gap-3"><div className="min-w-0"><div className="break-words text-sm font-bold text-white">{u.name}</div><div className="mt-1 break-all text-xs text-slate-400">{u.email}</div></div><span className="shrink-0 text-[10px] font-bold text-emerald-400">{u.status}</span></div>
              <div className="mt-3 grid gap-1.5 text-xs text-slate-300"><span>{u.role === "SUPER_ADMIN" ? "Süper Yönetici" : "Operasyon Yöneticisi"}</span><span className="text-slate-400">{u.createdAt}</span></div>
            </article>
          ))}
        </div>
        <div className="hidden overflow-x-auto lg:block">
          <table className="w-full text-left text-sm text-slate-300">
            <thead className="border-b border-slate-800 bg-slate-950 text-xs font-semibold uppercase tracking-wider text-slate-400">
              <tr>
                <th className="px-5 py-4">Yönetici Adı</th>
                <th className="px-5 py-4">E-Posta Adresi</th>
                <th className="px-5 py-4">Erişim Rolü</th>
                <th className="px-5 py-4">Kayıt Tarihi</th>
                <th className="px-5 py-4">Durum</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-800/60 font-medium">
              {loading && (
                <tr><td colSpan={5} className="px-5 py-8 text-center text-slate-400">Yöneticiler yükleniyor…</td></tr>
              )}
              {!loading && users.length === 0 && (
                <tr><td colSpan={5} className="px-5 py-8 text-center text-slate-400">Kayıtlı yönetici bulunamadı.</td></tr>
              )}
              {users.map((u) => (
                <tr key={u.id} className="transition-colors hover:bg-slate-800/40">
                  <td className="flex items-center gap-2 px-5 py-4 font-bold text-white">
                    <div className="flex h-8 w-8 items-center justify-center rounded-lg border border-amber-500/20 bg-amber-500/10 text-xs font-bold text-amber-400">
                      {u.name.substring(0, 2).toUpperCase()}
                    </div>
                    <span>{u.name}</span>
                  </td>
                  <td className="px-5 py-4 text-xs text-slate-300">{u.email}</td>
                  <td className="px-5 py-4">
                    <span className="inline-flex items-center gap-1 rounded-full border border-amber-500/20 bg-amber-500/10 px-2.5 py-1 text-xs font-bold text-amber-400">
                      <ShieldCheck className="h-3.5 w-3.5" />
                      {u.role === "SUPER_ADMIN" ? "Süper Yönetici" : "Operasyon Yöneticisi"}
                    </span>
                  </td>
                  <td className="px-5 py-4 text-xs text-slate-400">{u.createdAt}</td>
                  <td className="px-5 py-4">
                    {u.status === "ACTIVE" ? (
                      <span className="inline-flex items-center gap-1 rounded-full border border-emerald-500/20 bg-emerald-500/10 px-2.5 py-1 text-xs font-bold text-emerald-400">
                        <CheckCircle2 className="h-3.5 w-3.5" /> Aktif
                      </span>
                    ) : (
                      <span className="inline-flex items-center gap-1 rounded-full border border-rose-500/20 bg-rose-500/10 px-2.5 py-1 text-xs font-bold text-rose-400">
                        <KeyRound className="h-3.5 w-3.5" /> Pasif
                      </span>
                    )}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
