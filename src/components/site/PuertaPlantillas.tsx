"use client";

import { useEffect, useId, useState, type FormEvent } from "react";
import Icon from "./Icon";
import { useScrollLock } from "./useScrollLock";
import { openDemoModal } from "@/lib/demo-modal";
import { getAttribution } from "@/lib/attribution";
import { trackEvent, EVENTS } from "@/lib/analytics";
import { plantillaDeHref, esMailPersonal, PAISES, type Plantilla } from "@/lib/plantillas";

/**
 * Formulario antes de descargar una plantilla (02/12/2026).
 *
 * Intercepta el clic en cualquier enlace a /recursos/ (páginas propias y
 * artículos del blog que vienen de la base) y pide nombre, mail de la empresa,
 * empresa y país. Al enviar: POST /api/lead con ss_lead_magnet =
 * "plantilla-<nombre>", empieza la descarga y se ofrece agendar media hora.
 *
 * Quien ya dejó sus datos en este navegador descarga directo; igual se registra
 * qué plantilla bajó. El mail personal no se bloquea: se avisa y se marca.
 * Se monta una sola vez, en SiteShell, al lado de DemoModal.
 */

const STORAGE_CONTACTO = "ss_contacto_plantillas";
const STORAGE_REFERENTE = "ss_referente_inicial";

interface Contacto {
  nombre: string;
  email: string;
  empresa: string;
  pais: string;
}

function leerContacto(): Contacto | null {
  try {
    const raw = window.localStorage.getItem(STORAGE_CONTACTO);
    return raw ? (JSON.parse(raw) as Contacto) : null;
  } catch {
    return null;
  }
}

function guardarContacto(c: Contacto) {
  try {
    window.localStorage.setItem(STORAGE_CONTACTO, JSON.stringify(c));
  } catch {
    /* storage bloqueado: la próxima vez vuelve a pedir los datos */
  }
}

/** Origen sin UTM: si la sesión empezó desde un buscador, "google-organico", "bing-organico", etc. */
function origenOrganico(): string | undefined {
  let ref = "";
  try {
    ref = window.sessionStorage.getItem(STORAGE_REFERENTE) ?? "";
  } catch {
    ref = document.referrer;
  }
  if (!ref) return undefined;
  try {
    const host = new URL(ref).hostname;
    const motor = ["google", "bing", "duckduckgo", "yahoo", "ecosia"].find((m) => host.includes(m));
    if (motor) return `${motor}-organico`;
    if (host.includes("chatgpt") || host.includes("openai")) return "chatgpt";
    if (host.includes("perplexity")) return "perplexity";
    return undefined;
  } catch {
    return undefined;
  }
}

function descargar(href: string) {
  const a = document.createElement("a");
  a.href = href;
  a.download = "";
  // Marca para que el interceptor no vuelva a frenar esta descarga.
  a.dataset.ssDirecto = "1";
  document.body.appendChild(a);
  a.click();
  a.remove();
}

function enviarLead(c: Contacto, p: Plantilla, keepalive = false) {
  const attribution: Record<string, string> = { ...(getAttribution() as Record<string, string>) };
  if (!attribution.utm_source) {
    const org = origenOrganico();
    if (org) attribution.utm_source = org;
  }
  return fetch("/api/lead", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    keepalive,
    body: JSON.stringify({
      ...c,
      tipo: "plantilla",
      leadMagnet: p.id,
      attribution,
      sourceUrl: window.location.href,
    }),
  });
}

export default function PuertaPlantillas() {
  const [plantilla, setPlantilla] = useState<Plantilla | null>(null);
  const [estado, setEstado] = useState<"form" | "enviando" | "listo">("form");
  const [error, setError] = useState<string | null>(null);
  const [email, setEmail] = useState("");
  const id = useId();
  const open = plantilla !== null;

  useScrollLock(open);

  useEffect(() => {
    try {
      if (!window.sessionStorage.getItem(STORAGE_REFERENTE)) {
        window.sessionStorage.setItem(STORAGE_REFERENTE, document.referrer || "directo");
      }
    } catch {
      /* noop */
    }

    const onClick = (e: MouseEvent) => {
      if (e.defaultPrevented || e.button !== 0 || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
      const a = (e.target as HTMLElement | null)?.closest?.("a");
      const href = a?.getAttribute("href");
      if (!href || a?.dataset.ssDirecto === "1") return;
      const p = plantillaDeHref(href);
      if (!p) return;
      e.preventDefault();
      trackEvent("plantilla_click", { section: p.id });

      const guardado = leerContacto();
      if (guardado) {
        // Ya dejó sus datos: descarga directa y se registra qué plantilla bajó.
        enviarLead(guardado, p, true).catch(() => {});
        trackEvent(EVENTS.GENERATE_LEAD, { source: "plantilla", section: p.id, repetido: 1 });
        descargar(p.href);
        return;
      }
      setError(null);
      setEstado("form");
      setPlantilla(p);
    };
    document.addEventListener("click", onClick, true);
    return () => document.removeEventListener("click", onClick, true);
  }, []);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setPlantilla(null);
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open]);

  if (!plantilla) return null;

  const cerrar = () => setPlantilla(null);
  const personal = email.includes("@") && esMailPersonal(email);

  async function onSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    if (!plantilla) return;
    const datos = Object.fromEntries(new FormData(e.currentTarget).entries()) as Record<string, string>;
    const c: Contacto = {
      nombre: (datos.nombre ?? "").trim(),
      email: (datos.email ?? "").trim(),
      empresa: (datos.empresa ?? "").trim(),
      pais: datos.pais ?? "",
    };
    if (!c.nombre || !c.email || !c.empresa || !c.pais) {
      setError("Completa los cuatro datos para descargar.");
      return;
    }
    setError(null);
    setEstado("enviando");
    try {
      const res = await enviarLead(c, plantilla);
      const body = (await res.json().catch(() => ({}))) as { ok?: boolean; error?: string };
      if (!res.ok || !body.ok) {
        setError(body.error === "email_invalido" ? "Revisa el mail, parece que tiene un error." : "No pudimos registrar los datos. Prueba de nuevo en un momento.");
        setEstado("form");
        return;
      }
    } catch {
      setError("Se cortó la conexión. Prueba de nuevo.");
      setEstado("form");
      return;
    }
    guardarContacto(c);
    trackEvent(EVENTS.GENERATE_LEAD, {
      source: "plantilla",
      section: plantilla.id,
      email_corporativo: esMailPersonal(c.email) ? 0 : 1,
    });
    descargar(plantilla.href);
    setEstado("listo");
  }

  return (
    <div className="dm-backdrop" onClick={cerrar}>
      <div className="dm" role="dialog" aria-modal="true" aria-labelledby={`${id}-t`} onClick={(e) => e.stopPropagation()}>
        <button type="button" className="dm-close" aria-label="Cerrar" onClick={cerrar}>
          <Icon name="x" />
        </button>

        {estado === "listo" ? (
          <div className="ok" role="status">
            <div className="ic"><Icon name="check" /></div>
            <b id={`${id}-t`}>La descarga empezó</b>
            <p>
              Si no empezó,{" "}
              <a href={plantilla.href} download data-ss-directo="1">
                descárgala acá
              </a>
              .
            </p>
            <p>
              Si la planilla se completa en varias sedes, obras o frentes: en media hora te mostramos
              cómo se carga desde el celular escaneando un QR y cómo cada problema queda con
              responsable y fecha.
            </p>
            <button
              type="button"
              className="btn btn-primary"
              onClick={() => {
                const seccion = plantilla.id;
                setPlantilla(null);
                openDemoModal(seccion);
              }}
            >
              Agenda media hora
            </button>
          </div>
        ) : (
          <>
            <div className="panel-head">
              <b id={`${id}-t`}>Descarga la plantilla</b>
              <span>{plantilla.nombre}</span>
            </div>
            <p className="dm-lede">Deja tus datos y la descarga empieza al instante.</p>
            <form className="lead" onSubmit={onSubmit} noValidate>
              <div className="field">
                <label htmlFor={`${id}-n`}>Nombre</label>
                <input id={`${id}-n`} name="nombre" type="text" autoComplete="name" placeholder="Tu nombre" required autoFocus />
              </div>
              <div className="field">
                <label htmlFor={`${id}-e`}>Mail de la empresa</label>
                <input
                  id={`${id}-e`}
                  name="email"
                  type="email"
                  autoComplete="email"
                  placeholder="nombre@empresa.com"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                />
                {personal ? (
                  <small style={{ color: "var(--muted)", fontSize: "13px" }}>
                    Si tienes un mail de la empresa, úsalo. Si no, puedes seguir con este.
                  </small>
                ) : null}
              </div>
              <div className="field">
                <label htmlFor={`${id}-c`}>Empresa</label>
                <input id={`${id}-c`} name="empresa" type="text" autoComplete="organization" placeholder="Nombre de la empresa" required />
              </div>
              <div className="field">
                <label htmlFor={`${id}-p`}>País</label>
                <select id={`${id}-p`} name="pais" required defaultValue="">
                  <option value="" disabled>Elige el país</option>
                  {PAISES.map((p) => (
                    <option key={p.value} value={p.value}>{p.label}</option>
                  ))}
                </select>
              </div>
              {error ? <p role="alert" style={{ color: "var(--danger)", fontSize: "14px", margin: "0 0 10px" }}>{error}</p> : null}
              <button className="btn btn-primary btn-lg" type="submit" disabled={estado === "enviando"}>
                {estado === "enviando" ? "Enviando…" : "Descargar"}
              </button>
              <p className="fine">
                Usamos estos datos para escribirte sobre SHIPSAFE. Ver la{" "}
                <a href="/politica-privacidad">política de privacidad</a>.
              </p>
            </form>
          </>
        )}
      </div>
    </div>
  );
}
