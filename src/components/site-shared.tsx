/* Shared words, links and the closing footer for every KSJID page (server-rendered). */

export const MAIN_ACTION = "Ajukan uji coba";
export const MAIL = "mailto:uji-coba@ksjid.example?subject=Uji%20coba%20KSJID";

export const ARROW = (
  <svg className="m-arrow" viewBox="0 0 12 12" aria-hidden="true">
    <path className="m-arrow__stem" d="M1 6h8" />
    <path className="m-arrow__head" d="M4.5 2.5 8 6l-3.5 3.5" />
  </svg>
);

export const PAGES = [
  { href: "/modul/", label: "Modul 3D" },
  { href: "/cara-kerja/", label: "Cara kerja" },
  { href: "/teknis/", label: "Data & spesifikasi" },
];

export function SiteFooter() {
  return (
    <footer className="footer closing" id="contact" aria-labelledby="close-h">
      <div className="wrap">
        <div className="closing__cta close--type">
          <div className="section-head">
            <h2 id="close-h">Ajukan uji coba KSJID</h2>
            <p>Untuk bank sampah, koperasi dan dapur umum yang ingin mencoba prototipe pada 2027. Tim membalas lewat email.</p>
          </div>
          <a className="btn btn--primary btn--xl btn--wide" href={MAIL}>
            {MAIN_ACTION}
            {ARROW}
          </a>
        </div>
        <div className="closing__links">
          <div className="grid">
            <div className="span-4 stack-4">
              <a className="nav__logo" href="/">
                KSJID
              </a>
              <p className="footer__lede">Kotak setor jelantah yang menguji mutu minyak sebelum dibayar, memisahkan oplosan, dan mencatat setiap setoran di blockchain.</p>
            </div>
            <div className="span-2 start-7 footer__col">
              <h3>Produk</h3>
              <ul>
                <li>
                  <a href="/">Beranda</a>
                </li>
                <li>
                  <a href="/modul/">Modul 3D</a>
                </li>
              </ul>
            </div>
            <div className="span-2 footer__col">
              <h3>Setoran</h3>
              <ul>
                <li>
                  <a href="/cara-kerja/">Cara kerja</a>
                </li>
                <li>
                  <a href="/cara-kerja/#tolak">Tangki tolak</a>
                </li>
              </ul>
            </div>
            <div className="span-2 footer__col">
              <h3>Data</h3>
              <ul>
                <li>
                  <a href="/teknis/">Catatan setoran</a>
                </li>
                <li>
                  <a href="/teknis/#spesifikasi">Spesifikasi</a>
                </li>
              </ul>
            </div>
          </div>
          <div className="footer__legal">
            <span>© Sukiharjo 2026</span>
          </div>
        </div>
      </div>
    </footer>
  );
}
