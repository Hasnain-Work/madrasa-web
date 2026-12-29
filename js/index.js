const $ = (s) => document.querySelector(s),
  $$ = (s) => [...document.querySelectorAll(s)];
const PHONE = "";
if (PHONE) $("#call").href = "tel:+" + PHONE;
$("#yr").textContent = new Date().getFullYear();

const coursesImages = [
  "https://images.unsplash.com/photo-1712249239085-2161afc54d60?w=500&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=NHwxMjA3fDA%3D",
  "https://images.unsplash.com/photo-1609599006353-e629aaabfeae?w=500&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=NHwxMjA3fDA%3D",
  "https://images.unsplash.com/photo-1791340325386-1d41d4a3581b?w=500&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=NHwxMjA3fDA%3D",
  "./images/inside/p6.jpeg",
  "https://images.unsplash.com/photo-1497633762265-9d179a990aa6?w=900&q=80",
  "https://images.unsplash.com/photo-1503454537195-1dcabb73ffb9?w=900&q=80",
];

$("#cg").innerHTML = [
  [
    "book-quran",
    "Hifz Program",
    "Memorize the Quran with daily lessons and revision.",
  ],
  [
    "book-open",
    "Nazra Program",
    "Learn to read the Quran correctly from the start.",
  ],
  [
    "language",
    "Arabic Language Course (First Year)",
    "Learn Arabic reading, writing, speaking, grammar, and comprehension skills.",
  ],
  [
    "book",
    "English Course",
    "Improve English speaking, reading, writing, and grammar skills.",
  ],
  [
    "rotate",
    "Matric Education (Up to Class 10)",
    "Develop strong academic skills through quality education up to matric level.",
  ],
]
  .map(
    (c, k) =>
      `<article>
    <img
        loading="lazy"
        src="${coursesImages[k % coursesImages.length]}"
        alt="${c[1]}"
        class="card-image" >
    <i class="fa-solid fa-${c[0]}"></i>
    <h3>${c[1]}</h3>
    <p>${c[2]}</p>
    <a href="#contact" data-c="${c[1]}">Learn more</a>
</article>`,
  )
  .join("");
$$("[data-c]").forEach(
  (a) =>
    (a.onclick = () =>
      ($("#form").m.value =
        `Please send me details about the ${a.dataset.c}.`)),
);

[
  [
    "./images/inside/p4.jpeg",
    "Quran learning",
  ],
  [
    "./images/inside/p6.jpeg",
    "Quran lessons",
  ],
  [
    "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQgMTYNK5E4XNPkb4HEizrorP732nmCE3GmjLf_iRblOA&s=10",
    "Classrooms",
  ],
  [
    "./images/inside/p9.jpeg",
    "Quran completion",
  ],
  ["./images/m-1.png", "Student quarters"],
  ["./images/m2.jpeg", "Masjid namaz"],
].forEach(([src, t]) => {
  const b = document.createElement("button");
  b.ariaLabel = "Enlarge: " + t;
  b.innerHTML = `<img loading="lazy" src="${src}" alt="${t}">`;
  b.onclick = () => {
    $("#box img").src = b.firstChild.src;
    $("#box img").alt = t;
    $("#box p").textContent = t;
    $("#box").showModal();
  };
  $("#gal").append(b);
});

const slides = $$(".slide");
let i = 0,
  timer;
const show = (n) => {
  slides[i].classList.remove("on");
  i = (n + slides.length) % slides.length;
  slides[i].classList.add("on");
};
const play = () => {
  clearInterval(timer);
  timer = setInterval(() => show(i + 1), 6000);
  $("#pause i").className = "fa-solid fa-pause";
  $("#pause").ariaLabel = "Pause slides";
};
const stop = () => {
  clearInterval(timer);
  timer = null;
  $("#pause i").className = "fa-solid fa-play";
  $("#pause").ariaLabel = "Play slides";
};
$("#prev").onclick = () => {
  show(i - 1);
  if (timer) play();
};
$("#next").onclick = () => {
  show(i + 1);
  if (timer) play();
};
$("#pause").onclick = () => (timer ? stop() : play());
matchMedia("(prefers-reduced-motion:reduce)").matches ? stop() : play();

const menu = $(".menu"),
  tog = $("#tog");
const setMenu = (o) => {
  menu.classList.toggle("open", o);
  tog.setAttribute("aria-expanded", o);
};
tog.onclick = () => setMenu(!menu.classList.contains("open"));
menu.onclick = (e) => {
  if (e.target.closest("a")) setMenu(false);
};

const links = $$('.menu a[href^="#"]');
const spy = () => {
  let cur = "home";
  links.forEach((a) => {
    const id = a.hash.slice(1);
    if ($("#" + id).getBoundingClientRect().top < 150) cur = id;
  });
  links.forEach((a) => a.classList.toggle("on", a.hash === "#" + cur));
};
addEventListener("scroll", spy, { passive: true });
spy();

function updateActivePrayer() {
  const parts = new Intl.DateTimeFormat("en-US", {
    timeZone: "Asia/Karachi",
    weekday: "short",
    hour: "numeric",
    minute: "numeric",
    hourCycle: "h23",
  }).formatToParts(new Date());
  const get = (type) => parts.find((p) => p.type === type).value;

  const now = Number(get("hour")) * 60 + Number(get("minute"));
  const isFriday = get("weekday") === "Fri";

  const prayers = [...document.querySelectorAll(".times > div")].map((el) => {
    const name = el.querySelector("b").textContent.trim();
    const [, h, m, ap] = el.textContent.match(/(\d{1,2}):(\d{2})\s*(AM|PM)/i);
    const min =
      ((h % 12) + (ap.toUpperCase() === "PM" ? 12 : 0)) * 60 + Number(m);
    el.classList.remove("active");
    return { el, name, min };
  });

  const zuhr = prayers.find((p) => p.name === "Zuhr");
  const jummah = prayers.find((p) => p.name === "Jummah");
  if (isFriday) jummah.min = zuhr.min;

  const list = prayers
    .filter((p) => p.name !== (isFriday ? "Zuhr" : "Jummah"))
    .sort((a, b) => a.min - b.min);

  const current =
    list.filter((p) => p.min <= now).pop() || list[list.length - 1];
  current.el.classList.add("active");
}

updateActivePrayer();
setInterval(updateActivePrayer, 30000);
