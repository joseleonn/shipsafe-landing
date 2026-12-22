"use client";

import { useState } from "react";

/**
 * Calculadora de carga de fuego (22/12/2026). Decreto 351/79, Anexo VII, leído el
 * 22/12 en argentina.gob.ar (normativa/recurso/32030/dto351-1979-anexo7):
 * - 1.2: carga de fuego = peso en madera por unidad de superficie (kg/m²) capaz de
 *   desarrollar una cantidad de calor equivalente; madera patrón con poder
 *   calorífico inferior de 18,41 MJ/kg.
 * - Tabla 2.1: riesgo 1 explosivo, 2 inflamable, 3 muy combustible, 4 combustible,
 *   5 poco combustible, 6 incombustible, 7 refractario.
 * - 4.1, Tabla 1: potencial extintor mínimo clase A (riesgos 3, 4 y 5).
 * - 4.2, Tabla 2: potencial extintor mínimo clase B (riesgos 2 y 3).
 * Los cuadros 2.2.1 y 2.2.2 de resistencia al fuego no se usan: el texto publicado
 * no dice a qué ventilación corresponde cada uno.
 * Los poderes caloríficos los carga el usuario: el Anexo VII no trae una tabla.
 */

type Fila = { material: string; kg: string; pc: string };

const MADERA = 18.41;

const RANGOS = ["Hasta 15 kg/m²", "16 a 30 kg/m²", "31 a 60 kg/m²", "61 a 100 kg/m²", "Más de 100 kg/m²"];
const rango = (q: number) => (q <= 15 ? 0 : q <= 30 ? 1 : q <= 60 ? 2 : q <= 100 ? 3 : 4);

const CLASE_A: Record<number, string[]> = {
  3: ["1 A", "2 A", "3 A", "6 A", "A determinar en cada caso"],
  4: ["1 A", "1 A", "2 A", "4 A", "A determinar en cada caso"],
  5: ["1 A", "1 A", "1 A", "3 A", "A determinar en cada caso"],
};
const CLASE_B: Record<number, string[]> = {
  2: ["6 B", "8 B", "10 B", "20 B", "A determinar en cada caso"],
  3: ["4 B", "6 B", "8 B", "10 B", "A determinar en cada caso"],
};

const RIESGOS: Record<number, string> = {
  1: "Riesgo 1: explosivo",
  2: "Riesgo 2: inflamable",
  3: "Riesgo 3: muy combustible",
  4: "Riesgo 4: combustible",
  5: "Riesgo 5: poco combustible",
  6: "Riesgo 6: incombustible",
  7: "Riesgo 7: refractario",
};

const num = (s: string) => {
  const n = Number(String(s).replace(",", "."));
  return Number.isFinite(n) && n > 0 ? n : 0;
};
const fmt = (n: number) => n.toLocaleString("es-AR", { maximumFractionDigits: 2 });

const campo = {
  width: "100%",
  minWidth: 0,
  padding: "10px 12px",
  border: "1px solid var(--line-2)",
  borderRadius: "var(--r-sm)",
  background: "var(--surface)",
  font: "inherit",
  fontSize: "15px",
} as const;

const caja = {
  background: "var(--surface)",
  border: "1px solid var(--line)",
  borderRadius: "var(--r-sm)",
  padding: "12px 14px",
} as const;

export default function CalculadoraCargaFuego() {
  const [filas, setFilas] = useState<Fila[]>([
    { material: "Madera", kg: "", pc: "18,41" },
    { material: "", kg: "", pc: "" },
  ]);
  const [superficie, setSuperficie] = useState("");
  const [riesgo, setRiesgo] = useState(4);

  const calor = filas.reduce((t, f) => t + num(f.kg) * num(f.pc), 0);
  const s = num(superficie);
  const q = s > 0 && calor > 0 ? calor / (MADERA * s) : null;
  const r = q === null ? null : rango(q);
  const a = r === null ? null : CLASE_A[riesgo]?.[r] ?? null;
  const b = r === null ? null : CLASE_B[riesgo]?.[r] ?? null;

  const set = (i: number, k: keyof Fila, val: string) =>
    setFilas(filas.map((f, j) => (j === i ? { ...f, [k]: val } : f)));

  return (
    <div
      style={{
        border: "1px solid var(--line-2)",
        borderRadius: "var(--r-card)",
        padding: "20px",
        margin: "24px 0",
        background: "var(--surface-2)",
      }}
    >
      <div className="field">
        <label htmlFor="cf-sup">Superficie del sector de incendio (m²)</label>
        <input
          id="cf-sup"
          type="number"
          inputMode="decimal"
          min={0}
          value={superficie}
          onChange={(e) => setSuperficie(e.target.value)}
        />
      </div>
      <div className="field">
        <label htmlFor="cf-riesgo">Riesgo del sector (Tabla 2.1)</label>
        <select id="cf-riesgo" value={riesgo} onChange={(e) => setRiesgo(Number(e.target.value))}>
          {Object.entries(RIESGOS).map(([k, t]) => (
            <option key={k} value={k}>
              {t}
            </option>
          ))}
        </select>
      </div>

      <p style={{ fontSize: "14px", margin: "12px 0 6px" }}>
        Materiales del sector: peso en kg y poder calorífico inferior en MJ/kg.
      </p>
      {filas.map((f, i) => (
        <div
          key={i}
          style={{ display: "grid", gridTemplateColumns: "minmax(0,2fr) minmax(0,1fr) minmax(0,1fr)", gap: "8px", marginBottom: "8px" }}
        >
          <input
            aria-label={`Material ${i + 1}`}
            placeholder="Material"
            style={campo}
            value={f.material}
            onChange={(e) => set(i, "material", e.target.value)}
          />
          <input
            aria-label={`Peso del material ${i + 1} en kg`}
            placeholder="kg"
            style={campo}
            inputMode="decimal"
            value={f.kg}
            onChange={(e) => set(i, "kg", e.target.value)}
          />
          <input
            aria-label={`Poder calorífico del material ${i + 1} en MJ/kg`}
            placeholder="MJ/kg"
            style={campo}
            inputMode="decimal"
            value={f.pc}
            onChange={(e) => set(i, "pc", e.target.value)}
          />
        </div>
      ))}
      <button
        type="button"
        onClick={() => setFilas([...filas, { material: "", kg: "", pc: "" }])}
        style={{ fontSize: "14px", padding: "6px 12px", borderRadius: "var(--r-sm)", border: "1px solid var(--line-2)", background: "var(--surface)", cursor: "pointer" }}
      >
        Agregar material
      </button>

      <div style={{ display: "grid", gap: "10px", marginTop: "16px" }}>
        <div style={caja}>
          <div style={{ fontSize: "13.5px", color: "var(--text-2)" }}>Carga de fuego</div>
          <div style={{ fontSize: "22px", fontWeight: 600 }}>{q === null ? "—" : `${fmt(q)} kg/m²`}</div>
          <div style={{ fontSize: "13px", color: "var(--muted)" }}>
            {r === null ? "Equivalente en madera por m²" : `Rango: ${RANGOS[r]}`}
          </div>
        </div>
        <div style={caja}>
          <div style={{ fontSize: "13.5px", color: "var(--text-2)" }}>Potencial extintor mínimo, fuegos clase A (Tabla 1)</div>
          <div style={{ fontSize: "22px", fontWeight: 600 }}>{a ?? "—"}</div>
          <div style={{ fontSize: "13px", color: "var(--muted)" }}>La Tabla 1 trae valores para los riesgos 3, 4 y 5.</div>
        </div>
        <div style={caja}>
          <div style={{ fontSize: "13.5px", color: "var(--text-2)" }}>Potencial extintor mínimo, fuegos clase B (Tabla 2)</div>
          <div style={{ fontSize: "22px", fontWeight: 600 }}>{b ?? "—"}</div>
          <div style={{ fontSize: "13px", color: "var(--muted)" }}>
            La Tabla 2 trae valores para los riesgos 2 y 3, excepto líquidos inflamables con más de 1 m² de superficie.
          </div>
        </div>
      </div>
      <p style={{ fontSize: "13px", color: "var(--muted)", marginTop: "12px" }}>
        Fórmula: suma de peso × poder calorífico de cada material, dividida por 18,41 MJ/kg (madera patrón) y por la
        superficie. Decreto 351/79, Anexo VII, puntos 1.2, 4.1 y 4.2. No se guarda nada de lo que cargues.
      </p>
    </div>
  );
}
