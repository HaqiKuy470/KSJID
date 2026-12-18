import type { Metadata } from "next";
import type React from "react";

export const metadata: Metadata = {
  title: "Cara kerja KSJID: sensor, langkah setor, tangki tolak",
  description: "Tiga sensor membaca satu sampel jelantah, ESP32 memberi grade, dan distributor mengalirkannya ke tangki A, B atau tolak.",
};

const SENSOR_DIAGRAM = {
  layout: "lanes",
  alt: "Satu sampel minyak di ruang uji dibaca tiga sensor sekaligus, lalu ESP32 memutuskan grade-nya.",
  curve: "curve",
  input: { label: "Sampel", icon: "ui:droplet", meta: "±1 L" },
  core: { label: "Ruang uji", icon: "ui:flask-conical" },
  lanes: [
    { label: "Dielektrik", icon: "ui:activity", meta: "FDC1004" },
    { label: "Warna", icon: "ui:palette", meta: "TCS34725" },
    { label: "Suhu", icon: "ui:thermometer", meta: "DS18B20" },
  ],
  output: { label: "Grade", icon: "ui:badge-check", done: true },
};

export default function CaraKerjaPage() {
  return (
    <main id="isi">
        {/* SENSOR: the lanes diagram beside the test chamber close-up */}
        <section className="section" id="sensor" aria-labelledby="sensor-h">
          <div className="wrap">
            <div className="section-head">
              <h1 id="sensor-h">
                Tiga sensor membaca satu sampel. <span className="muted">ESP32 menggabungkannya jadi grade.</span>
              </h1>
            </div>
            <div className="grid">
              <article className="card card--row card--open span-7">
                <h3>Membaca sampel di ruang uji</h3>
                <p>Dielektrik, warna dan suhu dibaca bersamaan, lalu digabung dengan massa jenis dari timbangan.</p>
                <div className="panel">
                  <div className="dg" data-diagram={JSON.stringify(SENSOR_DIAGRAM)} />
                </div>
              </article>
              <article className="card card--row card--open span-5">
                <h3>Menguji di ruang kaca Ø120 mm</h3>
                <p>Kalibrasi awal dibuat untuk minyak sawit; minyak lain perlu dikalibrasi sendiri.</p>
                <div className="panel">
                  <img
                    className="frame__img"
                    src="/assets/img/ruang-uji.jpg"
                    alt="Ruang uji kaca berisi minyak cokelat, probe dielektrik terendam, di atas platform timbangan"
                    loading="lazy"
                    data-source="client"
                    data-subject="ruang uji KSJID"
                  />
                </div>
              </article>
            </div>
          </div>
        </section>

                {/* SIKLUS: tall-small: the kiosk's own screen tall, the steps and the tanks small */}
        <section className="section" id="siklus" aria-labelledby="siklus-h" style={{ "--hm": 2 } as React.CSSProperties}>
          <div className="wrap">
            <div className="grid grid--top siklus">
              <div className="siklus__text span-5 start-8">
                <h2 id="siklus-h">Satu setoran dalam lima langkah</h2>
                <ol className="siklus__steps">
                  <li>Pindai QR akun di layar.</li>
                  <li>Tuang jelantah ke corong; saringan menahan remah gorengan.</li>
                  <li>Katup melepas ±1 L ke ruang uji, diam 10–20 detik.</li>
                  <li>Sensor mengukur dan ESP32 memutuskan grade.</li>
                  <li>Distributor mengalirkan minyak ke tangki A, B atau tolak.</li>
                </ol>
                <figure className="siklus__small frame frame--photo">
                  <img
                    className="frame__img"
                    src="/assets/img/tangki.jpg"
                    alt="Tiga tangki tembus pandang berlabel A, B dan TOLAK di atas baki tetesan"
                    loading="lazy"
                    data-source="client"
                    data-subject="tangki KSJID"
                  />
                </figure>
              </div>
              <div className="siklus__tall span-6 start-1" role="img" aria-label="Layar sentuh KSJID setelah satu setoran: grade A, volume 1,0 liter, massa jenis 0,91 gram per mililiter, suhu 31 derajat.">
                <div className="kscreen" aria-hidden="true">
                  <div className="kscreen__bar">
                    <span>KSJID-01</span>
                    <span>09:42</span>
                  </div>
                  <p className="kscreen__label">Setoran selesai</p>
                  <div className="kscreen__grade">
                    <span className="kscreen__badge">A</span>
                    <span>
                      Grade A
                      <small>Masuk tangki A</small>
                    </span>
                  </div>
                  <dl className="kscreen__rows">
                    <div>
                      <dt>Volume</dt>
                      <dd>1,0 L</dd>
                    </div>
                    <div>
                      <dt>Massa jenis</dt>
                      <dd>0,91 g/mL</dd>
                    </div>
                    <div>
                      <dt>Suhu sampel</dt>
                      <dd>31 °C</dd>
                    </div>
                    <div>
                      <dt>Dielektrik</dt>
                      <dd>3,1</dd>
                    </div>
                  </dl>
                  <p className="kscreen__tx">Ditandatangani ATECC608 · tx 0x7f3a…c21e</p>
                  <span className="kscreen__btn">Setor lagi</span>
                </div>
                <div className="kscreen__leds" aria-hidden="true">
                  <i className="on" />
                  <i />
                  <i />
                </div>
              </div>
            </div>
          </div>
        </section>

                {/* STATEMENT + moment giant-type-pass: the reject tank, the cutaway render passing through the letters */}
        <section
          className="section statement"
          id="tolak"
          aria-labelledby="tolak-h"
          data-moment="giant-type-pass"
          data-moment-opts='{"image": "/assets/img/potongan-dalam.jpg", "travel": 60, "focusY": 70}'
        >
          <div className="wrap">
            <h2 id="tolak-h" className="mo-gt__type">
              Oplosan masuk
              <br />
              tangki tolak
            </h2>
            <div className="mo-gt__row">
              <p>
                Minyak yang gagal uji tetap ditampung, terpisah dari tangki A dan B, dan tidak dibayar. Isi tangki ini diambil pengepul
                sebagai limbah.
              </p>
              <a className="link" href="#siklus">
                Lihat langkah setornya
              </a>
            </div>
          </div>
        </section>

              </main>
  );
}
