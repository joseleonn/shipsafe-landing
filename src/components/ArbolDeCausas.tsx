"use client";

import { useMemo, useState } from "react";

/**
 * Generador de árbol de causas (26/11/2026).
 * Método: INSST, NTP 274. Se parte de la lesión o el daño (hecho 1) y cada
 * hecho lista sus antecedentes. Un antecedente = cadena; dos o más =
 * conjunción; un hecho que es antecedente de varios = disyunción (se dibuja
 * una vez y en los otros lugares aparece como referencia). Sin antecedentes =
 * causa primaria. Todo queda en memoria: no se guarda ni se envía nada.
 */

type Hecho = { id: number; texto: string; antecedentes: number[] };

const EJEMPLO: Hecho[] = [
  { id: 1, texto: "Corte en la mano izquierda del operario", antecedentes: [2, 3] },
  { id: 2, texto: "La amoladora se usó sin la guarda colocada", antecedentes: [4, 5] },
  { id: 3, texto: "El operario sostenía la pieza con la mano, cerca del disco", antecedentes: [6] },
  { id: 4, texto: "La guarda estaba rota desde la semana anterior", antecedentes: [7] },
  { id: 5, texto: "No había otra amoladora con guarda en el sector", antecedentes: [] },
  { id: 6, texto: "El puesto no tenía morsa para sujetar la pieza", antecedentes: [] },
  { id: 7, texto: "El preuso de herramientas no incluía la guarda", antecedentes: [] },
];

const VACIO: Hecho[] = [{ id: 1, texto: "", antecedentes: [] }];

const box: React.CSSProperties = {
  border: "1px solid var(--line-2)",
  borderRadius: "var(--r-sm)",
  padding: "8px 10px",
  background: "var(--surface)",
  fontSize: "13.5px",
  lineHeight: 1.35,
  width: "150px",
  textAlign: "left",
};

type NodoArbol = { id: number; ref: boolean; hijos: NodoArbol[] };

/** Arma el árbol desde el hecho 1. Un hecho ya dibujado aparece como referencia (evita ciclos y repeticiones). */
function construir(id: number, mapa: Map<number, Hecho>, vistos: Set<number>): NodoArbol | null {
  const h = mapa.get(id);
  if (!h) return null;
  if (vistos.has(id)) return { id, ref: true, hijos: [] };
  vistos.add(id);
  const hijos = h.antecedentes
    .filter((a) => mapa.has(a) && a !== id)
    .map((a) => construir(a, mapa, vistos))
    .filter((n): n is NodoArbol => Boolean(n));
  return { id, ref: false, hijos };
}

function Nodo({
  nodo,
  mapa,
  usosComoAntecedente,
}: {
  nodo: NodoArbol;
  mapa: Map<number, Hecho>;
  usosComoAntecedente: Map<number, number>;
}) {
  const { id, hijos } = nodo;
  const h = mapa.get(id)!;
  if (nodo.ref) {
    return (
      <div style={{ ...box, borderStyle: "dashed", color: "var(--muted)" }}>
        Ver hecho {id}
      </div>
    );
  }
  const primaria = hijos.length === 0;
  const etiqueta = hijos.length === 1 ? "Cadena" : "Conjunción";
  const disyuncion = (usosComoAntecedente.get(id) ?? 0) > 1;
  return (
    <div style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: "8px" }}>
      <div
        style={{
          ...box,
          borderColor: id === 1 ? "var(--accent)" : primaria ? "var(--text-2)" : "var(--line-2)",
          borderWidth: id === 1 || primaria ? 2 : 1,
        }}
      >
        <div style={{ fontSize: "12px", color: "var(--muted)", marginBottom: "2px" }}>
          Hecho {id}
          {disyuncion ? " · disyunción" : ""}
        </div>
        {h.texto || <span style={{ color: "var(--muted)" }}>(sin texto)</span>}
        {primaria && id !== 1 ? (
          <div style={{ fontSize: "12px", fontWeight: 600, marginTop: "4px" }}>Causa primaria</div>
        ) : null}
      </div>
      {hijos.length > 0 ? (
        <>
          <div style={{ fontSize: "12px", color: "var(--muted)" }}>▲ {etiqueta}</div>
          <div style={{ display: "flex", gap: "10px", alignItems: "flex-start" }}>
            {hijos.map((n) => (
              <Nodo key={n.id} nodo={n} mapa={mapa} usosComoAntecedente={usosComoAntecedente} />
            ))}
          </div>
        </>
      ) : null}
    </div>
  );
}

export default function ArbolDeCausas() {
  const [hechos, setHechos] = useState<Hecho[]>(EJEMPLO);

  const mapa = useMemo(() => new Map(hechos.map((h) => [h.id, h])), [hechos]);
  const usos = useMemo(() => {
    const m = new Map<number, number>();
    hechos.forEach((h) => h.antecedentes.forEach((a) => m.set(a, (m.get(a) ?? 0) + 1)));
    return m;
  }, [hechos]);
  const arbol = useMemo(() => construir(1, mapa, new Set()), [mapa]);
  const sueltos = hechos.filter((h) => h.id !== 1 && !usos.has(h.id) && h.texto.trim());

  const cambiar = (id: number, campo: "texto" | "antecedentes", valor: string) =>
    setHechos((hs) =>
      hs.map((h) =>
        h.id !== id
          ? h
          : campo === "texto"
            ? { ...h, texto: valor }
            : {
                ...h,
                antecedentes: [
                  ...new Set(
                    valor
                      .split(/[,\s]+/)
                      .map((x) => parseInt(x, 10))
                      .filter((n) => Number.isFinite(n) && n !== id),
                  ),
                ],
              },
      ),
    );

  const agregar = () =>
    setHechos((hs) => [...hs, { id: Math.max(0, ...hs.map((h) => h.id)) + 1, texto: "", antecedentes: [] }]);
  const quitar = (id: number) =>
    setHechos((hs) =>
      hs.filter((h) => h.id !== id).map((h) => ({ ...h, antecedentes: h.antecedentes.filter((a) => a !== id) })),
    );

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
      <p style={{ marginTop: 0, fontSize: "14px", color: "var(--text-2)" }}>
        El hecho 1 es la lesión o el daño. En cada hecho, escribe en «Antecedentes» los números de los
        hechos que lo explican, separados por coma. El árbol se arma solo. No se guarda ni se envía nada.
      </p>
      <div style={{ display: "flex", gap: "8px", flexWrap: "wrap", marginBottom: "12px" }}>
        <button type="button" className="btn btn-secondary" onClick={() => setHechos(EJEMPLO)}>
          Cargar el ejemplo
        </button>
        <button type="button" className="btn btn-secondary" onClick={() => setHechos(VACIO)}>
          Empezar de cero
        </button>
      </div>

      <div style={{ display: "grid", gap: "8px" }}>
        {hechos.map((h) => (
          <div
            key={h.id}
            style={{ display: "grid", gridTemplateColumns: "22px 1fr 76px 24px", gap: "6px", alignItems: "center" }}
          >
            <span style={{ fontSize: "13px", fontWeight: 600 }}>{h.id}</span>
            <input
              aria-label={`Hecho ${h.id}`}
              value={h.texto}
              placeholder={h.id === 1 ? "Lesión o daño" : "Hecho comprobado"}
              onChange={(e) => cambiar(h.id, "texto", e.target.value)}
              style={{ minWidth: 0, padding: "8px", fontSize: "14px", borderRadius: "var(--r-sm)", border: "1px solid var(--line-2)", background: "var(--surface)", color: "var(--text)" }}
            />
            <input
              aria-label={`Antecedentes del hecho ${h.id}`}
              defaultValue={h.antecedentes.join(", ")}
              key={`${h.id}-${h.antecedentes.join(",")}`}
              placeholder="Ej.: 2, 3"
              onBlur={(e) => cambiar(h.id, "antecedentes", e.target.value)}
              style={{ minWidth: 0, padding: "8px", fontSize: "14px", borderRadius: "var(--r-sm)", border: "1px solid var(--line-2)", background: "var(--surface)", color: "var(--text)" }}
            />
            {h.id === 1 ? (
              <span />
            ) : (
              <button
                type="button"
                aria-label={`Quitar hecho ${h.id}`}
                onClick={() => quitar(h.id)}
                style={{ border: "none", background: "none", cursor: "pointer", color: "var(--muted)", fontSize: "18px" }}
              >
                ×
              </button>
            )}
          </div>
        ))}
      </div>
      <button type="button" className="btn btn-secondary" style={{ marginTop: "10px" }} onClick={agregar}>
        Agregar hecho
      </button>

      <div style={{ overflowX: "auto", marginTop: "20px", padding: "12px 0", borderTop: "1px solid var(--line)" }}>
        <div style={{ display: "flex", width: "max-content", margin: "0 auto", padding: "0 8px" }}>
          {arbol ? <Nodo nodo={arbol} mapa={mapa} usosComoAntecedente={usos} /> : null}
        </div>
      </div>
      {sueltos.length > 0 ? (
        <p style={{ fontSize: "13px", color: "var(--muted)", marginBottom: 0 }}>
          Sin conectar al árbol: {sueltos.map((h) => `hecho ${h.id}`).join(", ")}. Agrega su número como
          antecedente de otro hecho, o quítalo si no explica el accidente.
        </p>
      ) : null}
    </div>
  );
}
