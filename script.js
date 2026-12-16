
const puzzles = [
  {
    title: "Prvi trag",
    category: "MESTO",
    question: "Imam vrh, ali nisam zgrada. Zimi nosim belo, a leti zeleno. Ljudi dolaze kod mene zbog avanture, odmora i čistog vazduha. Šta sam?",
    answer: ["planina"],
    hint: "Možeš da se penješ na mene, a često me prekriva sneg."
  },
  {
    title: "Drugi trag",
    category: "LOGIKA",
    question: "Pronađi broj koji nedostaje u nizu:",
    extra: "2 · 6 · 12 · 20 · 30 · ?",
    answer: ["42"],
    hint: "Razlike između brojeva su 4, 6, 8, 10…"
  },
  {
    title: "Treći trag",
    category: "PUTOVANJE",
    question: "Uvek putujem s tobom, ali nikada ne biram destinaciju. Čuvam tvoje stvari, zatvaram se rajsferšlusom i otvaram tek kada stigneš. Šta sam?",
    answer: ["kofer"],
    hint: "Pakuješ odeću u mene."
  },
  {
    title: "Četvrti trag",
    category: "ŠIFRA",
    question: "Svako slovo je pomereno za jedno mesto unapred. Vrati slova korak unazad: T O F H.",
    answer: ["sneg"],
    hint: "Reč opisuje ono što se nadamo da ćemo zateći na planini."
  },
  {
    title: "Peti trag",
    category: "ZAVRŠNI KOD",
    question: "Koliko meseci ima godina? Pomnoži taj broj sa brojem noći u jednom vikendu.",
    answer: ["24"],
    hint: "Godina ima 12 meseci, a ovde računamo dve noći."
  }
];

// Prave fotografije sa oglasa za Koljebu Ikica i Makica.
// Ako direktne adrese prestanu da rade, zameni ih novim URL-ovima.
const photoBackgrounds = [
  "https://media.smestajusrbiji.rs/variants/c690a829-ac82-4732-a0bd-0ec1765c928c/medium.webp",
  "https://media.smestajusrbiji.rs/variants/c5a505fa-72bc-4bee-981e-dc04cb293030/medium.webp",
  "https://media.smestajusrbiji.rs/variants/1802cd42-6ec4-4ae6-a9e8-eee372df7acf/medium.webp",
  "https://media.smestajusrbiji.rs/variants/e0b6d537-8022-4f13-a6bc-f54e123f40dc/medium.webp",
  "https://media.smestajusrbiji.rs/variants/c690a829-ac82-4732-a0bd-0ec1765c928c/medium.webp"
];

let current = 0;

const $ = id => document.getElementById(id);

$("startButton").addEventListener("click", () => {
  $("intro").classList.add("hidden");
  $("game").classList.remove("hidden");
  render();
});

function render() {
  const p = puzzles[current];

  $("stageLabel").textContent =
    `TRAG ${current + 1} OD ${puzzles.length}`;

  $("progressText").textContent =
    `${Math.round(current / puzzles.length * 100)}%`;

  $("progressBar").style.width =
    `${current / puzzles.length * 100}%`;

  $("category").textContent = p.category;
  $("questionTitle").textContent = p.title;
  $("questionText").textContent = p.question;

  $("extra").textContent = p.extra || "";
  $("extra").classList.toggle("hidden", !p.extra);

  $("puzzleScene").style.backgroundImage =
    `linear-gradient(rgba(5,12,20,.2),rgba(5,12,20,.55)),url("${photoBackgrounds[current]}")`;

  $("puzzleScene").classList.toggle("snowing", p.answer.includes("sneg"));

  $("answer").value = "";
  $("feedback").textContent = "";
  $("hint").textContent = "";
  $("hint").classList.add("hidden");

  $("answer").focus();
}

$("answerForm").addEventListener("submit", event => {
  event.preventDefault();

  const value = $("answer").value.trim().toLocaleLowerCase("sr-Latn");
  const p = puzzles[current];

  if (p.answer.includes(value)) {

    current++;

    if (current === puzzles.length) {

      $("progressText").textContent = "100%";
      $("progressBar").style.width = "100%";

      $("game").classList.add("hidden");
      $("finish").classList.remove("hidden");
      showTravelPhoto();

      window.scrollTo({ top: 0, behavior: "smooth" });

    } else {

      $("feedback").textContent =
        "Tačno! Otključan je sledeći trag. ✨";

      window.setTimeout(render, 650);
    }

  } else {

    $("feedback").textContent =
      "Nije baš to. Probaj ponovo ili zatraži nagoveštaj.";

  }
});

$("hintButton").addEventListener("click", () => {

  $("hint").textContent = puzzles[current].hint;
  $("hint").classList.remove("hidden");

});

$("saveTripButton").addEventListener("click", () => {

  $("saveTripButton").disabled = true;
  $("finish").classList.add("hidden");
  $("countdown").classList.remove("hidden");
  window.scrollTo({ top: 0, behavior: "smooth" });

  // Odbrojavanje 3, 2, 1 pre otkrivanja pravog iznenađenja.
  let n = 3;
  const tick = () => {
    const el = $("countdownNumber");
    el.textContent = n;
    el.classList.remove("tick");
    void el.offsetWidth;
    el.classList.add("tick");
    n--;
    window.setTimeout(n > 0 ? tick : reveal, 1000);
  };
  const reveal = () => {
    $("countdown").classList.add("hidden");
    $("realReveal").classList.remove("hidden");
  };
  tick();

});

// Ako assets/real-surprise.png još nije postavljena, sakrij okvir umesto pokvarene slike.
const surpriseImg = $("realSurpriseImg");
const hideSurpriseArt = () => $("realSurpriseArt").classList.add("hidden");
surpriseImg.addEventListener("error", hideSurpriseArt);
if (surpriseImg.complete && surpriseImg.naturalWidth === 0) hideSurpriseArt();

// Fotografija Tare na kartici lažnog putovanja; prikazuje se samo ako se učita.
function showTravelPhoto() {
  const url = photoBackgrounds[1];
  const img = new Image();
  img.onload = () => {
    $("travelPhoto").style.backgroundImage = `url("${url}")`;
    $("travelPhoto").classList.remove("hidden");
  };
  img.src = url;
}
