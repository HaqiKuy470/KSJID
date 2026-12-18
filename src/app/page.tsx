import type React from "react";
import { ARROW, MAIL, MAIN_ACTION } from "@/components/site-shared";

/* Beranda: the hero and the one statement; the 3D lives on /modul/ only, so this page stays light. */
export default function Home() {
  return (
    <main id="isi">
        {/* HERO: the exterior render as the layer (one light jpg), the words on its calm left side */}
        <section className="hero hero--photo hero--ksjid" style={{ "--ly-pos": "50% 62%", "--ly-pos-phone": "72% 60%" } as React.CSSProperties} data-enter data-calm="left" data-box="none" data-tone="light" aria-labelledby="hero-h">
          <img
            className="hero__bg"
            src="/assets/img/hero-ksjid.jpg"
            alt="KSJID: kios abu-abu dengan layar sentuh, jendela ruang uji dan pita hijau, berdiri di lantai studio"
            fetchPriority="high"
            data-source="client"
            data-subject="eksterior KSJID"
          />
          <div className="wrap">
            <div className="hero-text">
              <div className="hero__text">
                <h1 id="hero-h">Kotak setor jelantah bersensor</h1>
                <p className="hero__lead">
                  KSJID menguji tiap ±1 L jelantah yang disetor. Oplosan masuk tangki tolak; setoran yang lolos tercatat di blockchain.
                </p>
                <div className="btn-row">
                  <a className="btn btn--primary" href={MAIL}>
                    {MAIN_ACTION}
                    {ARROW}
                  </a>
                  <a className="btn btn--secondary" href="/modul/">
                    Lihat isi kotaknya
                  </a>
                </div>
              </div>
              <dl className="hero__facts">
                <div>
                  <dt>Dosis uji</dt>
                  <dd>±1 L per siklus</dd>
                </div>
                <div>
                  <dt>Hasil</dt>
                  <dd>Grade A, B atau tolak</dd>
                </div>
                <div>
                  <dt>Modul fungsi</dt>
                  <dd>8 dalam satu kotak</dd>
                </div>
                <div>
                  <dt>Catatan</dt>
                  <dd>Polygon Amoy</dd>
                </div>
              </dl>
            </div>
          </div>
        </section>

                {/* STATEMENT + moment liquid-type: why the oil is tested, with the dielectric scale */}
        <section className="section statement" id="uji-cepat" aria-labelledby="uji-cepat-h">
          <div className="wrap">
            <div data-moment="liquid-type" className="section-head statement__head">
              <h2 id="uji-cepat-h" className="mo-lt__type">
                Minyak diuji sebelum dibayar
              </h2>
              <p>
                Jelantah biasanya dibeli per liter tanpa ada yang bisa melihat air atau oli bekas yang dicampurkan. KSJID membaca isinya dulu,
                baru menghitung nilainya.
              </p>
            </div>
            <figure className="dk-scale" role="img" aria-label="Skala konstanta dielektrik: minyak goreng sekitar 2 sampai 4, air sekitar 80.">
              <div className="dk-scale__track" aria-hidden="true">
                <span className="dk-scale__band dk-scale__band--oil" />
                <span className="dk-scale__mark dk-scale__mark--water" />
              </div>
              <div className="dk-scale__labels" aria-hidden="true">
                <div className="dk-scale__oil">
                  <span className="dk-scale__fig">2–4</span>
                  <span className="t-label">Minyak goreng</span>
                </div>
                <div className="dk-scale__water">
                  <span className="dk-scale__fig">≈ 80</span>
                  <span className="t-label">Air</span>
                </div>
              </div>
              <p className="dk-scale__axis t-label" aria-hidden="true">
                Konstanta dielektrik, dibaca probe kapasitif di ruang uji
              </p>
            </figure>
          </div>
        </section>

              </main>
  );
}
