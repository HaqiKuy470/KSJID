import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Data dan spesifikasi KSJID",
  description: "Isi catatan setoran KSJID yang ditandatangani ATECC608 dan dicatat di Polygon Amoy, beserta ukuran, tangki, kendali dan daya prototipe.",
};

const LEDGER_DIAGRAM = {
  layout: "timeline",
  alt: "Satu setoran dipindai, diuji, ditandatangani chip ATECC608, dikirim lewat WiFi dan tercatat di Polygon Amoy.",
  steps: [
    { label: "Setor", sub: "09:41", icon: "ui:qr-code" },
    { label: "Diuji", sub: "09:42", icon: "ui:activity" },
    { label: "Ditandatangani", sub: "ATECC608", icon: "ui:shield-check" },
    { label: "Dikirim", sub: "WiFi", icon: "ui:wifi" },
    { label: "Tercatat", sub: "Polygon Amoy", icon: "ui:link" },
  ],
};

export default function TeknisPage() {
  return (
    <main id="isi">
        {/* CATATAN: the signed record and its path to the chain, on the surface ground */}
        <section className="section ground-surface" id="catatan" aria-labelledby="catatan-h">
          <div className="wrap">
            <div className="section-head">
              <h1 id="catatan-h">
                Setiap setoran ditandatangani mesinnya. <span className="muted">Data yang dikirim dari laptop lain ditolak kontraknya.</span>
              </h1>
            </div>
            <div className="grid">
              <article className="card card--row card--open span-6">
                <h3>Mencatat tujuh isian per setoran</h3>
                <p>ID penyetor disimpan sebagai hash; nama dan nomor HP tidak pernah masuk blockchain.</p>
                <div className="panel">
                  <pre className="ledger" aria-label="Contoh isi satu catatan setoran">
                    <code>
                      {`{
  "kotak":        "KSJID-01",
  "waktu":        "2027-03-14T09:42:07+07:00",
  "penyetor":     "0x9c41…e07b",
  "volume_ml":    1004,
  "grade":        "A",
  "hash_sensor":  "0x3fa2…91d0",
  "tanda_tangan": "ECDSA P-256 · ATECC608"
}`}
                    </code>
                  </pre>
                </div>
              </article>
              <article className="card card--row card--open span-6">
                <h3>Mengirim ke smart contract</h3>
                <p>Saat WiFi putus, catatan disimpan di microSD dan dikirim ulang begitu sinyal kembali.</p>
                <div className="panel">
                  <div className="dg" data-diagram={JSON.stringify(LEDGER_DIAGRAM)} />
                </div>
              </article>
            </div>
          </div>
        </section>

                {/* SPESIFIKASI: spec rows beside the exterior render (no blueprint: the design stays the team's) */}
        <section className="section" id="spesifikasi" aria-labelledby="spesifikasi-h">
          <div className="wrap">
            <div className="section-head">
              <h2 id="spesifikasi-h">Spesifikasi prototipe</h2>
            </div>
            <div className="grid grid--top">
              <ul className="rows rows--spec span-5">
                <li>
                  <span className="rows__name">Ukuran luar</span>
                  <span className="rows__value">600 × 500 × 1260 mm</span>
                </li>
                <li>
                  <span className="rows__name">Ruang uji</span>
                  <span className="rows__value">kaca Ø120 × 160 mm</span>
                </li>
                <li>
                  <span className="rows__name">Tangki</span>
                  <span className="rows__value">A ±32 L · B ±24 L · tolak ±13 L</span>
                </li>
                <li>
                  <span className="rows__name">Timbangan</span>
                  <span className="rows__value">load cell 5 kg, HX711</span>
                </li>
                <li>
                  <span className="rows__name">Kendali</span>
                  <span className="rows__value">ESP32, ATECC608, FDC1004</span>
                </li>
                <li>
                  <span className="rows__name">Daya</span>
                  <span className="rows__value">220 V AC ke 12 V DC, baterai 12 V</span>
                </li>
                <li>
                  <span className="rows__name">Jaringan</span>
                  <span className="rows__value">WiFi, cadangan microSD</span>
                </li>
              </ul>
              <figure className="frame frame--photo spec__render span-7 start-6">
                <img
                  className="frame__img"
                  src="/assets/img/eksterior.jpg"
                  alt="KSJID tampak luar: kios abu-abu dengan layar sentuh, jendela ruang uji, pita hijau dan pintu servis"
                  loading="lazy"
                  data-source="client"
                  data-subject="eksterior KSJID"
                />
              </figure>
            </div>
          </div>
        </section>
      </main>
  );
}
