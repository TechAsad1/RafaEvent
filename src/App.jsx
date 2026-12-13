import { useEffect, useRef, useState } from "react";
import Lenis from "lenis";
import "bootstrap/dist/css/bootstrap.min.css";
import bgPrice from "./images/bgPrice.png";
import bgFooter from "./images/bgFooter.png";
import logoWhite from "./images/logoWhite.png";
import char1 from "./images/char1.png";
import char2 from "./images/char2.png";
import bgVideo from "./video/bgVideo.mp4";

import w1 from "./images/w1.jpg";
import w2 from "./images/w2.jpg";
import w3 from "./images/w3.jpg";
import w4 from "./images/w4.jpg";
import w5 from "./images/w5.jpg";
import w6 from "./images/w6.jpg";
import w7 from "./images/w7.jpg";
import w8 from "./images/w8.jpg";
import w9 from "./images/w9.jpg";
import w10 from "./images/w10.jpg";
import w11 from "./images/w11.png";
import w12 from "./images/w12.jpg";
import w13 from "./images/w13.jpg";
import w14 from "./images/w14.jpg";


const fl = (p, c) => p.map(([x, y, r], i) => `<circle cx="${x}" cy="${y}" r="${r}" fill="${c[i % c.length]}"/>`).join("");
const star = (x, y, s = 1) => `<path transform="translate(${x} ${y}) scale(${s})" d="M0 -22 L6 -6 L22 0 L6 6 L0 22 L-6 6 L-22 0 L-6 -6Z" fill="#fff"/>`;
const FLW = ["#ee1b24", "#f6b4b8", "#fff", "#f4a6aa"];
const SC = {
  couple: [["#ffd9c7", "#8aa0b8"], `<path d="M0 560 Q150 500 300 550 T600 520 V700 H0Z" fill="#2b3947"/><circle cx="270" cy="335" r="28" fill="#222c35"/><rect x="238" y="365" width="64" height="210" rx="26" fill="#222c35"/><circle cx="352" cy="345" r="25" fill="#5a3b3b"/><path d="M352 372 Q376 374 390 392 L424 620 L280 620 L314 392 Q330 374 352 372Z" fill="#fff"/><path d="M336 322 Q384 300 424 384 L398 404 Q384 342 346 336Z" fill="#fff" opacity=".7"/><path d="M300 270 C270 240 250 215 275 205 C290 200 300 212 300 222 C300 212 310 200 325 205 C350 215 330 240 300 270Z" fill="#ee1b24"/>` + star(120, 160, .8) + star(480, 120, 1)],
  rings: [["#3a2a30", "#1a1318"], `<circle cx="300" cy="330" r="200" fill="#ee1b24" opacity=".12"/><circle cx="248" cy="380" r="84" fill="none" stroke="#e8c36a" stroke-width="18"/><circle cx="352" cy="380" r="84" fill="none" stroke="#f3d98a" stroke-width="18"/><polygon points="270,205 330,205 348,232 300,285 252,232" fill="#bfe6ff" opacity=".92"/><polygon points="270,205 300,285 252,232" fill="#fff" opacity=".35"/>` + star(110, 140) + star(500, 200, .8) + star(470, 560, 1.1) + star(120, 540, .7)],
  arch: [["#fbe9dc", "#9ab59a"], `<path d="M170 650V330A130 130 0 0 1 430 330V650" fill="none" stroke="#fff" stroke-width="14"/>` + fl([[170, 540, 24], [172, 440, 20], [180, 365, 26], [215, 262, 22], [270, 215, 26], [330, 205, 24], [385, 235, 22], [425, 320, 26], [430, 430, 22], [430, 540, 24], [170, 630, 20], [430, 630, 20]], FLW) + `<path d="M230 700 L268 520 H332 L370 700Z" fill="#ee1b24" opacity=".75"/>` + fl([[110, 600, 22], [90, 640, 18], [500, 600, 22], [520, 645, 18]], FLW)],
  table: [["#222c35", "#0d1319"], `<path d="M0 130 Q300 230 600 130" stroke="#fff" opacity=".45" fill="none"/>` + fl([[60, 150, 8], [150, 180, 8], [250, 200, 8], [350, 200, 8], [450, 180, 8], [540, 150, 8]], ["#ffd98a"]) + fl([[100, 300, 40], [480, 260, 55], [380, 340, 30]], ["rgba(255,217,138,.18)"]) + `<rect x="30" y="480" width="540" height="40" fill="#f7f1e6"/><rect x="60" y="520" width="480" height="180" fill="#efe5d3"/><rect x="140" y="410" width="22" height="70" fill="#fff"/><ellipse cx="151" cy="398" rx="9" ry="16" fill="#ffb347"/><rect x="438" y="410" width="22" height="70" fill="#fff"/><ellipse cx="449" cy="398" rx="9" ry="16" fill="#ffb347"/>` + fl([[260, 450, 26], [300, 440, 30], [345, 452, 24]], FLW) + `<path d="M215 420 h28 l-4 50 h-20z M365 420 h28 l-4 50 h-20z" fill="#cfe4f2" opacity=".85"/>`],
  cake: [["#ffe3e6", "#f4b8bd"], `<ellipse cx="300" cy="610" rx="230" ry="26" fill="#fff"/><rect x="150" y="490" width="300" height="115" rx="10" fill="#fff"/><rect x="150" y="530" width="300" height="14" fill="#ee1b24"/><rect x="190" y="390" width="220" height="100" rx="10" fill="#fff6f0"/><rect x="190" y="425" width="220" height="12" fill="#ee1b24"/><rect x="230" y="310" width="140" height="80" rx="10" fill="#fff"/><rect x="230" y="342" width="140" height="10" fill="#ee1b24"/><path d="M300 305 C280 285 268 265 285 258 C295 255 300 262 300 268 C300 262 305 255 315 258 C332 265 320 285 300 305Z" fill="#ee1b24"/>` + fl([[170, 490, 16], [430, 490, 16], [210, 390, 14], [390, 390, 14]], FLW)],
  bouquet: [["#eaf1e4", "#b9cfb2"], `<ellipse cx="190" cy="330" rx="34" ry="120" transform="rotate(-50 190 330)" fill="#6f8f6f"/><ellipse cx="410" cy="330" rx="34" ry="120" transform="rotate(50 410 330)" fill="#7ea07e"/><ellipse cx="300" cy="220" rx="30" ry="100" fill="#6f8f6f"/><path d="M300 420 L268 650 M300 420 L332 650" stroke="#4d6b4d" stroke-width="10"/>` + fl([[300, 300, 62], [230, 352, 50], [370, 352, 50], [268, 240, 46], [340, 248, 46], [300, 385, 42]], FLW) + fl([[300, 300], [230, 352], [370, 352], [268, 240], [340, 248], [300, 385]].map(([x, y]) => [x, y, 13]), ["#ffd98a"]) + `<path d="M262 560 L338 560 L350 604 L250 604Z" fill="#ee1b24"/>`],
  toast: [["#2b3947", "#0d1319"], `<g transform="translate(205 290) rotate(-16)"><path d="M0 0H72L62 170Q36 218 10 170Z" fill="#ffe9a8" opacity=".92"/><rect x="32" y="205" width="8" height="130" fill="#e8d9a8"/><ellipse cx="36" cy="340" rx="40" ry="9" fill="#e8d9a8"/></g><g transform="translate(325 300) rotate(16)"><path d="M0 0H72L62 170Q36 218 10 170Z" fill="#fff0bd" opacity=".92"/><rect x="32" y="205" width="8" height="130" fill="#e8d9a8"/><ellipse cx="36" cy="340" rx="40" ry="9" fill="#e8d9a8"/></g>` + star(300, 190, 1.4) + star(160, 180, .8) + star(450, 160, .9) + star(500, 420, .6) + fl([[240, 330, 5], [270, 360, 4], [360, 340, 5], [330, 380, 4], [300, 250, 6]], ["rgba(255,255,255,.6)"])],
  party: [["#1b2340", "#0d1319"], `<polygon points="300,230 0,700 200,700" fill="#ee1b24" opacity=".22"/><polygon points="300,230 400,700 600,700" fill="#4aa3ff" opacity=".22"/><polygon points="300,230 200,700 400,700" fill="#ffd98a" opacity=".18"/><line x1="300" y1="0" x2="300" y2="130" stroke="#aab" stroke-width="3"/><circle cx="300" cy="220" r="90" fill="#cfd6e0"/><path d="M210 220H390M222 175H378M222 265H378M300 130V310M250 140Q215 220 250 300M350 140Q385 220 350 300" stroke="#8791a0" stroke-width="3" fill="none"/>` + fl(Array.from({ length: 24 }, (_, i) => [(i * 97) % 580 + 10, (i * 61) % 380 + 330, 6]), ["#ee1b24", "#ffd98a", "#4aa3ff", "#fff"]) + `<rect y="640" width="600" height="60" fill="#0d1319"/>`],
  venue: [["#ffd9b8", "#7f9fb8"], `<path d="M0 360 L120 250 L220 340 L340 210 L470 330 L600 260 V470 H0Z" fill="#5b6f85"/><path d="M0 420 L150 330 L280 410 L430 320 L600 400 V470 H0Z" fill="#3d4d5f"/><rect y="440" width="600" height="110" fill="#7fa0b8"/><path d="M60 480 H200 M300 500 H480 M120 520 H260" stroke="#fff" opacity=".35" stroke-width="3"/><rect y="550" width="600" height="150" fill="#c9b8a3"/><path d="M130 560 L300 410 L470 560Z" fill="#fff"/><rect x="160" y="560" width="280" height="130" fill="#f7f1e6"/><path d="M260 690 V610 A40 40 0 0 1 340 610 V690Z" fill="#3d4d5f"/>` + fl([[190, 540, 6], [240, 490, 6], [300, 440, 6], [360, 490, 6], [410, 540, 6]], ["#ffd98a"]) + fl([[60, 640, 22], [540, 640, 22]], FLW)],
};
const MAP = { a: "bouquet", b: "rings", c: "toast", d: "arch", couple: "couple", j0: "couple", j1: "rings", j2: "venue", j3: "bouquet", j4: "arch", day0: "venue", day1: "arch", day2: "table", party: "party", p0: "venue", p1: "toast", p2: "arch", p3: "bouquet", p4: "table", p5: "cake", serv: "venue" };
const img = (s) => {
  const [g, body] = SC[MAP[s] || "couple"];
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 600 700" preserveAspectRatio="xMidYMid slice"><defs><linearGradient id="g" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="${g[0]}"/><stop offset="1" stop-color="${g[1]}"/></linearGradient></defs><rect width="600" height="700" fill="url(#g)"/>${body}</svg>`;
  return "data:image/svg+xml;utf8," + encodeURIComponent(svg);
};
const clamp = (v, a = 0, b = 1) => Math.min(b, Math.max(a, v));

const JOURNEY = [
  { d: "15 JAN 2022", t: "The Day We Met", p: "A simple hello unexpectedly became the beginning of a truly beautiful love story." },
  { d: "21 JUNE 2024", t: "The Proposal", p: "By the peaceful lake, surrounded by timeless beauty, we promised to choose each other forever." },
  { d: "25 NOV 2025", t: "A New Chapter", p: "With all our favorite people beside us, the beautiful dream of our wedding began taking shape." },
  { d: "02 MAR 2026", t: "The Planning", p: "Every flower, every note and every detail was picked with love and care." },
  { d: "14 JUN 2026", t: "The Big Day", p: "Under the Italian sky, we say 'I do' surrounded by the ones we love." },
];
const STEPS = [
  { k: "Guest Arrival", p: "As loved ones gather from near and far, enjoy warm conversations and the excitement of the celebration ahead.", a: ["Doors Open", "2:30 pm"], b: ["Location", "Reception Area"], c: ["Parking", "Complimentary Valet"] },
  { k: "The Ceremony", p: "Vows exchanged beneath the open sky, framed by garden blooms and soft music.", a: ["Begins", "4:00 pm"], b: ["Location", "Garden Terrace"], c: ["Dress Code", "Formal"] },
  { k: "The Reception", p: "Dinner, toasts and dancing as golden light fades into a starry night.", a: ["Dinner", "7:00 pm"], b: ["Location", "Grand Hall"], c: ["Music", "Live Band + DJ"] },
];
const PROJECTS = [
  [["p0", "Coastal Wedding Escape", "Anna & Eric", "s1"], ["p3", "Romantic Garden Ceremony", "Nova Studio", "s4"]],
  [["p1", "Golden Hour Celebration", "C&M Company", "s2"], ["p4", "Winter Elegance Reception", "Lily & Mason", "s5"]],
  [["p2", "Cozy Wedding", "Diana & Andy", "s3"], ["p5", "Modern Private Celebration", "Bloom Agency", "s6"]],
];
const SERVICES = [["We Organize Events", "📅"], ["Photoshoot", "📷"], ["Video Editing", "🎬"]];

function HeroBg() {
  const [fail, setFail] = useState(false);
  const vid = useRef(null), cv = useRef(null);
  useEffect(() => { // agar video 1.5s me play na ho to animated scene dikhao
    const t = setTimeout(() => { if (!vid.current || vid.current.readyState < 2) setFail(true); }, 1500);
    return () => clearTimeout(t);
  }, []);
  useEffect(() => {
    if (!fail) return;
    const c = cv.current, x = c.getContext("2d"); let id, t = 0;
    const fit = () => { c.width = c.offsetWidth; c.height = c.offsetHeight; };
    fit();
    window.addEventListener("resize", fit);
    const dots = Array.from({ length: 40 }, () => ({ x: Math.random(), y: Math.random(), r: 4 + Math.random() * 14, s: 0.02 + Math.random() * 0.05, p: Math.random() * 6 }));
    const draw = () => {
      t += 0.004; const W = c.width, H = c.height;
      const g = x.createLinearGradient(0, 0, 0, H); g.addColorStop(0, "#5b6f85"); g.addColorStop(0.55, "#c9a98f"); g.addColorStop(1, "#222c35");
      x.fillStyle = g; x.fillRect(0, 0, W, H);
      [[0.55, "#3d4d5f", 0], [0.68, "#2b3947", 1.7]].forEach(([b, col, ph], i) => {
        x.fillStyle = col; x.beginPath(); x.moveTo(0, H);
        for (let px = 0; px <= W; px += 20) x.lineTo(px, H * b - Math.sin((px / W) * 5 + ph + t * (i + 1)) * H * 0.06 - Math.sin((px / W) * 13 + ph) * H * 0.02);
        x.lineTo(W, H); x.fill();
      });
      dots.forEach((d) => {
        const yy = (((d.y - t * d.s * 20) % 1) + 1) % 1, a = 0.25 + 0.25 * Math.sin(t * 6 + d.p);
        x.fillStyle = `rgba(255,220,180,${a})`; x.beginPath(); x.arc(d.x * W + Math.sin(t * 3 + d.p) * 20, yy * H, d.r, 0, 7); x.fill();
      });
      id = requestAnimationFrame(draw);
    };
    draw(); return () => { cancelAnimationFrame(id); window.removeEventListener("resize", fit); };
  }, [fail]);
  return fail ? <canvas ref={cv} className="herobg" />
    : <video ref={vid} className="herobg" autoPlay muted loop playsInline src={bgVideo} onError={() => setFail(true)} />;
}

const WEDDING_IMAGES = [
  w1, w2, w3, w4, w5, w6, w7,
  w8, w9, w10, w11, w12, w13, w14
];

const FLOATS = [
  { l: "0%", w: 120, h: 220, d: 220, dl: -1 },
  { l: "2%", w: 110, h: 210, d: 100, dl: -60 },
  { l: "12%", w: 130, h: 230, d: 80, dl: -20 },
  { l: "19%", w: 140, h: 240, d: 80, dl: -70 },
  { l: "0%", w: 80, h: 120, d: 70, dl: -75 },
  { l: "7%", w: 90, h: 140, d: 63, dl: -82 },
  { l: "17%", w: 120, h: 160, d: 90, dl: -50 },

  { r: "0%", w: 120, h: 220, d: 220, dl: -1 },
  { r: "2%", w: 110, h: 210, d: 100, dl: -15 },
  { r: "12%", w: 130, h: 230, d: 80, dl: -30 },
  { r: "5%", w: 140, h: 240, d: 80, dl: -50 },
  { r: "0%", w: 90, h: 120, d: 70, dl: -50 },
  { r: "8%", w: 140, h: 200, d: 63, dl: -2 },
  { r: "1%", w: 110, h: 180, d: 90, dl: -40 },
];


const Branch = ({ className }) => (
  <svg className={className} viewBox="0 0 160 230" width="150" height="215" aria-hidden="true">
    <path d="M20 225 C 40 150, 70 70, 135 8" stroke="#6f8f6f" strokeWidth="2" fill="none" />
    {[[48, 160, -40], [62, 122, 45], [80, 90, -45], [100, 58, 42], [120, 30, -40], [34, 190, 48], [88, 128, 40]].map(([x, y, r], i) => (
      <ellipse key={i} cx={x} cy={y} rx="9" ry="23" transform={`rotate(${r} ${x} ${y})`} fill={i % 2 ? "#9bb89a" : "#6f8f6f"} opacity=".88" />
    ))}
    <circle cx="70" cy="140" r="7" fill="#f4a6aa" /><circle cx="108" cy="82" r="6" fill="#f4a6aa" />
  </svg>
);

function Home() {
  const journeyRef = useRef(null), titleRef = useRef(null), trackRef = useRef(null), wrapRef = useRef(null);
  const [active, setActive] = useState(0);
  const [step, setStep] = useState(0);
  const galleryTrackRef = useRef(null);

  const moveGallery = (direction) => {
    if (!galleryTrackRef.current) return;
    galleryTrackRef.current.scrollBy({
      left: direction * Math.max(260, galleryTrackRef.current.clientWidth * 0.7),
      behavior: "smooth",
    });
  };

  useEffect(() => {
    const onScroll = () => {
      // Parallax images (down -> up)
      document.querySelectorAll("[data-speed]").forEach((el) => {
        const r = el.parentElement.getBoundingClientRect();
        const off = r.top + r.height / 2 - window.innerHeight / 2;

        el.style.transform = `translate3d(0,${off * el.dataset.speed}px,0)`;
      });

      // Journey: title goes up, then cards move sideways
      const s = journeyRef.current;
      if (!s) return;

      const r = s.getBoundingClientRect();

      const p = clamp(
        -r.top / (s.offsetHeight - window.innerHeight)
      );

      const tp = clamp(p / 0.2);
      const cp = clamp((p - 0.2) / 0.8);

      titleRef.current.style.transform = `translateY(${-tp * 22}vh)`;

      const max =
        trackRef.current.scrollWidth - wrapRef.current.clientWidth;

      trackRef.current.style.transform = `translateX(${-cp * max}px)`;

      setActive(Math.round(cp * (JOURNEY.length - 1)));
    };

    window.addEventListener("scroll", onScroll);
    onScroll();

    const io = new IntersectionObserver(
      (es) =>
        es.forEach((e) => {
          if (e.isIntersecting) {
            e.target.classList.add("in");
          }
        }),
      { threshold: 0.15 }
    );

    document.querySelectorAll(".reveal").forEach((el) => io.observe(el));

    return () => {
      window.removeEventListener("scroll", onScroll);
      io.disconnect();
    };
  }, []);

  const S = STEPS[step];
  return (
    <>
      {/* 1. HERO */}
      <section className="hero">
        <HeroBg />
        <div className="shade" />
        <div className="hero-txt">
          {/* <h1>Fahad &amp; Mateo</h1> */}
          <h1>Fahad</h1>
          <p>TOGETHER, BENEATH THE ITALIAN SKY</p>
          <a className="btn" href="#rsvp">Submit RSVP</a>
        </div>
      </section>

      {/* 2. SAVE THE DATE */}
      <section id="save" className="save">
{FLOATS.map((f, i) => (
  <div
    key={i}
    className="float"
    style={{
      left: f.l,
      right: f.r,
      width: f.w,
      height: f.h,
      animationDuration: `${f.d}s`,
      animationDelay: `${f.dl}s`
    }}
  >
    <img
      src={WEDDING_IMAGES[i % WEDDING_IMAGES.length]}
      alt="Wedding detail"
    />
  </div>
))}      
        {/* {FLOATS.map((f, i) => (
          <div key={i} className="float" style={{ left: f.l, right: f.r, width: f.w, height: f.h, animationDuration: `${f.d}s`, animationDelay: `${f.dl}s` }}>
            <img src={img(f.s, 200, 260)} />
          </div>
        ))} */}
        <div className="center d-flex flex-column justify-content-center">
          <div className="row d-flex flex-row justify-content-center align-items-center">
            <div className="col-lg-3"></div>
            <div className="col-lg-6 d-flex flex-column align-items-center">
              <h2 className="reveal title">Event Organizer</h2>
              <br />
              <div className="pics">
                <img className="card-red reveal" src={char1} alt="Event organizer" />
                <img className="reveal" src={char2} alt="Event organizer" style={{ marginTop: "40px" }} />
              </div>
            </div>
            <div className="col-lg-3"></div>
          </div>
        </div>
      </section>

      {/* REGISTRY LOGOS - AUTOMATIC SLIDER + PHOTO GALLERY - MANUAL SLIDER */}
      <section className="registry-gallery">
        <style>{`
          .registry-gallery {
            background: #fff;
            color: #242424;
            overflow: hidden;
          }
          .registry-top {
            padding: 58px 20px 70px;
            text-align: center;
          }
          .registry-heading {
            margin: 0 auto 8px;
            font-family: Georgia, serif;
            font-size: clamp(27px, 3vw, 36px);
            font-weight: 700;
          }
          .registry-ornament {
            width: 330px;
            max-width: 80%;
            height: 14px;
            margin: 0 auto 20px;
            position: relative;
            border-top: 1px solid #e85b60;
          }
          .registry-ornament:before,
          .registry-ornament:after {
            content: "❧";
            position: absolute;
            top: -15px;
            color: #e85b60;
            font-size: 23px;
          }
          .registry-ornament:before { left: 0; }
          .registry-ornament:after { right: 0; transform: scaleX(-1); }
          .registry-description {
            max-width: 600px;
            margin: 0 auto 48px;
            color: #555;
            font-size: 13px;
            line-height: 1.8;
          }
          .registry-window {
            overflow: hidden;
            max-width: 920px;
            margin: 0 auto;
          }
          .registry-track {
            display: flex;
            width: max-content;
            gap: 46px;
            align-items: center;
            animation: registry-marquee 24s linear infinite;
          }
          .registry-window:hover .registry-track {
            animation-play-state: paused;
          }
          .registry-logo {
            width: 128px;
            height: 128px;
            flex: 0 0 128px;
            display: flex;
            flex-direction: column;
            justify-content: center;
            align-items: center;
            border: 1px solid #f1f1f1;
            color: #a5a5a5;
            background: #fff;
            font-family: Georgia, serif;
          }
          .registry-logo-mark {
            font-size: 42px;
            line-height: 1;
            margin-bottom: 8px;
          }
          .registry-logo-name {
            font-size: 13px;
            letter-spacing: 4px;
          }
          .registry-logo small {
            font-family: Arial, sans-serif;
            font-size: 6px;
            letter-spacing: 1px;
          }
          @keyframes registry-marquee {
            from { transform: translateX(0); }
            to { transform: translateX(-50%); }
          }
          .gallery-slider {
            position: relative;
            width: 100%;
            overflow: hidden;
            padding: 0 0 4px;
          }
          .gallery-track {
            display: flex;
            gap: 0;
            overflow-x: auto;
            scroll-behavior: smooth;
            scrollbar-width: none;
            cursor: grab;
          }
          .gallery-track::-webkit-scrollbar { display: none; }
          .gallery-track:active { cursor: grabbing; }
          .gallery-photo {
            flex: 0 0 clamp(210px, 12.5vw, 280px);
            height: 238px;
            object-fit: cover;
            display: block;
          }
          .gallery-arrow {
            position: absolute;
            z-index: 2;
            top: 50%;
            transform: translateY(-50%);
            width: 42px;
            height: 42px;
            border: 0;
            border-radius: 50%;
            background: rgba(255,255,255,.88);
            color: #333;
            font-size: 25px;
            line-height: 1;
            box-shadow: 0 2px 10px rgba(0,0,0,.15);
            cursor: pointer;
          }
          .gallery-arrow:hover { background: #fff; }
          .gallery-arrow.prev { left: 14px; }
          .gallery-arrow.next { right: 14px; }
          @media (max-width: 767.98px) {
            .registry-top { padding: 42px 16px 48px; }
            .registry-description { margin-bottom: 30px; }
            .registry-track { gap: 18px; }
            .registry-logo { width: 105px; height: 105px; flex-basis: 105px; }
            .gallery-photo { flex-basis: 72vw; height: 190px; }
            .gallery-arrow { width: 36px; height: 36px; }
          }
        `}</style>

        <div className="registry-top">
          <h2 className="registry-heading">Registry Gift</h2>
          <div className="registry-ornament" />
          <p className="registry-description">
            Quisque nec facilisis sem. In at commodo velit. Aliquam tempor volutpat laoreet.
            Quisque non tellus eleifend arcu gravida aliquam. Vivamus quis consequat nisl.
          </p>

          <div className="registry-window">
            <div className="registry-track">
              {[
                ["✿", "CULPA", ""],
                ["S", "S A P H I R E", ""],
                ["W", "W", "WEDDING"],
                ["✿", "CULPA", ""],
                ["♜", "ADVANCE", "EVENTS & CELEBRATIONS"],
                ["✿", "CULPA", ""],
                ["S", "S A P H I R E", ""],
                ["W", "W", "WEDDING"],
                ["✿", "CULPA", ""],
                ["♜", "ADVANCE", "EVENTS & CELEBRATIONS"],
              ].map(([mark, name, sub], i) => (
                <div className="registry-logo" key={i}>
                  <span className="registry-logo-mark">{mark}</span>
                  <span className="registry-logo-name">{name}</span>
                  {sub && <small>{sub}</small>}
                </div>
              ))}
            </div>
          </div>
        </div>

        <div className="gallery-slider">
          <button
            type="button"
            className="gallery-arrow prev"
            aria-label="Scroll gallery left"
            onClick={() => moveGallery(-1)}
          >‹</button>
          <div className="gallery-track" ref={galleryTrackRef}>
            {[...WEDDING_IMAGES, ...WEDDING_IMAGES].map((photo, i) => (
              <img className="gallery-photo" src={photo} alt="Wedding gallery" key={i} />
            ))}
          </div>
          <button
            type="button"
            className="gallery-arrow next"
            aria-label="Scroll gallery right"
            onClick={() => moveGallery(1)}
          >›</button>
        </div>
      </section>

      {/* 3. JOURNEY */}
      <section id="our" ref={journeyRef} className="journey">
        <div className="sticky">
          <div ref={titleRef} className="jtitle">
            <h1 className="title">The Journey<br />That Brought Us Here.</h1>
            <p>From a simple hello to a thousand shared adventures, every season has brought us closer to this moment.</p>
          </div>
          <div ref={wrapRef} className="jwrap">
            <div ref={trackRef} className="track">
              {JOURNEY.map((j, i) => (
                <article key={i} className={"jcard" + (i === active ? " on" : "")}>
                  <img src={img("j" + i, 400, 300)} alt={j.t} />
                  <small>{j.d}</small><h4>{j.t}</h4><p>{j.p}</p>
                </article>
              ))}
            </div>
            <div className="line">{JOURNEY.map((j, i) => <span key={i} className={i === active ? "dot on" : "dot"}><i>{j.d}</i></span>)}</div>
          </div>
        </div>
      </section>

      {/* 4. PRICES */}
      <section
        className="info"
        style={{
          backgroundImage: `url(${bgPrice})`, // Apni 2nd image ka exact path yahan dein
          backgroundRepeat: "repeat",
          backgroundPosition: "center top",
        }}
      >
        <div className="container">
          {/* Heading & Decorative Divider */}
          <h2 className="reveal title">Prices</h2>

          {/* Centered Subtitle */}
          <p className="info-sub reveal">
            Choose the ideal wedding event package tailored for your celebration,
            complete with curated decor, hospitality, and seamless coordination.
          </p>

          {/* Bootstrap Cards Row */}
          <div className="row justify-content: center align-items-stretch g-4 mt-4">
            {[
              {
                title: "The Ceremony",
                icon: "💍",
                price: "$1,499",
                subtitle: "Intimate Vows & Floral Setup",
                features: [
                  "Floral Mandap / Arch Decoration",
                  "Seating Arrangement up to 100 Guests",
                  "Acoustic Sound & Mic System",
                  "Professional Photography (3 Hours)",
                  "On-Site Event Coordinator",
                ],
                featured: false,
              },
              {
                title: "The Reception",
                icon: "🚀",
                price: "$3,299",
                subtitle: "Grand Banquet & Stage Experience",
                features: [
                  "Luxury Stage & Custom Backdrop",
                  "3-Course Gourmet Dinner (250 Guests)",
                  "Ambient Lighting & Entry Fireworks",
                  "Full Photo + Cinematic Video Coverage",
                  "Dedicated Bridal Suite & Host",
                ],
                featured: true,
              },
              {
                title: "The Party",
                icon: "🎖️",
                price: "$1,999",
                subtitle: "After-Party, DJ & Cocktail Night",
                features: [
                  "Live DJ, Dance Floor & Club Lights",
                  "Mocktail Bar & Midnight Snack Buffet",
                  "360° Photo Booth with Instant Prints",
                  "VIP Lounge Seating for 150 Guests",
                  "Late-Night Security & Valet Support",
                ],
                featured: false,
              },
            ].map((pkg) => (
              <div key={pkg.title} className="col-12 col-md-6 col-lg-4 d-flex">
                <div className={`icard reveal w-100 ${pkg.featured ? "mid" : ""}`}>
                  <div className="icard-icon">{pkg.icon}</div>
                  <h4>{pkg.title}</h4>
                  <p className="pkg-sub">{pkg.subtitle}</p>

                  {/* Price Display */}
                  <div className="icard-price">
                    {pkg.price} <span>/ event</span>
                  </div>

                  {/* Event Features List */}
                  <ul className="icard-features">
                    {pkg.features.map((feat, idx) => (
                      <li key={idx}>✓ {feat}</li>
                    ))}
                  </ul>

                  <a
                    className={`btn ${pkg.featured ? "" : "btn-outline-dark-custom"}`}
                    href="#rsvp"
                  >
                    GET STARTED
                  </a>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 5. PROJECTS */}
      <section className="proj">
        <h2 className="reveal title">Our Recent Creative Projects</h2>
        <em className="tag">- latest projects -</em>
        <p className="sub reveal">We turn creative ideas into unforgettable celebrations through custom styling, thoughtful details and carefully executed event concepts.</p>
        <div className="grid">
          {PROJECTS.map((col, ci) => (
            <div className="pcol" key={ci}>
              {col.map(([k, t, s, c]) => (
                <figure key={k} className="reveal"><img className={c} src={img(k)} alt={t} /><figcaption>{t}<small>{s}</small></figcaption></figure>
              ))}
            </div>
          ))}
        </div>
      </section>

      {/* 7. SERVICES */}
      <section className="serv">
        <h2 className="reveal title">We Offer Services</h2>
        <div className="sgrid">
          <div>{SERVICES.map(([t, ic]) => (
            <div className="srow reveal" key={t}><span>{ic}</span><div><h5>{t}</h5><p>Facilisi ipsum reprehenderit autem molestiae, nec cumes ut ductus, cras ut aliquam ligula.</p></div></div>
          ))}</div>
          <img className="reveal" src={img("serv", 700, 500)} alt="Wedding venue" />
        </div>
      </section>

      {/* 4. WEDDING DAY */}
      <section id="the" className="day">
        <h2 className="reveal title">Wedding Day,<br />Beautifully Unfolding.</h2>
        <p className="sub reveal">Follow the route from golden afternoon to the final dance beneath the stars.</p>
        <div className="daybox reveal">
          <div>
            <div className="tabs">{STEPS.map((s, i) => <button key={i} className={i === step ? "on" : ""} onClick={() => setStep(i)}>0{i + 1}</button>)}</div>
            <h3>{S.k}</h3><p>{S.p}</p>
            {[S.a, S.b, S.c].map((x) => <div className="row" key={x[0]}><small>{x[0]}</small><b>{x[1]}</b></div>)}
          </div>
          <img key={step} src={img("day" + step, 800, 600)} alt={S.k} />
        </div>
      </section>
    </>
  );
}

/* ============ PAGES ============ */
const EVENTS = [
  ["day1", "Wedding Ceremony", "14 Jun 2026", "4:00 PM", "Garden Terrace, Lake Como", "Vows exchanged beneath the open sky, framed by garden blooms and soft live music."],
  ["day2", "Reception Dinner", "14 Jun 2026", "7:00 PM", "Grand Hall, Bellissimo Hotel", "A candlelit dinner with toasts, laughter and dancing as golden light fades into a starry night."],
  ["party", "After Party", "14 Jun 2026", "10:00 PM", "Lakeside Pavilion", "Lights, music and celebration — the dance floor stays open until the last song."],
  ["p3", "Mehndi Night", "12 Jun 2026", "6:00 PM", "Rose Courtyard", "A colourful evening of henna, folk music and family traditions in a flower-filled courtyard."],
  ["p5", "Engagement Party", "10 Jun 2026", "5:30 PM", "The Bellissimo Hotel", "An intimate evening to celebrate the promise, with close friends and family."],
  ["p1", "Welcome Cocktail", "13 Jun 2026", "6:30 PM", "Marina Lounge", "Meet, greet and toast to the weekend ahead with signature drinks by the water."],
];
const Banner = ({ title, sub }) => (
  <section className="banner">
    <h1>{title}</h1><p>{sub}</p>
    <span className="crumb"><a href="#home">Home</a> / {title}</span>
  </section>
);
function useReveal() {
  useEffect(() => {
    const io = new IntersectionObserver((es) => es.forEach((e) => e.isIntersecting && e.target.classList.add("in")), { threshold: 0.15 });
    document.querySelectorAll(".reveal").forEach((el) => io.observe(el));
    return () => io.disconnect();
  }, []);
}
function Events() {
  useReveal();
  return (
    <>
      <Banner title="Our Events" sub="Every moment of the celebration, beautifully planned from the first hello to the last dance." />
      <section className="events">
        {EVENTS.map(([k, t, d, tm, v, txt], i) => (
          <article key={t} className={"erow reveal" + (i % 2 ? " rev" : "")}>
            <img className={"eshape e" + ((i % 4) + 1)} src={img(k)} alt={t} />
            <div className="etxt">
              <span className="edate">{d}</span><h3>{t}</h3><p>{txt}</p>
              <div className="row"><small>Time</small><b>{tm}</b></div>
              <div className="row"><small>Venue</small><b>{v}</b></div>
              <a className="btn" href="#contact">Book This Event</a>
            </div>
          </article>
        ))}
      </section>
      <section className="cta">
        <h2 className="reveal">Planning your own celebration?</h2>
        <p>Tell us your story and we will turn it into an unforgettable day.</p>
        <a className="btn" href="#contact">Contact Us</a>
      </section>
    </>
  );
}
function Contact() {
  useReveal();
  const [sent, setSent] = useState(false);
  return (
    <>
      <Banner title="Contact Us" sub="We would love to hear about your big day. Send us a message and we will reply within 24 hours." />
      <section className="contact">
        <div className="cinfo reveal">
          <h2>Let’s plan your<br />big day together</h2>
          <p>Whether it is an intimate ceremony or a grand celebration, our team will take care of every detail.</p>
          {[["📍", "Location", "1121 Costanza Lakeside, Lake Como"], ["📞", "Phone", "+(123) 456 – 789 00"], ["✉️", "Email", "hi@wedfully.com"], ["🕘", "Working Hours", "Mon – Sat, 10:00 AM – 7:00 PM"]].map(([ic, t, v]) => (
            <div className="citem" key={t}><span>{ic}</span><div><h5>{t}</h5><p>{v}</p></div></div>
          ))}
        </div>
        <form className="cform reveal" onSubmit={(e) => { e.preventDefault(); setSent(true); }}>
          <span className="cn tl">❦</span><span className="cn tr">❦</span><span className="cn bl2">❦</span><span className="cn br2">❦</span>
          <h3>Send Us a Message</h3>
          <div className="orn">❦ ✿ ❦</div>
          {sent ? <p className="ok">Thank you! We will contact you very soon 💌</p> : <>
            <input required placeholder="Name" /><input required type="email" placeholder="Email" /><input placeholder="Phone" />
            <select defaultValue=""><option value="" disabled>Event Type</option><option>Wedding</option><option>Engagement</option><option>Mehndi</option><option>Reception</option><option>Other</option></select>
            <textarea rows="4" placeholder="Your Message" /><button className="btn sm">Send Message</button></>}
        </form>
      </section>
    </>
  );
}
function Header({ route }) {
  const [solid, setSolid] = useState(false);
  useEffect(() => {
    const f = () => setSolid(window.scrollY > 80);
    f();
    window.addEventListener("scroll", f);
    return () => window.removeEventListener("scroll", f);
  }, []);
  return (
    <header className={"nav" + (solid ? " solid" : "")}>
      <a className="logo" href="#home">RAFA EVENTS</a>
      <nav>{[["Home", "home"], ["Events", "events"], ["Contact Us", "contact"]].map(([n, r]) => <a key={r} href={"#" + r} className={route === r ? "on" : ""}>{n}</a>)}</nav>
      <span />
    </header>
  );
}
function Footer() {
  return (
    <footer style={{
      backgroundImage: `url(${bgFooter})`, // Apni 2nd image ka exact path yahan dein
      backgroundRepeat: "repeat",
      backgroundPosition: "center top",
    }}>
      <div className="container fgrid">
        <div className="row">
          <div className="col-sm-12 col-md-3 col-lg-3">
            <b className="logo big"><img src={logoWhite} alt="Rafa Events logo" /></b>
          </div>
          <div className="col-sm-12 col-md-3 col-lg-3" style={{ paddingTop: "15px" }}>
            <h6>Quick Links</h6>
            <a href="#home">Why Hire A Planner?</a>
            <a href="#home">How Can I Make An</a>
            <a href="#home">Appointment?</a>
            <a href="#home">How To Choose A Venue</a>
            <a href="#home">Event Catalogue</a>
          </div>
          <div className="col-sm-12 col-md-3 col-lg-3" style={{ paddingTop: "15px" }}>
            <h6>About Us</h6><span>Bridesmaids</span><span>November 12, 2026</span><span>Groomsmen</span>
          </div>
          <div className="col-sm-12 col-md-3 col-lg-3" style={{ paddingTop: "15px" }}>
            <h6>Location</h6><span>Costanza Lake</span><span>+(123) 456 – 789 00</span><span>hi@wedfully.com</span>
          </div>
        </div>
        <p className="copy">© 2026 Asad. All rights reserved.</p>
      </div>
    </footer>
  );
}
const getRoute = () => { const h = window.location.hash.slice(1); return h === "events" || h === "contact" ? h : "home"; };
export default function App() {
  const [route, setRoute] = useState(getRoute);
  useEffect(() => {
    // Slow-motion smooth scroll
    const lenis = new Lenis({ lerp: 0.08, wheelMultiplier: 0.7, touchMultiplier: 1.2 });
    let raf; const loop = (t) => { lenis.raf(t); raf = requestAnimationFrame(loop); };
    raf = requestAnimationFrame(loop);
    const onHash = () => {
      const r = getRoute(), id = window.location.hash.slice(1); setRoute(r);
      setTimeout(() => { const el = r === "home" && id && document.getElementById(id); el ? lenis.scrollTo(el) : lenis.scrollTo(0, { immediate: true }); }, 80);
    };
    window.addEventListener("hashchange", onHash);
    return () => { window.removeEventListener("hashchange", onHash); cancelAnimationFrame(raf); lenis.destroy(); };
  }, []);
  return (
    <>
      <Header route={route} />
      {route === "events" ? <Events key="e" /> : route === "contact" ? <Contact key="c" /> : <Home key="h" />}
      <Footer />
    </>
  );
}
