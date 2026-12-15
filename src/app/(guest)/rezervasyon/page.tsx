"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import { useRouter } from "next/navigation";
import { AddressAutocomplete, type PlaceSelection } from "@/components/AddressAutocomplete";
import { DestinationSearch } from "@/components/booking/DestinationSearch";
import { quotePrice } from "@/lib/pricing/engine";
import { airports, type AirportCode } from "@/lib/airports";
import { useLocale } from "@/components/LanguageProvider";
import { getBookingCopy } from "@/lib/guest-copy";
import { inferRegionName } from "@/lib/search/infer-region";

interface PricingRule {
  regionName: string;
  km: number;
  basePriceSmall: number;
  basePriceLarge: number;
}

function toDatetimeLocal(value: Date) {
  const offset = value.getTimezoneOffset();
  const local = new Date(value.getTime() - offset * 60_000);
  return local.toISOString().slice(0, 16);
}

export default function RezervasyonPage() {
  const router = useRouter();
  const { locale, t } = useLocale();
  const copy = getBookingCopy(locale);
  const googleMapsEnabled = Boolean(process.env.NEXT_PUBLIC_GOOGLE_MAPS_API_KEY?.trim());
  const [place, setPlace] = useState<PlaceSelection | null>(null);
  const [originAirport, setOriginAirport] = useState<AirportCode>("AYT");
  const [pricingRules, setPricingRules] = useState<PricingRule[]>([]);
  const [selectedRegionName, setSelectedRegionName] = useState("");
  const [destinationText, setDestinationText] = useState("");
  const [quote, setQuote] = useState<{ total: number; isEstimate: boolean; note?: string; km?: number; regionName?: string } | null>(null);
  const [vehicleSize, setVehicleSize] = useState<"SMALL" | "LARGE">("SMALL");
  const [hasReturnLeg, setHasReturnLeg] = useState(false);
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [email, setEmail] = useState("");
  const [passengers, setPassengers] = useState(2);
  const [scheduledAt, setScheduledAt] = useState("");
  const [flightNumber, setFlightNumber] = useState("");
  const [paymentMethod, setPaymentMethod] = useState<"PAY_IN_VEHICLE" | "PAY_NOW_CARD">("PAY_IN_VEHICLE");
  const [loadingQuote, setLoadingQuote] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [formError, setFormError] = useState("");
  const idempotencyKeyRef = useRef<string | null>(null);

  useEffect(() => {
    const timer = window.setTimeout(() => {
      setScheduledAt((current) => current || toDatetimeLocal(new Date(Date.now() + 60 * 60 * 1000)));
    }, 0);
    return () => window.clearTimeout(timer);
  }, []);

  useEffect(() => {
    const params = new URLSearchParams(window.location.search);
    const airport = params.get("airport");
    const destination = params.get("destination") || "";
    const date = params.get("date");
    const passengerCount = Number(params.get("passengers"));

    const timer = window.setTimeout(() => {
      if (airports.some((item) => item.code === airport)) setOriginAirport(airport as AirportCode);
      if (destination) setDestinationText(destination);
      if (date) setScheduledAt(`${date}T12:00`);
      if (Number.isInteger(passengerCount) && passengerCount >= 1 && passengerCount <= 6) setPassengers(passengerCount);
    }, 0);
    return () => window.clearTimeout(timer);
  }, []);

  useEffect(() => {
    if (googleMapsEnabled) return;
    let cancelled = false;

    fetch("/api/pricing-rules")
      .then((res) => res.json())
      .then((json) => {
        if (cancelled) return;
        const rules = Array.isArray(json.rules) ? (json.rules as PricingRule[]) : [];
        setPricingRules(rules);
        const queryDestination = new URLSearchParams(window.location.search).get("destination") || "";
        const inferredRegion = inferRegionName(queryDestination, rules.map((rule) => rule.regionName));
        setSelectedRegionName((current) => current || inferredRegion || rules[0]?.regionName || "");
        setDestinationText((current) => current || rules[0]?.regionName || "");
      })
      .catch(() => {
        if (!cancelled) setPricingRules([]);
      });

    return () => {
      cancelled = true;
    };
  }, [googleMapsEnabled]);

  const localQuote = useMemo(() => {
    if (googleMapsEnabled || !selectedRegionName) return null;
    const rule = pricingRules.find((item) => item.regionName === selectedRegionName);
    if (!rule) return null;
    const quoteResult = quotePrice({ rule, vehicleSize, hasReturnLeg });
    return { total: quoteResult.total, isEstimate: false, note: undefined, km: quoteResult.km, regionName: quoteResult.regionName };
  }, [googleMapsEnabled, hasReturnLeg, pricingRules, selectedRegionName, vehicleSize]);
  const displayedQuote = googleMapsEnabled ? quote : localQuote;

  async function fetchQuote(selected: PlaceSelection, size: typeof vehicleSize, returnLeg: boolean, airport: AirportCode = originAirport) {
    setLoadingQuote(true);
    try {
      const res = await fetch("/api/quote", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          destinationLat: selected.lat,
          destinationLng: selected.lng,
          destinationLabel: selected.label,
          originAirport: airport,
          vehicleSize: size,
          hasReturnLeg: returnLeg,
        }),
      });
      const json = await res.json();
      if (!res.ok) throw new Error(json.error);
      setQuote(json);
    } catch (e) {
      setFormError((e as Error).message);
    } finally {
      setLoadingQuote(false);
    }
  }

  async function submit() {
    setFormError("");
    if (!name || !phone || !scheduledAt) return setFormError(copy.required);
    if (googleMapsEnabled && !place) return setFormError(copy.destinationRequired);
    if (!googleMapsEnabled && !selectedRegionName) return setFormError(copy.regionRequired);
    if (!destinationText.trim()) return setFormError(copy.addressRequired);
    setSubmitting(true);
    try {
      idempotencyKeyRef.current ??= crypto.randomUUID();
      const payload = googleMapsEnabled && place
        ? {
            guestName: name,
            guestPhone: phone,
            guestEmail: email,
            destinationText: destinationText || place.label,
            destinationLat: place.lat,
            destinationLng: place.lng,
            originAirport,
            guestLanguage: locale.toUpperCase(),
            vehicleSize,
            passengers,
            flightNumber,
            hasReturnLeg,
            paymentMethod,
            scheduledAt: new Date(scheduledAt).toISOString(),
          }
        : {
            guestName: name,
            guestPhone: phone,
            guestEmail: email,
            originAirport,
            guestLanguage: locale.toUpperCase(),
            destinationText,
            regionName: selectedRegionName,
            vehicleSize,
            passengers,
            flightNumber,
            hasReturnLeg,
            paymentMethod,
            scheduledAt: new Date(scheduledAt).toISOString(),
          };

      const res = await fetch("/api/bookings", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          "Idempotency-Key": idempotencyKeyRef.current,
        },
        body: JSON.stringify(payload),
      });
      const json = await res.json();
      if (!res.ok) throw new Error(json.error);
      if (json.checkoutUrl) {
        window.location.assign(json.checkoutUrl);
        return;
      }
      router.push(`/takip/${json.booking.code}`);
    } catch (e) {
      setFormError((e as Error).message);
    } finally {
      setSubmitting(false);
    }
  }

  return (
    <main className="ev-page">
      <div className="ev-eyebrow">{t.eyebrow}</div>
      <h1 className="ev-h1" style={{ marginBottom: 16 }}>{copy.title}</h1>
      {formError && <div role="alert" className="ev-card" style={{ marginBottom: 16, borderColor: "var(--rose)", color: "var(--rose)" }}>{formError}</div>}

      <div className="ev-card ev-fieldset" style={{ padding: 18, marginBottom: 16 }}>
        <legend>{copy.tripDetails}</legend>
        <div className="ev-field-grid">
          <label className="ev-field">
            <span className="ev-label">{copy.airport}</span>
            <select id="origin-airport" className="ev-select" value={originAirport} onChange={(event) => {
              const nextAirport = event.target.value as AirportCode;
              setOriginAirport(nextAirport);
              if (googleMapsEnabled && place) fetchQuote(place, vehicleSize, hasReturnLeg, nextAirport);
            }}>
              {airports.map((airport) => <option key={airport.code} value={airport.code}>{airport.name} ({airport.code})</option>)}
            </select>
          </label>

          <label className="ev-field">
            <span className="ev-label">{copy.destination}</span>
            {googleMapsEnabled ? (
              <AddressAutocomplete
                originAirport={originAirport}
                onSelect={(p) => {
                  setPlace(p);
                  setDestinationText(p.label);
                  fetchQuote(p, vehicleSize, hasReturnLeg);
                }}
              />
            ) : (
              <>
                <DestinationSearch
                  pricingRules={pricingRules}
                  onPick={({ destinationText: pickedText, regionName }) => {
                    setDestinationText(pickedText);
                    if (regionName) {
                      setSelectedRegionName(regionName);
                    } else if (!selectedRegionName && pricingRules[0]?.regionName) {
                      setSelectedRegionName(pricingRules[0].regionName);
                    }
                  }}
                />
                <div style={{ marginTop: 12 }}>
                  <label className="ev-label">{copy.region}</label>
                  <select
                    className="ev-select"
                    value={selectedRegionName}
                    onChange={(e) => {
                      const regionName = e.target.value;
                      setSelectedRegionName(regionName);
                      setDestinationText(regionName);
                      setPlace(null);
                    }}
                  >
                    <option value="">{pricingRules.length === 0 ? copy.regionLoading : copy.regionChoose}</option>
                    {pricingRules.map((rule) => (
                      <option key={rule.regionName} value={rule.regionName}>
                        {rule.regionName}
                      </option>
                    ))}
                  </select>
                </div>
                <div style={{ marginTop: 12 }}>
                  <label className="ev-label">{copy.selectedAddress}</label>
                  <input
                    className="ev-input"
                    value={destinationText}
                    onChange={(e) => setDestinationText(e.target.value)}
                    placeholder={copy.addressPlaceholder}
                  />
                </div>
              </>
            )}
          </label>
        </div>

        {!googleMapsEnabled && (
          <p style={{ fontSize: 12, color: "var(--text-muted)", marginTop: 4 }}>
            {copy.mapsNote}
          </p>
        )}
      </div>

      <div className="ev-card ev-fieldset" style={{ padding: 18, gap: 12 }}>
        <legend>{copy.guestDetails}</legend>
        <div className="ev-grid-2-cols">
          <label className="ev-field"><span className="ev-label">{copy.name}</span><input id="guest-name" className="ev-input" value={name} onChange={(e) => setName(e.target.value)} required /></label>
          <label className="ev-field"><span className="ev-label">{copy.phone}</span><input id="guest-phone" className="ev-input" type="tel" value={phone} onChange={(e) => setPhone(e.target.value)} required /></label>
          <label className="ev-field"><span className="ev-label">{copy.email}</span><input id="guest-email" className="ev-input" type="email" value={email} onChange={(e) => setEmail(e.target.value)} /></label>
          <label className="ev-field"><span className="ev-label">{copy.passengers}</span><input
            id="passenger-count"
            className="ev-input"
            type="number"
            min={1}
            value={passengers}
            onChange={(e) => setPassengers(Number.isFinite(e.currentTarget.valueAsNumber) ? e.currentTarget.valueAsNumber : 1)}
          /></label>
          <label className="ev-field"><span className="ev-label">{copy.dateTime}</span><input id="scheduled-at" className="ev-input" type="datetime-local" value={scheduledAt} onChange={(e) => setScheduledAt(e.target.value)} required /></label>
          <label className="ev-field"><span className="ev-label">{copy.flight}</span><input id="flight-number" className="ev-input" value={flightNumber} onChange={(e) => setFlightNumber(e.target.value)} /></label>
          <label className="ev-field"><span className="ev-label">{copy.vehicleType}</span><select
            id="vehicle-size"
            className="ev-select"
            value={vehicleSize}
            onChange={(e) => {
              const size = e.target.value as typeof vehicleSize;
              setVehicleSize(size);
              if (googleMapsEnabled && place) fetchQuote(place, size, hasReturnLeg);
            }}
          >
            <option value="SMALL">{copy.vehicleSmall}</option>
            <option value="LARGE">{copy.vehicleLarge}</option>
          </select></label>
        </div>

        <label className="ev-card" style={{ display: "flex", alignItems: "center", gap: 8, marginTop: 2, cursor: "pointer", padding: 12 }}>
          <input
            type="checkbox"
            checked={hasReturnLeg}
            onChange={(e) => {
              setHasReturnLeg(e.target.checked);
              if (googleMapsEnabled && place) fetchQuote(place, vehicleSize, e.target.checked);
            }}
          />
          <span style={{ fontSize: 14, color: "var(--text-muted)" }}>{copy.returnTrip}</span>
        </label>

        <div className="ev-card ev-fieldset" style={{ padding: 18, gap: 12 }}>
          <legend>{copy.paymentMethodLabel}</legend>
          <div className="ev-flex-row-stack">
            <button
              type="button"
              aria-pressed={paymentMethod === "PAY_IN_VEHICLE"}
              className={`ev-btn ev-btn--ghost ${paymentMethod === "PAY_IN_VEHICLE" ? "ev-btn--ghost-active" : ""}`}
              onClick={() => setPaymentMethod("PAY_IN_VEHICLE")}
            >
              {copy.payVehicle}
            </button>
            <button
              type="button"
              aria-pressed={paymentMethod === "PAY_NOW_CARD"}
              className={`ev-btn ev-btn--ghost ${paymentMethod === "PAY_NOW_CARD" ? "ev-btn--ghost-active" : ""}`}
              onClick={() => setPaymentMethod("PAY_NOW_CARD")}
            >
              {copy.payCard}
            </button>
          </div>
        </div>

        <div className="ev-card ev-summary-stack" style={{ padding: 14, marginTop: 4 }}>
          <div>
            <div style={{ fontSize: 12, color: "var(--text-muted)", fontWeight: 600 }}>{copy.summaryTitle}</div>
            <div style={{ fontSize: 12, color: "var(--text-muted)" }}>{copy.paymentMethodLabel}</div>
            <div className="ev-price">{paymentMethod === "PAY_IN_VEHICLE" ? copy.payVehicle : copy.payCard}</div>
            <div style={{ fontSize: 12, color: "var(--text-muted)", marginTop: 6 }}>{copy.total}</div>
            <div className="ev-price">{loadingQuote ? "…" : displayedQuote ? `€${displayedQuote.total}` : "—"}</div>
            {displayedQuote?.km !== undefined && (
              <div style={{ fontSize: 11, color: "var(--text-muted)" }}>
                {displayedQuote.regionName ? `${displayedQuote.regionName} · ` : ""}
                {displayedQuote.km} km
              </div>
            )}
            {displayedQuote?.isEstimate && <div style={{ fontSize: 11, color: "var(--text-muted)" }}>{displayedQuote.note}</div>}
          </div>
          <button type="button" className="ev-btn" onClick={submit} disabled={submitting}>
            {submitting ? "…" : copy.confirm}
          </button>
        </div>
      </div>
    </main>
  );
}
