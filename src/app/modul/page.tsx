import type { Metadata } from "next";
import type React from "react";
import Explorer from "@/components/Explorer";

export const metadata: Metadata = {
  title: "Modul 3D KSJID: delapan fungsi di dalam kotak",
  description: "Bongkar model 3D KSJID per modul fungsi: antarmuka, penerimaan, uji mutu, penimbangan, pemilahan, penampungan, kendali dan catu daya.",
};

export default function ModulPage() {
  return (
    <main id="isi">
        {/* DARK BAND: the exploded model (the client's own 3D model) */}
        <section className="section ground-inverse" id="urai" aria-labelledby="urai-h" style={{ "--hm": 2 } as React.CSSProperties}>
          <div className="wrap">
            <div className="section-head">
              <h1 id="urai-h">
                Delapan modul di dalam KSJID. <span className="muted">Bongkar modelnya, lalu pilih satu modul.</span>
              </h1>
            </div>
            <Explorer />
          </div>
        </section>

              </main>
  );
}
