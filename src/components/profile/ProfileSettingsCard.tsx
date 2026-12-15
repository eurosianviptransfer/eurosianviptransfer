/* eslint-disable @next/next/no-img-element */
"use client";

import { useEffect, useState } from "react";
import { useSession } from "next-auth/react";
import { useLocale } from "@/components/LanguageProvider";
import { getAdminCopy } from "@/lib/admin-copy";
import { locales, type Locale } from "@/lib/i18n";
import { setTheme, type Theme } from "@/lib/theme";
import Image from "next/image";

interface ProfileData {
  id: string;
  name: string;
  email: string | null;
  phone: string | null;
  role: string;
  supplierName: string | null;
  profileImageUrl: string | null;
  preferredTheme: string | null;
  preferredLocale: string | null;
  bio: string | null;
}

interface ProfileFormState {
  name: string;
  email: string;
  supplierName: string;
  bio: string;
  currentPassword: string;
  newPassword: string;
  theme: Theme;
  localeValue: Locale;
}

function normalizeLocale(value: string | null | undefined): Locale {
  if (typeof value !== "string") return "tr";
  const trimmed = value.trim().toLowerCase();
  if ((locales as readonly string[]).includes(trimmed)) return trimmed as Locale;
  const base = trimmed.split("-")[0];
  if ((locales as readonly string[]).includes(base)) return base as Locale;
  return "tr";
}

export function ProfileSettingsCard() {
  const { update } = useSession();
  const { locale, setLocale } = useLocale();
  const copy = getAdminCopy(locale);
  const [profile, setProfile] = useState<ProfileData | null>(null);
  const initialFormState: ProfileFormState = { name: "", email: "", supplierName: "", bio: "", currentPassword: "", newPassword: "", theme: "dark", localeValue: locale as Locale };
  const [formState, setFormState] = useState<ProfileFormState>(initialFormState);
  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState<string | null>(null);

  async function fetchProfile() {
    const response = await fetch("/api/profile");
    if (!response.ok) return;
    const data = (await response.json()) as ProfileData;
    setProfile(data);
    const nextLocale = normalizeLocale(data.preferredLocale ?? locale);
    setFormState({
      name: data.name ?? "",
      email: data.email ?? "",
      supplierName: data.supplierName ?? "",
      bio: data.bio ?? "",
      currentPassword: "",
      newPassword: "",
      theme: (data.preferredTheme === "light" ? "light" : "dark"),
      localeValue: nextLocale,
    } satisfies ProfileFormState);
    setLocale(nextLocale);
  }

  /* eslint-disable react-hooks/exhaustive-deps */
  useEffect(() => {
    // eslint-disable-next-line react-hooks/set-state-in-effect
    void fetchProfile();
  }, []);
  /* eslint-enable react-hooks/exhaustive-deps */

  async function saveProfile(event: React.FormEvent) {
    event.preventDefault();
    setLoading(true);
    setMessage(null);

    const response = await fetch("/api/profile", {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        name: formState.name,
        email: formState.email,
        supplierName: formState.supplierName,
        bio: formState.bio,
        preferredTheme: formState.theme,
        preferredLocale: formState.localeValue,
        currentPassword: formState.currentPassword,
        newPassword: formState.newPassword,
      }),
    });

    const data = await response.json().catch(() => ({}));
    setLoading(false);
    if (!response.ok) {
      setMessage(data.error ?? copy.profile.messages.saveError);
      return;
    }

    setProfile((current) => current ? { ...current, ...data } : data);
    setTheme(formState.theme);
    setLocale(normalizeLocale(formState.localeValue));
    await update?.();
    setMessage(copy.profile.messages.success);
  }

  async function handleImageUpload(event: React.ChangeEvent<HTMLInputElement>) {
    const file = event.target.files?.[0];
    if (!file) return;

    const reader = new FileReader();
    reader.onload = async () => {
      const result = reader.result as string | null;
      if (!result) return;
      const response = await fetch("/api/profile", {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ profileImageData: result }),
      });
      const data = await response.json().catch(() => ({}));
      if (!response.ok) {
        setMessage(data.error ?? copy.profile.messages.imageError);
        return;
      }
      setProfile((current) => current ? { ...current, profileImageUrl: data.profileImageUrl ?? current.profileImageUrl } : current);
      setMessage(copy.profile.messages.imageSuccess);
    };
    reader.readAsDataURL(file);
  }

  if (!profile) return null;

  return (
    <section className="ev-card" style={{ marginTop: 24 }}>
      <div className="ev-card-row" style={{ alignItems: "center" }}>
        <div>
          <div className="ev-eyebrow">{copy.profile.title}</div>
          <h2 className="ev-h1" style={{ fontSize: 24, marginTop: 6 }}>{copy.profile.title}</h2>
          <p className="ev-muted" style={{ marginTop: 6 }}>{copy.profile.subtitle}</p>
        </div>
        <div className="ev-badge ev-badge--teal">{profile.role === "ADMIN" ? "Admin" : profile.role === "DRIVER" ? "Şoför" : "Karşılamacı"}</div>
      </div>

      <form onSubmit={saveProfile} className="ev-stack" style={{ marginTop: 18 }}>
        <div className="ev-card-row" style={{ gap: 20, alignItems: "center" }}>
          <div style={{ width: 88, height: 88, borderRadius: "50%", overflow: "hidden", background: "var(--panel-soft)", display: "grid", placeItems: "center", border: "1px solid var(--line)" }}>
{profile.profileImageUrl ? <Image src={profile.profileImageUrl} alt="Profil fotoğrafı" width={80} height={80} style={{ width: "100%", height: "100%", objectFit: "cover" }} /> : <span style={{ fontSize: 28 }}>{profile.name?.[0] ?? "U"}</span>}
          </div>
          <label className="ev-btn ev-btn--ghost" style={{ cursor: "pointer" }}>
            {copy.profile.upload}
            <input type="file" accept="image/png,image/jpeg,image/webp" hidden onChange={handleImageUpload} />
          </label>
        </div>

        <div className="ev-field-grid">
          <label className="ev-field">
            <span className="ev-label">{copy.profile.fields.name}</span>
            <input className="ev-input" value={formState.name} onChange={(event) => setFormState((current) => ({ ...current, name: event.target.value }))} />
          </label>
          <label className="ev-field">
            <span className="ev-label">{copy.profile.fields.email}</span>
            <input className="ev-input" type="email" value={formState.email} onChange={(event) => setFormState((current) => ({ ...current, email: event.target.value }))} />
          </label>
          <label className="ev-field">
            <span className="ev-label">{copy.profile.fields.phone}</span>
            <input className="ev-input" value={profile.phone ?? ""} disabled />
          </label>
          <label className="ev-field">
            <span className="ev-label">{copy.profile.fields.supplier}</span>
            <input className="ev-input" value={formState.supplierName} onChange={(event) => setFormState((current) => ({ ...current, supplierName: event.target.value }))} />
          </label>
          <label className="ev-field ev-field--full">
            <span className="ev-label">{copy.profile.fields.bio}</span>
            <textarea className="ev-input" rows={3} value={formState.bio} onChange={(event) => setFormState((current) => ({ ...current, bio: event.target.value }))} />
          </label>
        </div>

        <div className="ev-field-grid">
          <label className="ev-field">
            <span className="ev-label">{copy.profile.fields.theme}</span>
            <select className="ev-select" value={formState.theme} onChange={(event) => setFormState((current) => ({ ...current, theme: event.target.value as Theme }))}>
              <option value="dark">Dark</option>
              <option value="light">Light</option>
            </select>
          </label>
          <label className="ev-field">
            <span className="ev-label">{copy.profile.fields.language}</span>
            <select className="ev-select" value={formState.localeValue} onChange={(event) => setFormState((current) => ({ ...current, localeValue: normalizeLocale(event.target.value) }))}>
              <option value="tr">Türkçe</option>
              <option value="en">English</option>
              <option value="de">Deutsch</option>
            </select>
          </label>
        </div>

        <div className="ev-field-grid">
          <label className="ev-field">
            <span className="ev-label">{copy.profile.fields.currentPassword}</span>
            <input className="ev-input" type="password" value={formState.currentPassword} onChange={(event) => setFormState((current) => ({ ...current, currentPassword: event.target.value }))} />
          </label>
          <label className="ev-field">
            <span className="ev-label">{copy.profile.fields.newPassword}</span>
            <input className="ev-input" type="password" value={formState.newPassword} onChange={(event) => setFormState((current) => ({ ...current, newPassword: event.target.value }))} />
          </label>
        </div>

        {message && <div className="ev-empty" style={{ textAlign: "left" }}>{message}</div>}
        <button className="ev-btn" type="submit" disabled={loading}>{loading ? copy.profile.loading : copy.profile.submit}</button>
      </form>
    </section>
  );
}
