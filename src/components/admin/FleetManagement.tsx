"use client";

import { useMemo, useState } from "react";
import { useRouter } from "next/navigation";
import { useLocale } from "@/components/LanguageProvider";
import { getAdminCopy } from "@/lib/admin-copy";

type Vehicle = { id: string; plate: string; model: string; size: "SMALL" | "LARGE"; active: boolean; driverId: string | null; supplierName: string | null; driver: { id: string; name: string } | null };
type Person = { id: string; name: string; phone: string | null; active: boolean; supplierName: string | null; role: "DRIVER" | "GREETER"; vehicle?: { plate: string; model: string; size: "SMALL" | "LARGE" } | null };

async function updateFleet(body: Record<string, unknown>): Promise<any> {
  const res = await fetch("/api/fleet", { method: "PATCH", headers: { "Content-Type": "application/json" }, body: JSON.stringify(body) });
  const json = await res.json();
  if (!res.ok) throw new Error(json.error || "Güncelleme yapılamadı.");
  return json;
}

async function createFleet(body: Record<string, unknown>): Promise<any> {
  const res = await fetch("/api/fleet", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify(body) });
  const json = await res.json();
  if (!res.ok) throw new Error(json.error || "Kayıt oluşturulamadı.");
  return json;
}

function SearchBar({ value, onChange, placeholder }: { value: string; onChange: (value: string) => void; placeholder: string }) {
  return <input className="ev-input" value={value} onChange={(e) => onChange(e.target.value)} placeholder={`⌕  ${placeholder}`} aria-label={placeholder} />;
}

export function FleetManagement({ vehicles, drivers, greeters }: { vehicles: Vehicle[]; drivers: Person[]; greeters: Person[] }) {
  const router = useRouter();
  const { locale } = useLocale();
  const copy = getAdminCopy(locale).fleet;
  const [tab, setTab] = useState<"vehicles" | "drivers" | "greeters">("vehicles");
  const [query, setQuery] = useState("");
  const [status, setStatus] = useState<"all" | "active" | "inactive">("all");
  const [size, setSize] = useState<"all" | "SMALL" | "LARGE">("all");
  const [editing, setEditing] = useState<string | null>(null);
  const [saving, setSaving] = useState<string | null>(null);

  // Şifre Sıfırlama Sonrası Gösterme State'i
  const [resetCredentials, setResetCredentials] = useState<{
    name: string;
    phone: string;
    password: string;
    roleText: string;
  } | null>(null);

  const people = tab === "drivers" ? drivers : greeters;
  const filteredVehicles = useMemo(() => vehicles.filter((v) => {
    const haystack = `${v.plate} ${v.model} ${v.driver?.name || ""}`.toLowerCase();
    return haystack.includes(query.toLowerCase()) && (status === "all" || (status === "active" ? v.active : !v.active)) && (size === "all" || v.size === size);
  }), [vehicles, query, status, size]);

  const filteredPeople = useMemo(() => people.filter((p) => `${p.name} ${p.phone || ""}`.toLowerCase().includes(query.toLowerCase()) && (status === "all" || (status === "active" ? p.active : !p.active))), [people, query, status]);

  async function save(body: Record<string, unknown>, id: string) {
    setSaving(id);
    try { await updateFleet(body); setEditing(null); router.refresh(); } catch (error) { alert((error as Error).message); } finally { setSaving(null); }
  }

  async function handleResetPassword(person: Person) {
    setSaving(person.id);
    try {
      const res = await updateFleet({ action: "reset-password", id: person.id });
      if (res && res.generatedPassword) {
        setResetCredentials({
          name: res.user.name,
          phone: res.user.phone || person.phone || "",
          password: res.generatedPassword,
          roleText: person.role === "GREETER" ? copy.tabGreeters : copy.tabDrivers,
        });
      }
    } catch (error) {
      alert((error as Error).message);
    } finally {
      setSaving(null);
    }
  }

  const copyResetCredentials = () => {
    if (!resetCredentials) return;
    const text = `Eurosian VIP Transfer - ${resetCredentials.roleText} Yeni Giriş Bilgileri:\nAdı: ${resetCredentials.name}\nTelefon: ${resetCredentials.phone}\nŞifre: ${resetCredentials.password}`;
    navigator.clipboard.writeText(text);
    alert(copy.infoCopied);
  };

  return (
    <section id="arac-sofor-yonetimi" className="ev-card" style={{ marginTop: 24 }}>
      <div className="ev-card-row" style={{ alignItems: "center", marginBottom: 18 }}>
        <div><div className="ev-eyebrow">{copy.title}</div><h2 style={{ margin: "5px 0 0", fontSize: 23 }}>{copy.title}</h2></div>
        <div className="ev-kpi-label">{tab === "vehicles" ? filteredVehicles.length : filteredPeople.length} {copy.recordsCount}</div>
      </div>

      <div className="ev-tabs" role="tablist" aria-label="Filo ve ekip sekmeleri">
        {([["vehicles", copy.tabVehicles], ["drivers", copy.tabDrivers], ["greeters", copy.tabGreeters]] as const).map(([key, label]) => (
          <button key={key} role="tab" aria-selected={tab === key} className={`ev-tab ${tab === key ? "ev-tab--active" : ""}`} onClick={() => { setTab(key); setQuery(""); setResetCredentials(null); }}>
            {label}
          </button>
        ))}
      </div>

      <CreatePanel tab={tab} drivers={drivers} copy={copy} onCreated={() => router.refresh()} />

      {/* Şifre Sıfırlama Bilgi Modalı (Açılır Pencere) */}
      {resetCredentials && (
        <div className="ev-card" style={{ marginTop: 14, background: "rgba(14, 42, 52, 0.95)", border: "1px solid rgba(56, 189, 248, 0.4)", textAlign: "center", padding: 20 }}>
          <div style={{ width: 40, height: 40, background: "rgba(34, 197, 94, 0.2)", color: "#22c55e", borderRadius: "50%", display: "flex", alignItems: "center", justifyContent: "center", margin: "0 auto 10px", fontSize: 20, fontWeight: "bold" }}>
            ✓
          </div>
          <h3 style={{ margin: "0 0 5px", fontSize: 18, color: "#fff" }}>{resetCredentials.roleText} Şifresi Sıfırlandı!</h3>
          <p style={{ fontSize: 13, color: "rgba(255,255,255,0.7)", marginBottom: 15 }}>
            {copy.infoCopied}
          </p>

          <div style={{ background: "rgba(0,0,0,0.3)", border: "1px solid rgba(255,255,255,0.1)", padding: 12, borderRadius: 8, textAlign: "left", marginBottom: 15, display: "block", width: "100%", maxWidth: 280, marginInline: "auto", minWidth: 0, overflowWrap: "anywhere" }}>
            <div style={{ fontSize: 12, color: "rgba(255,255,255,0.6)" }}>Ad Soyad: <strong style={{ color: "#fff" }}>{resetCredentials.name}</strong></div>
            <div style={{ fontSize: 12, color: "rgba(255,255,255,0.6)", marginTop: 4 }}>Telefon: <strong style={{ color: "#fff" }}>{resetCredentials.phone}</strong></div>
            <div style={{ fontSize: 12, color: "rgba(255,255,255,0.6)", marginTop: 8 }}>Yeni Şifre:</div>
            <div style={{ fontFamily: "monospace", fontSize: 18, fontWeight: "bold", color: "#38bdf8", background: "rgba(56, 189, 248, 0.1)", padding: "4px 10px", borderRadius: 6, display: "inline-block", marginTop: 4, border: "1px solid rgba(56, 189, 248, 0.3)" }}>
              {resetCredentials.password}
            </div>
          </div>

          <div className="ev-actions" style={{ display: "flex", gap: 8, justifyContent: "center" }}>
            <button className="ev-btn" style={{ background: "#334155", color: "#fff" }} onClick={copyResetCredentials}>
              {copy.copyCredentials}
            </button>
            <button className="ev-btn" onClick={() => setResetCredentials(null)}>
              {copy.close}
            </button>
          </div>
        </div>
      )}

      <div className="ev-field-grid" style={{ marginTop: 14 }}>
        <div className="ev-field"><label className="ev-label" htmlFor="fleet-search">{copy.searchLabel}</label><SearchBar value={query} onChange={setQuery} placeholder={tab === "vehicles" ? copy.placeholderPlate + ", " + copy.labelModel + " veya " + copy.labelDriver : copy.labelFullName + " veya " + copy.labelPhone} /></div>
        <div className="ev-field"><label className="ev-label" htmlFor="fleet-status">{copy.statusLabel}</label><select id="fleet-status" className="ev-select" value={status} onChange={(e) => setStatus(e.target.value as typeof status)}><option value="all">{copy.statusAll}</option><option value="active">{copy.statusActive}</option><option value="inactive">{copy.statusInactive}</option></select></div>
        {tab === "vehicles" && <div className="ev-field"><label className="ev-label" htmlFor="fleet-size">{copy.labelVehicleType}</label><select id="fleet-size" className="ev-select" value={size} onChange={(e) => setSize(e.target.value as typeof size)}><option value="all">{copy.vehicleTypeAll}</option><option value="SMALL">Vito / Transporter</option><option value="LARGE">Sprinter</option></select></div>}
      </div>

      {tab === "vehicles" ? (
        <div className="ev-grid ev-grid--3" style={{ marginTop: 16 }}>
          {filteredVehicles.map((vehicle) => (
            <VehicleCard key={vehicle.id} vehicle={vehicle} drivers={drivers} copy={copy} editing={editing === vehicle.id} saving={saving === vehicle.id} onEdit={() => setEditing(vehicle.id)} onCancel={() => setEditing(null)} onSave={(body) => save({ type: "vehicle", id: vehicle.id, ...body }, vehicle.id)} />
          ))}
        </div>
      ) : (
        <div className="ev-grid ev-grid--3" style={{ marginTop: 16 }}>
          {filteredPeople.map((person) => (
            <PersonCard key={person.id} person={person} copy={copy} editing={editing === person.id} saving={saving === person.id} onEdit={() => setEditing(person.id)} onCancel={() => setEditing(null)} onSave={(body) => save({ type: "user", id: person.id, ...body }, person.id)} onResetPassword={() => handleResetPassword(person)} />
          ))}
        </div>
      )}

      {((tab === "vehicles" && filteredVehicles.length === 0) || (tab !== "vehicles" && filteredPeople.length === 0)) && (
        <div className="ev-empty" style={{ marginTop: 16 }}>{copy.noResults}</div>
      )}
    </section>
  );
}

function CreatePanel({ tab, drivers, copy, onCreated }: { tab: "vehicles" | "drivers" | "greeters"; drivers: Person[]; copy: any; onCreated: () => void }) {
  const [open, setOpen] = useState(false);
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [supplierName, setSupplierName] = useState("");
  const [plate, setPlate] = useState("");
  const [model, setModel] = useState("");
  const [size, setSize] = useState<"SMALL" | "LARGE">("SMALL");
  const [driverId, setDriverId] = useState("");
  const [saving, setSaving] = useState(false);

  const [createdCredentials, setCreatedCredentials] = useState<{
    name: string;
    phone: string;
    password: string;
    roleText: string;
  } | null>(null);

  const isVehicle = tab === "vehicles";

  async function submit() {
    setSaving(true);
    try {
      const role = tab === "drivers" ? "DRIVER" : "GREETER";
      const vehicle = !isVehicle && tab === "drivers" && plate.trim() ? { plate, model, size } : undefined;

      const result = await createFleet(
        isVehicle
          ? { type: "vehicle", plate, model, size, driverId, supplierName }
          : { type: "user", role, name, phone, supplierName, vehicle }
      );

      if (result && result.generatedPassword) {
        setCreatedCredentials({
          name: result.user.name,
          phone: result.user.phone,
          password: result.generatedPassword,
          roleText: role === "GREETER" ? copy.tabGreeters : copy.tabDrivers,
        });
      } else {
        setOpen(false);
      }

      setName(""); setPhone(""); setSupplierName(""); setPlate(""); setModel(""); setDriverId("");
      onCreated();
    } catch (error) {
      alert((error as Error).message);
    } finally {
      setSaving(false);
    }
  }

  const copyToClipboard = () => {
    if (!createdCredentials) return;
    const text = `Eurosian VIP Transfer - ${createdCredentials.roleText} Giriş Bilgileri:\nAdı: ${createdCredentials.name}\nTelefon: ${createdCredentials.phone}\nŞifre: ${createdCredentials.password}`;
    navigator.clipboard.writeText(text);
    alert(copy.infoCopied);
  };

  return (
    <div style={{ marginTop: 14 }}>
      <button className="ev-btn w-full sm:w-auto" onClick={() => { setOpen((value) => !value); setCreatedCredentials(null); }}>
        {open ? copy.closeForm : isVehicle ? copy.addVehicle : tab === "drivers" ? copy.addDriver : copy.addGreeter}
      </button>

      {open && (
        <div className="ev-card" style={{ marginTop: 12, background: "rgba(14, 42, 52, 0.5)" }}>
          {!createdCredentials ? (
            <>
              <div className="ev-eyebrow">{copy.createRecord}</div>
              <div className="ev-field-grid" style={{ marginTop: 10 }}>
                {isVehicle ? (
                  <>
                    <div className="ev-field"><label className="ev-label">{copy.labelPlate}</label><input className="ev-input" value={plate} onChange={(e) => setPlate(e.target.value)} placeholder={copy.placeholderPlate} /></div>
                    <div className="ev-field"><label className="ev-label">{copy.labelModel}</label><input className="ev-input" value={model} onChange={(e) => setModel(e.target.value)} placeholder={copy.placeholderModel} /></div>
                    <div className="ev-field"><label className="ev-label">{copy.labelVehicleType}</label><select className="ev-select" value={size} onChange={(e) => setSize(e.target.value as typeof size)}><option value="SMALL">Vito / Transporter</option><option value="LARGE">Sprinter</option></select></div>
                    <div className="ev-field"><label className="ev-label">{copy.labelDriver}</label><select className="ev-select" value={driverId} onChange={(e) => setDriverId(e.target.value)}><option value="">{copy.driverUnassigned}</option>{drivers.filter((d) => d.active).map((d) => <option key={d.id} value={d.id}>{d.name}</option>)}</select></div>
                  </>
                ) : (
                  <>
                    <div className="ev-field"><label className="ev-label">{copy.labelFullName}</label><input className="ev-input" value={name} onChange={(e) => setName(e.target.value)} placeholder={copy.placeholderName} /></div>
                    <div className="ev-field"><label className="ev-label">{copy.labelPhone}</label><input className="ev-input" value={phone} onChange={(e) => setPhone(e.target.value)} placeholder={copy.placeholderPhone} /></div>
                    {tab === "drivers" && (
                      <>
                        <div className="ev-field"><label className="ev-label">{copy.labelVehiclePlate}</label><input className="ev-input" value={plate} onChange={(e) => setPlate(e.target.value)} placeholder={copy.placeholderPlate} /></div>
                        <div className="ev-field"><label className="ev-label">{copy.labelVehicleModel}</label><input className="ev-input" value={model} onChange={(e) => setModel(e.target.value)} placeholder={copy.placeholderModel} /></div>
                        <div className="ev-field"><label className="ev-label">{copy.labelVehicleType}</label><select className="ev-select" value={size} onChange={(e) => setSize(e.target.value as typeof size)}><option value="SMALL">Vito / Transporter</option><option value="LARGE">Sprinter</option></select></div>
                      </>
                    )}
                  </>
                )}
              </div>
              <div className="ev-actions" style={{ marginTop: 12 }}>
                <button className="ev-btn" disabled={saving} onClick={submit}>
                  {saving ? copy.creating : copy.save}
                </button>
              </div>
            </>
          ) : (
            <div style={{ textAlign: "center", padding: "10px 0" }}>
              <div style={{ width: 40, height: 40, background: "rgba(34, 197, 94, 0.2)", color: "#22c55e", borderRadius: "50%", display: "flex", alignItems: "center", justifyContent: "center", margin: "0 auto 10px", fontSize: 20, fontWeight: "bold" }}>
                ✓
              </div>
              <h3 style={{ margin: "0 0 5px", fontSize: 18, color: "#fff" }}>{createdCredentials.roleText} Başarıyla Eklendi!</h3>
              <p style={{ fontSize: 13, color: "rgba(255,255,255,0.7)", marginBottom: 15 }}>
                {copy.successInfo}
              </p>

              <div style={{ background: "rgba(0,0,0,0.3)", border: "1px solid rgba(255,255,255,0.1)", padding: 12, borderRadius: 8, textAlign: "left", marginBottom: 15 }}>
                <div style={{ fontSize: 12, color: "rgba(255,255,255,0.6)" }}>{copy.labelName} <strong style={{ color: "#fff" }}>{createdCredentials.name}</strong></div>
                <div style={{ fontSize: 12, color: "rgba(255,255,255,0.6)", marginTop: 4 }}>{copy.labelPhone} <strong style={{ color: "#fff" }}>{createdCredentials.phone}</strong></div>
                <div style={{ fontSize: 12, color: "rgba(255,255,255,0.6)", marginTop: 8 }}>{copy.labelPassword}</div>
                <div style={{ fontFamily: "monospace", fontSize: 18, fontWeight: "bold", color: "#38bdf8", background: "rgba(56, 189, 248, 0.1)", padding: "4px 10px", borderRadius: 6, display: "inline-block", marginTop: 4, border: "1px solid rgba(56, 189, 248, 0.3)" }}>
                  {createdCredentials.password}
                </div>
              </div>

              <div className="ev-actions fleet-credential-actions" style={{ display: "flex", gap: 8 }}>
                <button className="ev-btn" style={{ flex: 1, background: "#334155", color: "#fff" }} onClick={copyToClipboard}>
                  {copy.copyCredentials}
                </button>
                <button className="ev-btn" style={{ flex: 1 }} onClick={() => { setOpen(false); setCreatedCredentials(null); }}>
                  {copy.done}
                </button>
              </div>
            </div>
          )}
        </div>
      )}
    </div>
  );
}

function VehicleCard({ vehicle, drivers, copy, editing, saving, onEdit, onCancel, onSave }: { vehicle: Vehicle; drivers: Person[]; copy: any; editing: boolean; saving: boolean; onEdit: () => void; onCancel: () => void; onSave: (body: Record<string, unknown>) => void }) {
  const [plate, setPlate] = useState(vehicle.plate); const [model, setModel] = useState(vehicle.model); const [vehicleSize, setVehicleSize] = useState(vehicle.size); const [driverId, setDriverId] = useState(vehicle.driverId || ""); const [active, setActive] = useState(vehicle.active);
  const activeDrivers = drivers.filter((driver) => driver.active);
  return <article className="ev-card" style={{ padding: 16 }}><div className="ev-card-row"><div><span className={`ev-badge ${vehicle.active ? "ev-badge--teal" : "ev-badge--rose"}`}>{vehicle.active ? copy.active : copy.passive}</span><div style={{ fontSize: 19, fontWeight: 600, marginTop: 10 }}>{vehicle.plate}</div></div><span className="ev-badge ev-badge--blue">{vehicle.size === "SMALL" ? copy.sizeSmall : copy.sizeLarge}</span></div>{editing ? <div className="ev-stack" style={{ marginTop: 14 }}><input className="ev-input" value={plate} onChange={(e) => setPlate(e.target.value)} aria-label={copy.labelPlate} /><input className="ev-input" value={model} onChange={(e) => setModel(e.target.value)} aria-label={copy.labelModel} /><select className="ev-select" value={vehicleSize} onChange={(e) => setVehicleSize(e.target.value as typeof vehicleSize)}><option value="SMALL">Vito / Transporter</option><option value="LARGE">Sprinter</option></select><select className="ev-select" value={driverId} onChange={(e) => setDriverId(e.target.value)}><option value="">{copy.driverUnassigned}</option>{activeDrivers.map((d) => <option key={d.id} value={d.id}>{d.name}</option>)}</select><label className="ev-choice"><input type="checkbox" checked={active} onChange={(e) => setActive(e.target.checked)} /> {copy.activeVehicle}</label><div className="ev-actions"><button className="ev-btn" disabled={saving} onClick={() => onSave({ plate, model, size: vehicleSize, driverId, active })}>{saving ? copy.creating : copy.save}</button><button className="ev-btn ev-btn--ghost" onClick={onCancel}>{copy.cancel}</button></div></div> : <><div className="ev-kpi-label" style={{ marginTop: 10 }}>{vehicle.model}</div><div className="ev-kpi-label">{copy.labelDriver}: {vehicle.driver?.name || copy.unassigned}</div><button className="ev-btn ev-btn--ghost" style={{ width: "100%", marginTop: 14 }} onClick={onEdit}>{copy.edit}</button></>}</article>;
}

function PersonCard({ person, copy, editing, saving, onEdit, onCancel, onSave, onResetPassword }: { person: Person; copy: any; editing: boolean; saving: boolean; onEdit: () => void; onCancel: () => void; onSave: (body: Record<string, unknown>) => void; onResetPassword: () => void }) {
  const [name, setName] = useState(person.name); const [phone, setPhone] = useState(person.phone || ""); const [active, setActive] = useState(person.active);
  return (
    <article className="ev-card" style={{ padding: 16 }}>
      <div className="ev-card-row">
        <div>
          <span className={`ev-badge ${person.active ? "ev-badge--teal" : "ev-badge--rose"}`}>{person.active ? copy.active : copy.passive}</span>
          <div style={{ fontSize: 19, fontWeight: 600, marginTop: 10 }}>{person.name}</div>
        </div>
        <span className="ev-badge ev-badge--blue">{person.role === "DRIVER" ? copy.tabDrivers : copy.tabGreeters}</span>
      </div>

      {editing ? (
        <div className="ev-stack" style={{ marginTop: 14 }}>
          <input className="ev-input" value={name} onChange={(e) => setName(e.target.value)} aria-label={copy.labelFullName} />
          <input className="ev-input" value={phone} onChange={(e) => setPhone(e.target.value)} aria-label={copy.labelPhone} placeholder={copy.placeholderPhone} />
          <label className="ev-choice"><input type="checkbox" checked={active} onChange={(e) => setActive(e.target.checked)} /> {copy.activePersonnel}</label>

          <div className="ev-actions" style={{ display: "flex", flexDirection: "column", gap: 6 }}>
            <div className="flex flex-col gap-2 sm:flex-row">
              <button className="ev-btn w-full sm:flex-1" disabled={saving} onClick={() => onSave({ name, phone, active })}>{saving ? copy.creating : copy.save}</button>
              <button className="ev-btn ev-btn--ghost w-full sm:w-auto" onClick={onCancel}>{copy.cancel}</button>
            </div>
            <button className="ev-btn" style={{ background: "rgba(239, 68, 68, 0.2)", color: "#ef4444", border: "1px solid rgba(239, 68, 68, 0.3)" }} disabled={saving} onClick={onResetPassword}>
              {copy.resetPassword}
            </button>
          </div>
        </div>
      ) : (
        <>
          <div className="ev-kpi-label" style={{ marginTop: 10 }}>{person.phone || copy.phoneNotAdded}</div>
          {person.vehicle && <div className="ev-kpi-label">{copy.vehicle}: {person.vehicle.plate} · {person.vehicle.size === "SMALL" ? copy.sizeSmall : copy.sizeLarge}</div>}
          <button className="ev-btn ev-btn--ghost" style={{ width: "100%", marginTop: 14 }} onClick={onEdit}>{copy.edit}</button>
        </>
      )}
    </article>
  );
}
