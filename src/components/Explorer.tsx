"use client";

import dynamic from "next/dynamic";
import { useCallback, useEffect, useState } from "react";
import { MODULES, MODULE_BY_KEY, type ModuleKey } from "@/data/modules";

const Scene = dynamic(() => import("./Scene"), { ssr: false });

/** The exploded view of KSJID: the 3D frame on eight columns, the module list or one module's page on four. */
export default function Explorer() {
  const [exploded, setExploded] = useState(false);
  const [selected, setSelected] = useState<ModuleKey | null>(null);
  const [hovered, setHovered] = useState<ModuleKey | null>(null);

  const explode = useCallback(() => setExploded(true), []);
  const assemble = useCallback(() => {
    setSelected(null);
    setExploded(false);
  }, []);
  const select = useCallback((key: ModuleKey) => {
    setExploded(true);
    setSelected((cur) => (cur === key ? null : key));
  }, []);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key !== "Escape") return;
      if (selected) setSelected(null);
      else if (exploded) assemble();
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [selected, exploded, assemble]);

  const current = selected ? MODULE_BY_KEY[selected] : null;
  const idx = current ? MODULES.indexOf(current) : -1;
  const step = (d: number) => setSelected(MODULES[(idx + d + MODULES.length) % MODULES.length].key);

  return (
    <div className="xp grid" data-state={exploded ? "exploded" : "assembled"}>
      <div className="xp__view span-8" aria-label="Model 3D KSJID. Seret untuk memutar.">
        <Scene
          exploded={exploded}
          selected={selected}
          hovered={hovered}
          onHover={setHovered}
          onSelect={select}
          onExplode={explode}
        />
        <div className="xp__tools">
          {exploded ? (
            <button type="button" className="btn btn--secondary" onClick={assemble}>
              Rakit kembali
            </button>
          ) : (
            <button type="button" className="btn btn--secondary" onClick={explode}>
              Bongkar per modul
            </button>
          )}
        </div>
      </div>

      <div className="xp__panel span-4" aria-live="polite">
        {!current && (
          <ol className="xp__list">
            {MODULES.map((m) => (
              <li key={m.key}>
                <button
                  type="button"
                  className={`xp__row ${hovered === m.key ? "is-hot" : ""}`}
                  onClick={() => select(m.key)}
                  onPointerEnter={() => setHovered(m.key)}
                  onPointerLeave={() => setHovered(null)}
                  onFocus={() => setHovered(m.key)}
                  onBlur={() => setHovered(null)}
                >
                  <span className="xp__num">{m.no}</span>
                  <span className="xp__name">{m.name}</span>
                  <span className="xp__short">{m.short}</span>
                </button>
              </li>
            ))}
          </ol>
        )}

        {current && (
          <article className="xp__detail" key={current.key}>
            <button type="button" className="link xp__back" onClick={() => setSelected(null)}>
              Semua modul
            </button>
            <h3>
              <span className="xp__num">{current.no}</span>
              {current.name}
            </h3>
            <p className="xp__role">{current.role}</p>
            <dl className="xp__facts">
              {current.facts.map((f) => (
                <div key={f.label}>
                  <dt>{f.label}</dt>
                  <dd>{f.value}</dd>
                </div>
              ))}
            </dl>
            <ol className="xp__steps">
              {current.steps.map((s, i) => (
                <li key={i}>{s}</li>
              ))}
            </ol>
            <p className="xp__parts">{current.parts.join(" · ")}</p>
            <div className="xp__pager">
              <button type="button" className="link" onClick={() => step(-1)}>
                Modul sebelumnya
              </button>
              <button type="button" className="link" onClick={() => step(1)}>
                Modul berikutnya
              </button>
            </div>
          </article>
        )}
      </div>
    </div>
  );
}
