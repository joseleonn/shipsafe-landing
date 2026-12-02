"use client";

import { useState } from "react";
import { trackEvent } from "@/lib/analytics";
import type { VideoProceso as Video } from "@/lib/videos";

/**
 * Video de proceso arriba de un artículo (02/12/2026). Hasta el clic solo se
 * carga la miniatura, para no pagar el JS de YouTube en Core Web Vitals.
 * El VideoObject va en un script aparte, renderizado en el servidor.
 */
export default function VideoProceso({ video }: { video: Video }) {
  const [play, setPlay] = useState(false);
  const poster = video.poster;
  return (
    <figure style={{ margin: "0 0 28px" }}>
      <div
        style={{
          position: "relative",
          aspectRatio: "2 / 1",
          borderRadius: "var(--r-sm)",
          overflow: "hidden",
          border: "1px solid var(--line-2)",
          background: "#0B1F3B",
        }}
      >
        {play ? (
          <iframe
            src={`https://www.youtube-nocookie.com/embed/${video.youtubeId}?autoplay=1&rel=0`}
            title={video.titulo}
            allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
            allowFullScreen
            style={{ position: "absolute", inset: 0, width: "100%", height: "100%", border: 0 }}
          />
        ) : (
          <button
            type="button"
            onClick={() => {
              trackEvent("video_proceso_play", { section: video.youtubeId });
              setPlay(true);
            }}
            aria-label={`Ver el video: ${video.titulo}`}
            style={{ position: "absolute", inset: 0, width: "100%", height: "100%", border: 0, padding: 0, cursor: "pointer", background: "transparent" }}
          >
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src={poster} alt="" loading="lazy" style={{ width: "100%", height: "100%", objectFit: "cover", display: "block" }} />
            <span
              aria-hidden="true"
              style={{
                position: "absolute",
                left: "50%",
                top: "50%",
                transform: "translate(-50%,-50%)",
                width: "64px",
                height: "64px",
                borderRadius: "50%",
                background: "var(--accent)",
                display: "grid",
                placeItems: "center",
                boxShadow: "0 8px 24px rgba(0,0,0,.3)",
              }}
            >
              <svg width="24" height="24" viewBox="0 0 24 24" fill="#fff">
                <path d="M8 5v14l11-7z" />
              </svg>
            </span>
          </button>
        )}
      </div>
      <figcaption style={{ fontSize: "13.5px", color: "var(--muted)", marginTop: "8px" }}>
        {video.titulo}
      </figcaption>
    </figure>
  );
}
