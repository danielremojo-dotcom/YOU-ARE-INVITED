const WEDDING = {
  bride: "Mary Rose", groom: "Bernard",
  occasion: "Intimate Civil Wedding",
  date: new Date("2026-12-17T07:00:00+08:00"),
  timeZone: "Asia/Manila",
  hours: 3,
  venue: "CABS Dep Ed Hall",
  location: "CABS Dep Ed Hall",
  dressCode: "Formal attire.",
  reminder: "Please be seated 30 minutes before the ceremony.",
  song: "music/song.mp3"
};

const $ = (s, r = document) => r.querySelector(s);
const $$ = (s, r = document) => [...r.querySelectorAll(s)];
const reduced = matchMedia("(prefers-reduced-motion: reduce)").matches;
const pad = n => String(n).padStart(2, "0");
const fmt = o => WEDDING.date.toLocaleDateString("en-US", { timeZone: WEDDING.timeZone, ...o });

$$("[data-bride]").forEach(e => e.textContent = WEDDING.bride);
$$("[data-groom]").forEach(e => e.textContent = WEDDING.groom);
const dateStr = fmt({ weekday: "long", month: "long", day: "numeric", year: "numeric" });
const shortDate = fmt({ month: "long", day: "numeric", year: "numeric" });
const timeStr = WEDDING.date.toLocaleTimeString("en-US", { timeZone: WEDDING.timeZone, hour: "numeric", minute: "2-digit" });
$("#f-date").textContent = dateStr;
$("#f-time").textContent = timeStr;
$("#f-venue").textContent = WEDDING.venue;
$("#d-c-time").textContent = `${dateStr}, ${timeStr}`;
$("#bd-wd").textContent = fmt({ weekday: "long" });
$("#bd-day").textContent = fmt({ day: "numeric" });
$("#bd-mo").textContent = fmt({ month: "long" });
$("#bd-yr").textContent = fmt({ year: "numeric" });
$("#foot-date").textContent = shortDate;
$("#i-date").textContent = shortDate;

(function particles() {
  if (reduced) return;
  const c = $("#particles"), ctx = c.getContext("2d");
  let w, h, last = 0;
  const size = () => {
    const r = Math.min(devicePixelRatio || 1, 1.5);
    w = innerWidth; h = innerHeight; c.width = w * r; c.height = h * r;
    ctx.setTransform(r, 0, 0, r, 0, 0);
  };
  size();
  addEventListener("resize", size);
  const dots = Array.from({ length: innerWidth < 700 ? 20 : 40 }, (_, i) => ({
    x: Math.random() * w, y: Math.random() * h, r: Math.random() * 2 + .8,
    s: Math.random() * .6 + .24, d: Math.random() * 6, star: i % 4 === 0
  }));
  const star = (x, y, r) => {
    ctx.moveTo(x, y - r);
    ctx.quadraticCurveTo(x, y, x + r, y); ctx.quadraticCurveTo(x, y, x, y + r);
    ctx.quadraticCurveTo(x, y, x - r, y); ctx.quadraticCurveTo(x, y, x, y - r);
  };
  const tick = t => {
    requestAnimationFrame(tick);
    if (t - last < 32) return;
    last = t;
    ctx.clearRect(0, 0, w, h);
    for (const p of dots) {
      p.y -= p.s; p.x += Math.sin(t / 2000 + p.d) * .6;
      if (p.y < -10) { p.y = h + 10; p.x = Math.random() * w; }
      const tw = .5 + .5 * Math.sin(t / 700 + p.d);
      ctx.beginPath();
      if (p.star) { star(p.x, p.y, 3 + p.r * 2.2 * tw); ctx.fillStyle = `rgba(214,184,116,${.35 + .5 * tw})`; }
      else { ctx.arc(p.x, p.y, p.r, 0, 6.3); ctx.fillStyle = `rgba(200,169,106,${.2 + .3 * tw})`; }
      ctx.fill();
    }
  };
  requestAnimationFrame(tick);
})();

$$(".cards").forEach(g => [...g.children].forEach((c, i) => c.style.setProperty("--d", i * .14 + "s")));
$$(".count").forEach(g => [...g.children].forEach((c, i) => c.style.setProperty("--d", i * .12 + "s")));

const idleIO = new IntersectionObserver(
  es => es.forEach(e => e.target.classList.toggle("idle", !e.isIntersecting)),
  { rootMargin: "120px" }
);
$$(".hero,.quote,#date,#details,#countdown").forEach(el => idleIO.observe(el));

const revealIO = new IntersectionObserver(
  es => es.forEach(e => { if (e.isIntersecting) { e.target.classList.add("in"); revealIO.unobserve(e.target); } }),
  { threshold: .15 }
);
const watchReveals = () => $$(".reveal").forEach(el => revealIO.observe(el));

(function scrollEffects() {
  const bg = $("[data-parallax]"), bar = $("#progress");
  const parallax = !reduced && matchMedia("(hover:hover)").matches;
  let queued = false;
  addEventListener("scroll", () => {
    if (queued) return;
    queued = true;
    requestAnimationFrame(() => {
      if (parallax) bg.style.transform = `translateY(${scrollY * bg.dataset.parallax}px)`;
      const max = document.documentElement.scrollHeight - innerHeight;
      bar.style.transform = `scaleX(${max > 0 ? Math.min(1, scrollY / max) : 0})`;
      queued = false;
    });
  }, { passive: true });
})();

(function countdown() {
  const el = { d: $("#c-d"), h: $("#c-h"), m: $("#c-m"), s: $("#c-s") };
  const update = () => {
    const s = Math.floor(Math.max(0, WEDDING.date - Date.now()) / 1000);
    el.d.textContent = Math.floor(s / 86400);
    el.h.textContent = pad(Math.floor(s % 86400 / 3600));
    el.m.textContent = pad(Math.floor(s % 3600 / 60));
    el.s.textContent = pad(s % 60);
  };
  update();
  setInterval(update, 1000);
})();

(function calendar() {
  const title = `${WEDDING.occasion}: ${WEDDING.bride} & ${WEDDING.groom}`;
  const start = WEDDING.date, end = new Date(+start + WEDDING.hours * 3600e3);
  const utc = d => d.toISOString().replace(/[-:]/g, "").replace(/\.\d{3}/, "");
  const details = [
    `${WEDDING.bride} & ${WEDDING.groom} invite you to their ${WEDDING.occasion.toLowerCase()}, a small gathering of family and close friends.`, "",
    `Civil ceremony: ${dateStr} at ${timeStr}`, `Venue: ${WEDDING.location}`,
    `Dress code: ${WEDDING.dressCode}`, `Reminder: ${WEDDING.reminder}`
  ].join("\n");
  const enc = encodeURIComponent;
  $("#cal-g").href = `https://calendar.google.com/calendar/render?action=TEMPLATE&text=${enc(title)}&dates=${utc(start)}/${utc(end)}&details=${enc(details)}&location=${enc(WEDDING.location)}`;
  $("#cal-o").href = `https://outlook.live.com/calendar/0/deeplink/compose?path=%2Fcalendar%2Faction%2Fcompose&rru=addevent&subject=${enc(title)}&startdt=${enc(start.toISOString())}&enddt=${enc(end.toISOString())}&body=${enc(details)}&location=${enc(WEDDING.location)}`;
  $("#cal-m").href = `https://outlook.office.com/calendar/0/deeplink/compose?path=%2Fcalendar%2Faction%2Fcompose&rru=addevent&subject=${enc(title)}&startdt=${enc(start.toISOString())}&enddt=${enc(end.toISOString())}&body=${enc(details)}&location=${enc(WEDDING.location)}`;
  $("#cal-y").href = `https://calendar.yahoo.com/?v=60&title=${enc(title)}&st=${utc(start)}&et=${utc(end)}&desc=${enc(details)}&in_loc=${enc(WEDDING.location)}`;
  const esc = s => s.replace(/\\/g, "\\\\").replace(/\n/g, "\\n").replace(/,/g, "\\,").replace(/;/g, "\\;");
  const ics = ["BEGIN:VCALENDAR", "VERSION:2.0", "PRODID:-//Wedding Invitation//EN", "BEGIN:VEVENT",
    `UID:${utc(start)}@wedding-invitation`, `DTSTAMP:${utc(new Date())}`, `DTSTART:${utc(start)}`, `DTEND:${utc(end)}`,
    `SUMMARY:${esc(title)}`, `DESCRIPTION:${esc(details)}`, `LOCATION:${esc(WEDDING.location)}`,
    "BEGIN:VALARM", "TRIGGER:-P1D", "ACTION:DISPLAY", "DESCRIPTION:Wedding tomorrow", "END:VALARM", "END:VEVENT", "END:VCALENDAR"].join("\r\n");
  const blob = new Blob([ics], { type: "text/calendar;charset=utf-8" }), icsUrl = URL.createObjectURL(blob);
  $("#cal-a").href = icsUrl;
  $("#cal-x").addEventListener("click", () => {
    const file = new File([blob], "wedding.ics", { type: "text/calendar" });
    if (navigator.canShare && navigator.canShare({ files: [file] })) navigator.share({ files: [file], title }).catch(() => {});
    else { const a = document.createElement("a"); a.href = icsUrl; a.download = "wedding.ics"; document.body.appendChild(a); a.click(); a.remove(); }
  });

  const btn = $("#cal-btn"), menu = $("#cal-menu");
  const toggle = open => { menu.hidden = !open; btn.setAttribute("aria-expanded", open); };
  menu.addEventListener("click", () => setTimeout(() => toggle(false), 150));
  btn.addEventListener("click", e => { e.stopPropagation(); toggle(menu.hidden); });
  document.addEventListener("click", e => { if (!menu.contains(e.target)) toggle(false); });
  addEventListener("keydown", e => { if (e.key === "Escape") toggle(false); });
})();

function createMusic(src) {
  const audio = new Audio(src);
  audio.loop = true; audio.preload = "auto"; audio.volume = 0;
  let playing = false, vol = .4, fade, failed = false;
  const ramp = to => {
    clearInterval(fade);
    fade = setInterval(() => {
      const d = to - audio.volume;
      if (Math.abs(d) < .03) { audio.volume = to; clearInterval(fade); return; }
      audio.volume = Math.max(0, Math.min(1, audio.volume + Math.sign(d) * .03));
    }, 60);
  };
  audio.addEventListener("error", () => { failed = true; playing = false; $("#music").hidden = true; });
  return {
    get playing() { return playing; }, get muted() { return audio.muted; }, get failed() { return failed; },
    play() { if (playing) return; playing = true; audio.play().then(() => ramp(vol)).catch(() => { playing = false; syncMusicUI(); }); },
    pause() { playing = false; ramp(0); setTimeout(() => { if (!playing) audio.pause(); }, 1000); },
    toggleMute() { audio.muted = !audio.muted; },
    setVolume(v) { vol = v; if (playing) ramp(v); }
  };
}
const music = createMusic(WEDDING.song);
const playBtn = $("#m-play"), muteBtn = $("#m-mute");
function syncMusicUI() {
  playBtn.textContent = music.playing ? "Pause" : "Play";
  playBtn.setAttribute("aria-label", music.playing ? "Pause music" : "Play music");
  muteBtn.textContent = music.muted ? "Unmute" : "Mute";
  muteBtn.setAttribute("aria-label", music.muted ? "Unmute music" : "Mute music");
}
playBtn.addEventListener("click", () => { music.playing ? music.pause() : music.play(); syncMusicUI(); });
muteBtn.addEventListener("click", () => { music.toggleMute(); syncMusicUI(); });
$("#m-vol").addEventListener("input", e => music.setVolume(+e.target.value));

(function enterSequence() {
  const intro = $("#intro"), site = $("#site"), btn = $("#enter");
  btn.addEventListener("click", () => {
    btn.disabled = true;
    intro.classList.add("leave");
    site.classList.add("show");
    site.removeAttribute("aria-hidden");
    document.body.classList.remove("locked");
    scrollTo(0, 0);
    setTimeout(() => { $("#music").hidden = music.failed; music.play(); syncMusicUI(); }, 150);
    setTimeout(watchReveals, 450);
    setTimeout(() => intro.remove(), 2300);
  }, { once: true });
})();
