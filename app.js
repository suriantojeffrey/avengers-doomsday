/* ============================================
   AVENGERS: DOOMSDAY — KACA DOOM
   Countdown rilis, filter tokoh, scroll reveal
   ============================================ */

// ---------- 1. Hitung mundur menuju rilis (18 Desember 2026) ----------

const TARGET = new Date(2026, 11, 18, 0, 0, 0); // bulan ke-11 = Desember

const cdEls = {
  hari: document.getElementById("cd-hari"),
  jam: document.getElementById("cd-jam"),
  menit: document.getElementById("cd-menit"),
  detik: document.getElementById("cd-detik"),
};
const cdBox = document.getElementById("countdown");
const cdSelesai = document.getElementById("cd-selesai");

function pad(n) {
  return String(n).padStart(2, "0");
}

/** Kembalikan false kalau waktu rilis sudah lewat. */
function tick() {
  const sisa = TARGET.getTime() - Date.now();
  if (sisa <= 0) {
    cdBox.hidden = true;
    cdSelesai.hidden = false;
    return false;
  }
  const totalDetik = Math.floor(sisa / 1000);
  cdEls.hari.textContent = pad(Math.floor(totalDetik / 86400));
  cdEls.jam.textContent = pad(Math.floor((totalDetik % 86400) / 3600));
  cdEls.menit.textContent = pad(Math.floor((totalDetik % 3600) / 60));
  cdEls.detik.textContent = pad(totalDetik % 60);
  return true;
}

if (tick()) {
  const timer = setInterval(() => {
    if (!tick()) clearInterval(timer);
  }, 1000);
}

// ---------- 2. Data tokoh ----------

// Warna aksen per tim (dipakai kartu karakter lewat CSS var --c).
const TIM = {
  doom: { label: "Latveria", warna: "#46c77c" },
  f4: { label: "Fantastic Four", warna: "#4d8fc7" },
  xmen: { label: "X-Men", warna: "#d4b23c" },
  avengers: { label: "Avengers", warna: "#cf5f5f" },
  wakanda: { label: "Wakanda & Talokan", warna: "#8f7cd0" },
};

// n = nama tokoh, a = aktor, t = kunci tim, d = deskripsi singkat
const KARAKTER = [
  // --- Doom ---
  {
    n: "Doctor Doom",
    a: "Robert Downey Jr.",
    t: "doom",
    d: "Raja Latveria; jenius sains sekaligus penyihir agung. Master manipulator dengan aura 'bumi hangus'.",
  },

  // --- Fantastic Four (Earth-828) ---
  {
    n: "Reed Richards / Mister Fantastic",
    a: "Pedro Pascal",
    t: "f4",
    d: "Pemimpin Fantastic Four. Sahabat kampus Doom yang kini berjalan di sisi berlawanan.",
  },
  {
    n: "Sue Storm / Invisible Woman",
    a: "Vanessa Kirby",
    t: "f4",
    d: "Medan gaya dan tembus pandang. Setelah nyaris mati, ia justru kehilangan rasa takutnya.",
  },
  {
    n: "Johnny Storm / Human Torch",
    a: "Joseph Quinn",
    t: "f4",
    d: "Menguasai api dan bisa terbang. Adik Sue yang paling meledak-ledak.",
  },
  {
    n: "Ben Grimm / The Thing",
    a: "Ebon Moss-Bachrach",
    t: "f4",
    d: "Kulit batu oranye dan kekuatan super. Sahabat terbaik Reed.",
  },

  // --- X-Men (Earth-10005) ---
  {
    n: "Magneto",
    a: "Ian McKellen",
    t: "xmen",
    d: "Mengendalikan medan magnet. Sahabat tertua Charles Xavier.",
  },
  {
    n: "Professor X",
    a: "Patrick Stewart",
    t: "xmen",
    d: "Telepati, pendiri sekolah X-Men. Peranan layar lebar terakhir Patrick Stewart.",
  },
  {
    n: "Cyclops",
    a: "James Marsden",
    t: "xmen",
    d: "Pemimpin X-Men; beam optik dari visor-nya tak pernah meleset.",
  },
  {
    n: "Mystique",
    a: "Rebecca Romijn",
    t: "xmen",
    d: "Mutant shapeshifter; kali ini bertarung dengan gaya martial arts.",
  },
  {
    n: "Beast",
    a: "Kelsey Grammer",
    t: "xmen",
    d: "Mutant berbulu biru: otak cerdas, cakar, dan akrobatik.",
  },
  {
    n: "Nightcrawler",
    a: "Alan Cumming",
    t: "xmen",
    d: "Bisa teleportasi. Make-up-nya kini cuma 1,5 jam, bukan 5 jam.",
  },
  {
    n: "Gambit",
    a: "Channing Tatum",
    t: "xmen",
    d: "Kartu plasma bermulut Cajun; kali ini jauh lebih serius.",
  },

  // --- Avengers & New Avengers (Earth-616) ---
  {
    n: "Captain America",
    a: "Anthony Mackie",
    t: "avengers",
    d: "Sam Wilson memimpin generasi Avengers yang baru.",
  },
  {
    n: "Steve Rogers / Nomad",
    a: "Chris Evans",
    t: "avengers",
    d: "Kapten pertama kembali dari akhirat 1940-an. 'Ada alasan nyata kenapa Steve dibutuhkan sekarang'.",
  },
  {
    n: "Thor",
    a: "Chris Hemsworth",
    t: "avengers",
    d: "Dewa petir; kembali ke mode warrior-nya Infinity War.",
  },
  {
    n: "Ant-Man",
    a: "Paul Rudd",
    t: "avengers",
    d: "Scott Lang; bisa mengecil atau membesar sesuai mood pertempuran.",
  },
  {
    n: "Yelena Belova / Black Widow",
    a: "Florence Pugh",
    t: "avengers",
    d: "Menjadi jangkar emosional Doomsday, kata Kevin Feige.",
  },
  {
    n: "Bucky Barnes",
    a: "Sebastian Stan",
    t: "avengers",
    d: "Pemimpin de facto New Avengers.",
  },
  {
    n: "Red Guardian",
    a: "David Harbour",
    t: "avengers",
    d: "Super soldier Rusia; ayahanda Yelena yang canggung.",
  },
  {
    n: "U.S. Agent",
    a: "Wyatt Russell",
    t: "avengers",
    d: "John Walker, mantan Captain America yang keras kepala.",
  },
  {
    n: "Shang-Chi",
    a: "Simu Liu",
    t: "avengers",
    d: "Pemegang Ten Rings; lebih dewasa dan percaya diri.",
  },
  {
    n: "Kate Bishop",
    a: "Hailee Steinfeld",
    t: "avengers",
    d: "Pemanah ulung; protégé Hawkeye.",
  },
  {
    n: "Falcon",
    a: "Danny Ramirez",
    t: "avengers",
    d: "Joaquin Torres; mitra terbang Sam Wilson.",
  },
  {
    n: "Sentry",
    a: "Lewis Pullman",
    t: "avengers",
    d: "Bob Reynolds dan sisi gelap Void; diklaim lebih kuat dari seluruh Avengers.",
  },
  {
    n: "Ghost",
    a: "Hannah John-Kamen",
    t: "avengers",
    d: "Ava Starr; bisa menembus benda padat.",
  },
  {
    n: "Peggy Carter",
    a: "Hayley Atwell",
    t: "avengers",
    d: "'Detak jantung' kisah cinta Steve Rogers.",
  },
  {
    n: "Loki",
    a: "Tom Hiddleston",
    t: "avengers",
    d: "Varian God of Stories; penjaga multiverse di End of Time.",
  },
  {
    n: "Cassie Lang",
    a: "Kathryn Newton",
    t: "avengers",
    d: "Putri Scott Lang dengan suit pemubah ukuran sendiri.",
  },
  {
    n: "Mobius M. Mobius",
    a: "Owen Wilson",
    t: "avengers",
    d: "Petugas TVA; tahu banyak soal keruntuhan waktu.",
  },
  {
    n: "Love",
    a: "India Rose Hemsworth",
    t: "avengers",
    d: "Putri angkat Thor; kecil-kecil cabe rawit.",
  },

  // --- Wakanda & Talokan ---
  {
    n: "Shuri / Black Panther",
    a: "Letitia Wright",
    t: "wakanda",
    d: "Ilmuwan Wakanda; kini memikul mantel Black Panther sepenuhnya.",
  },
  {
    n: "M'Baku",
    a: "Winston Duke",
    t: "wakanda",
    d: "Petarung perkasa, raja Wakanda.",
  },
  {
    n: "Namor",
    a: "Tenoch Huerta Mejía",
    t: "wakanda",
    d: "Raja Talokan; mutant bersayap mata kaki yang galak.",
  },
  {
    n: "Namora",
    a: "Mabel Cadena",
    t: "wakanda",
    d: "Sepupu Namor; pejuang sekaligus tangan kanannya.",
  },
  {
    n: "Attuma",
    a: "Alex Livinalli",
    t: "wakanda",
    d: "Prajurit Talokan; sekutu dekat Namor.",
  },
];

// Nama tokoh -> kunci file gambar resmi dari marvel.com (assets/karakter/).
// Yang tidak ada di peta otomatis memakai panel inisial beraksen warna tim.
const KUNCI_GAMBAR = {
  "Doctor Doom": "doom",
  "Reed Richards / Mister Fantastic": "reed",
  "Sue Storm / Invisible Woman": "sue",
  "Johnny Storm / Human Torch": "johnny",
  "Ben Grimm / The Thing": "ben",
  Magneto: "magneto",
  "Professor X": "xavier",
  Cyclops: "cyclops",
  Mystique: "mystique",
  Beast: "beast",
  Nightcrawler: "nightcrawler",
  Gambit: "gambit",
  "Captain America": "captain-america",
  "Steve Rogers / Nomad": "steve-rogers",
  Thor: "thor",
  "Ant-Man": "ant-man",
  "Yelena Belova / Black Widow": "yelena",
  "Bucky Barnes": "bucky",
  "Red Guardian": "red-guardian",
  "U.S. Agent": "us-agent",
  "Shang-Chi": "shang-chi",
  "Kate Bishop": "kate-bishop",
  Falcon: "falcon",
  Sentry: "sentry",
  Ghost: "ghost",
  "Peggy Carter": "peggy",
  Loki: "loki",
  "Cassie Lang": "cassie",
  "Mobius M. Mobius": "mobius",
  Love: "love",
  "Shuri / Black Panther": "shuri",
  "M'Baku": "mbaku",
  Namor: "namor",
  Namora: "namora",
  Attuma: "attuma",
};

// ---------- 3. Render kartu + filter ----------

const listEl = document.getElementById("karakter");

function inisial(nama) {
  return nama
    .split(/\s+/)
    .slice(0, 2)
    .map((kata) => kata[0])
    .join("")
    .toUpperCase();
}

function buatKartu(k, i) {
  const tim = TIM[k.t];
  const kunci = KUNCI_GAMBAR[k.n];
  const gambar = kunci
    ? `<img src="assets/karakter/${kunci}.webp" alt="" loading="lazy" onerror="this.remove()" />`
    : "";
  const li = document.createElement("li");
  li.className = "glass char";
  li.setAttribute("data-glare", "");
  li.style.setProperty("--c", tim.warna);
  li.style.animationDelay = `${Math.min(i * 35, 700)}ms`;
  li.innerHTML = `
    <div class="char-art">
      <span class="char-init" aria-hidden="true">${inisial(k.n)}</span>
      ${gambar}
    </div>
    <div class="char-body">
      <h3>${k.n}</h3>
      <p class="actor">${k.a}</p>
      <p class="desc">${k.d}</p>
      <span class="tag">${tim.label}</span>
    </div>
  `;
  return li;
}

function render(team) {
  listEl.textContent = "";
  const data =
    team === "semua" ? KARAKTER : KARAKTER.filter((k) => k.t === team);
  const frag = document.createDocumentFragment();
  data.forEach((k, i) => frag.append(buatKartu(k, i)));
  listEl.append(frag);
}

render("semua");

document.querySelectorAll(".chip").forEach((btn) => {
  btn.addEventListener("click", () => {
    document.querySelectorAll(".chip").forEach((b) => b.classList.remove("is-active"));
    btn.classList.add("is-active");
    render(btn.dataset.team);
  });
});

// ---------- 4. Scroll reveal ----------

const io = new IntersectionObserver(
  (entries) => {
    for (const e of entries) {
      if (e.isIntersecting) {
        e.target.classList.add("in");
        io.unobserve(e.target);
      }
    }
  },
  { threshold: 0.12, rootMargin: "0px 0px -40px 0px" }
);

document.querySelectorAll(".reveal").forEach((el) => io.observe(el));

// ---------- 5. Nav aktif sesuai seksi yang terlihat ----------

const navLinks = [...document.querySelectorAll(".nav a")];
const sections = navLinks
  .map((a) => document.querySelector(a.getAttribute("href")))
  .filter(Boolean);

// Simpan seksi yang sedang lewat garis pantau; aktif = seksi pertama yang
// terlihat, kosongkan kalau tidak ada (mencegah status "nyangkut" di atas).
const terlihat = new Set();
const ioNav = new IntersectionObserver(
  (entries) => {
    for (const e of entries) {
      if (e.isIntersecting) terlihat.add(e.target.id);
      else terlihat.delete(e.target.id);
    }
    const aktif = sections.find((s) => terlihat.has(s.id));
    navLinks.forEach((a) =>
      a.classList.toggle("is-active", !!aktif && a.getAttribute("href") === `#${aktif.id}`)
    );
  },
  { rootMargin: "-45% 0px -50% 0px" }
);

sections.forEach((s) => ioNav.observe(s));

// ---------- 6. Efek kursor: spotlight, tilt 3D, parallax ----------

const reduceMotion = matchMedia("(prefers-reduced-motion: reduce)").matches;
const canHover =
  matchMedia("(hover: hover) and (pointer: fine)").matches && !reduceMotion;

// Spotlight hijau lembut yang mengikuti kursor
const spot = document.createElement("div");
spot.className = "spotlight";
document.body.append(spot);

if (canHover) {
  let px = 0;
  let py = 0;
  let raf = null;
  addEventListener(
    "pointermove",
    (e) => {
      px = e.clientX;
      py = e.clientY;
      document.body.classList.add("spot-on");
      if (raf) return;
      raf = requestAnimationFrame(() => {
        spot.style.transform = `translate(${px - 260}px, ${py - 260}px)`;
        raf = null;
      });
    },
    { passive: true }
  );

  // Glare mengikuti kursor; tilt 3D hanya untuk elemen [data-tilt]
  let tiltEl = null;
  addEventListener(
    "pointermove",
    (e) => {
      const el = e.target.closest
        ? e.target.closest("[data-tilt], [data-glare]")
        : null;
      if (el) {
        const r = el.getBoundingClientRect();
        el.style.setProperty(
          "--mx",
          `${(((e.clientX - r.left) / r.width) * 100).toFixed(1)}%`
        );
        el.style.setProperty(
          "--my",
          `${(((e.clientY - r.top) / r.height) * 100).toFixed(1)}%`
        );
      }
      const t = el && el.hasAttribute("data-tilt") ? el : null;
      if (t !== tiltEl) {
        if (tiltEl) tiltEl.style.transform = "";
        tiltEl = t;
      }
      if (!t) return;
      const r = t.getBoundingClientRect();
      const fx = (e.clientX - r.left) / r.width;
      const fy = (e.clientY - r.top) / r.height;
      t.style.transform =
        `perspective(900px) rotateX(${((0.5 - fy) * 9).toFixed(2)}deg) ` +
        `rotateY(${((fx - 0.5) * 11).toFixed(2)}deg)`;
    },
    { passive: true }
  );
}

// Parallax halus: gambar latar hero + band incursion
const heroImg = document.querySelector(".hero-art img");
const bandImg = document.querySelector(".band img");

if (!reduceMotion && (heroImg || bandImg)) {
  let raf = null;
  const jalan = () => {
    raf = null;
    if (heroImg) {
      heroImg.style.transform = `scale(1.06) translateY(${scrollY * 0.1}px)`;
    }
    if (bandImg) {
      const atas = bandImg.parentElement.getBoundingClientRect().top;
      bandImg.style.transform = `translateY(${(atas * -0.07).toFixed(1)}px)`;
    }
  };
  addEventListener(
    "scroll",
    () => {
      if (!raf) raf = requestAnimationFrame(jalan);
    },
    { passive: true }
  );
}

// ---------- 7. Intro volt + parallax kolase ----------

const introEl = document.getElementById("intro");
if (introEl) {
  const jeda = reduceMotion ? 0 : 900;
  setTimeout(() => introEl.classList.add("done"), jeda);
  setTimeout(() => introEl.remove(), jeda + 1200);
}

const parallaxItems = [...document.querySelectorAll(".collage [data-speed]")];
if (parallaxItems.length && !reduceMotion) {
  let raf = null;
  const jalan = () => {
    raf = null;
    for (const el of parallaxItems) {
      const r = el.getBoundingClientRect();
      const tengah = r.top + r.height / 2 - innerHeight / 2;
      el.style.setProperty(
        "--py",
        `${(tengah * parseFloat(el.dataset.speed)).toFixed(1)}px`
      );
    }
  };
  addEventListener(
    "scroll",
    () => {
      if (!raf) raf = requestAnimationFrame(jalan);
    },
    { passive: true }
  );
  jalan();
}

// ---------- 8. Kursor kustom + progress scroll ----------

if (canHover) {
  const dot = document.createElement("div");
  dot.className = "cursor-dot";
  const ring = document.createElement("div");
  ring.className = "cursor-ring";
  document.body.append(dot, ring);

  let mx = -100;
  let my = -100;
  let rx = -100;
  let ry = -100;

  addEventListener(
    "pointermove",
    (e) => {
      mx = e.clientX;
      my = e.clientY;
      dot.style.transform = `translate(${mx}px, ${my}px) translate(-50%, -50%)`;
    },
    { passive: true }
  );

  const loop = () => {
    rx += (mx - rx) * 0.16;
    ry += (my - ry) * 0.16;
    ring.style.transform = `translate(${rx}px, ${ry}px) translate(-50%, -50%)`;
    requestAnimationFrame(loop);
  };
  requestAnimationFrame(loop);

  addEventListener(
    "pointerover",
    (e) => {
      document.body.classList.toggle(
        "link-hover",
        !!e.target.closest("a, button")
      );
    },
    { passive: true }
  );
}

const prog = document.createElement("div");
prog.className = "progress";
document.body.append(prog);

{
  let raf = null;
  const jalan = () => {
    raf = null;
    const maks = document.documentElement.scrollHeight - innerHeight;
    prog.style.width = maks > 0 ? `${((scrollY / maks) * 100).toFixed(2)}%` : "0%";
  };
  addEventListener(
    "scroll",
    () => {
      if (!raf) raf = requestAnimationFrame(jalan);
    },
    { passive: true }
  );
  jalan();
}