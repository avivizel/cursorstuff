/* המנעול הבא — ניווט, מחשבון מוסקה, מילון וחידון */

(function () {
  "use strict";

  const nav = document.getElementById("site-nav");
  const toggle = document.querySelector(".nav-toggle");
  const navLinks = nav ? nav.querySelectorAll("a[href^='#']") : [];

  function setNav(open) {
    if (!nav || !toggle) return;
    nav.classList.toggle("open", open);
    toggle.setAttribute("aria-expanded", open ? "true" : "false");
    document.body.style.overflow = open ? "hidden" : "";
  }

  if (toggle) {
    toggle.addEventListener("click", () => setNav(!nav.classList.contains("open")));
  }
  navLinks.forEach((a) => a.addEventListener("click", () => setNav(false)));
  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape") setNav(false);
  });

  const sections = [...document.querySelectorAll("main section[id]")];
  function spy() {
    const y = window.scrollY + 90;
    let current = sections[0]?.id;
    for (const s of sections) {
      if (s.offsetTop <= y) current = s.id;
    }
    navLinks.forEach((a) => {
      const on = a.getAttribute("href") === "#" + current;
      if (on) a.setAttribute("aria-current", "true");
      else a.removeAttribute("aria-current");
    });
  }
  window.addEventListener("scroll", spy, { passive: true });
  spy();

  /* Mosca inequality: if x + y > z, already late */
  const mx = document.getElementById("mx");
  const my = document.getElementById("my");
  const mz = document.getElementById("mz");
  const mxv = document.getElementById("mx-v");
  const myv = document.getElementById("my-v");
  const mzv = document.getElementById("mz-v");
  const out = document.getElementById("mosca-out");
  const segX = document.getElementById("seg-x");
  const segY = document.getElementById("seg-y");
  const marker = document.getElementById("marker-z");

  function years(n) {
    if (n === 1) return "שנה אחת";
    if (n === 2) return "שנתיים";
    return n + " שנים";
  }

  function updateMosca() {
    if (!mx || !my || !mz) return;
    const x = Number(mx.value);
    const y = Number(my.value);
    const z = Number(mz.value);
    mxv.textContent = years(x);
    myv.textContent = years(y);
    mzv.textContent = years(z);
    const max = 50;
    const xPct = (x / max) * 100;
    const yPct = (y / max) * 100;
    const zPct = Math.min((z / max) * 100, 100);
    segX.style.width = xPct + "%";
    segY.style.width = yPct + "%";
    segY.style.insetInlineStart = xPct + "%";
    marker.style.insetInlineStart = zPct + "%";
    const late = x + y > z;
    out.className = "mosca-out " + (late ? "late" : "ok");
    out.textContent = late
      ? "לפי הניחוש הזה כבר מאחרים: חיי המדף של הסוד ועוד זמן המעבר גדולים מהזמן עד Q-Day."
      : "לפי הניחוש הזה עוד אפשר להספיק — אם מתחילים את המעבר בזמן.";
  }
  [mx, my, mz].forEach((el) => el && el.addEventListener("input", updateMosca));
  updateMosca();

  /* Glossary filter */
  const search = document.getElementById("glossary-search");
  const terms = [...document.querySelectorAll(".term")];
  if (search) {
    search.addEventListener("input", () => {
      const q = search.value.trim().toLowerCase();
      terms.forEach((t) => {
        t.classList.toggle("hidden", q !== "" && !t.textContent.toLowerCase().includes(q));
      });
    });
  }

  /* Quiz */
  const questions = [
    {
      q: "מה הצפנה עושה להודעה?",
      options: [
        "הופכת אותה לג׳יבריש שרק מי שיש לו את המפתח הנכון יכול לקרוא.",
        "מוחקת אותה אחרי כמה שניות, כמו סטורי.",
        "שולחת אותה רק דרך לוויין, כדי שאי אפשר יהיה ליירט אותה."
      ],
      answer: 0,
      explain: "הצפנה לא משמידה את ההודעה. היא נועלת אותה. בלי המפתח רואים ג׳יבריש, ועם המפתח חוזרים לטקסט המקורי. (קריפטוגרפיה כוללת גם חתימות וגיבוב — הצפנה היא רק שמירת הסוד.)"
    },
    {
      q: "איזה סוג הצפנה מחשב קוונטי גדול (עם אלגוריתם של שור) שובר לגמרי?",
      options: [
        "AES-256, מנעול המפתח המשותף שמגן על רוב הנתונים אחרי שהשיחה כבר התחילה.",
        "RSA ועקומים אליפטיים — ההצפנה הציבורית שמשמשת להסכים על מפתח ולהוכיח זהות.",
        "פונקציות גיבוב כמו SHA-256, שהופכות קובץ לטביעת אצבע קצרה."
      ],
      answer: 1,
      explain: "שור שובר את החידה החד־כיוונית של RSA ושל עקומים אליפטיים — ברגע שיהיה מחשב גדול ואמין מספיק. AES וגיבוב נחלשים קצת (אלגוריתם גרובר: בקירוב חצי מסיביות הביטחון), אבל לא נשברים באותו אופן. לכן ממליצים על מפתחות ארוכים כמו AES-256."
    },
    {
      q: "מה הפירוש של Harvest now, decrypt later?",
      options: [
        "לגנוב מחשב קוונטי ממעבדה ולפענח הודעות באותו לילה.",
        "להקליט היום תעבורה מוצפנת, לשמור אותה במגירה, ולפתוח אותה בעתיד כשיהיה מחשב חזק מספיק.",
        "לשלוח את המפתח הפרטי לחבר בכיתה, כדי שיוכל לקרוא הודעות בשמכם."
      ],
      answer: 1,
      explain: "ההתקפה כבר קורית בלי מחשב קוונטי: מי שאוסף עכשיו תעבורה שננעלה ב־RSA או בעקומים יוכל לקרוא אותה ביום Q-Day. לכן מחליפים את שלב ההסכמה על מפתח (ML-KEM) לפני שהמחשב הגדול מגיע."
    },
    {
      q: "מה זה Post-Quantum Cryptography (PQC)?",
      options: [
        "תוכנה רגילה על מחשבים רגילים, עם חידות מתמטיקה שמחשב קוונטי לא יודע לקצר — עד כמה שידוע.",
        "הצפנה שרצה רק בתוך מחשב קוונטי, ולכן הטלפון שלכם לא יכול להשתמש בה.",
        "אותו דבר כמו QKD: שליחת מפתחות בעזרת פוטונים וציוד פיזיקלי מיוחד."
      ],
      answer: 0,
      explain: "PQC ≠ הצפנה קוונטית. אין צורך בחומרה קוונטית. אלה אלגוריתמים חדשים שרצים בדפדפן, בשרת ובטלפון. QKD הוא סיפור אחר לגמרי."
    },
    {
      q: "איזה תקן של NIST מחליף בעיקר את ההסכמה על מפתח, ומגן מפני Harvest now, decrypt later?",
      options: [
        "SLH-DSA (FIPS 205) — חתימה שמבוססת רק על פונקציות גיבוב.",
        "ML-DSA (FIPS 204) — חתימה כללית במקום RSA או ECDSA.",
        "ML-KEM (FIPS 203) — איך שני מחשבים מסכימים על מפתח סודי משותף."
      ],
      answer: 2,
      explain: "ML-KEM (לשעבר Kyber, FIPS 203) הוא מנגנון עטיפת מפתח. הוא מחליף את RSA/ECDH בתחילת החיבור. ML-DSA ו־SLH-DSA הם חתימות: הן מוכיחות מי שלח, לא נועלות את תוכן השיחה."
    },
    {
      q: "כשאומרים שאלגוריתם הוא «גלקטי», למה מתכוונים?",
      options: [
        "שהוא שובר בפועל את ML-KEM בדפדפן שלכם, כבר היום.",
        "שהוא מהיר יותר על הנייר, אבל רק על קלטים ענקיים שלא נכנסים לכדור הארץ — ולכן לא מעשי.",
        "שנאס״א בנתה אותו כדי להגן על לוויינים מפני מחשבים קוונטיים."
      ],
      answer: 1,
      explain: "זה סדק אמיתי בתיאוריה, לא פריצה מעשית. אף אחד לא קורא איתו את התעבורה שלכם. אבל בהתקפות יש כלל ישן: הן רק משתפרות. לכן ממהרים להחליף, משתמשים בהכלאה, ומשאירים אפשרות להחליף אלגוריתם."
    }
  ];

  const qEl = document.getElementById("q-text");
  const optEl = document.getElementById("options");
  const fbEl = document.getElementById("feedback");
  const nextBtn = document.getElementById("next-q");
  const restartBtn = document.getElementById("restart-q");
  const progressBar = document.getElementById("q-progress");
  const qIndex = document.getElementById("q-index");
  const quizCard = document.getElementById("quiz-card");
  const scoreCard = document.getElementById("score-card");
  const scoreNum = document.getElementById("score-num");
  const scoreMsg = document.getElementById("score-msg");

  let i = 0;
  let score = 0;
  let locked = false;

  function renderQ() {
    locked = false;
    const item = questions[i];
    qEl.textContent = item.q;
    qIndex.textContent = "שאלה " + (i + 1) + " מתוך " + questions.length;
    progressBar.style.width = (i / questions.length) * 100 + "%";
    fbEl.hidden = true;
    fbEl.textContent = "";
    fbEl.className = "feedback";
    nextBtn.hidden = true;
    nextBtn.textContent = "לשאלה הבאה";
    optEl.innerHTML = "";
    item.options.forEach((text, idx) => {
      const b = document.createElement("button");
      b.type = "button";
      b.className = "option";
      b.textContent = text;
      b.addEventListener("click", () => choose(idx, b));
      optEl.appendChild(b);
    });
  }

  function choose(idx) {
    if (locked) return;
    locked = true;
    const item = questions[i];
    const buttons = [...optEl.querySelectorAll(".option")];
    buttons.forEach((b, n) => {
      b.disabled = true;
      if (n === item.answer) b.classList.add("correct");
      if (n === idx && idx !== item.answer) b.classList.add("wrong");
    });
    const ok = idx === item.answer;
    if (ok) score += 1;
    fbEl.hidden = false;
    fbEl.className = "feedback " + (ok ? "ok" : "no");
    fbEl.textContent = (ok ? "נכון. " : "לא הפעם. ") + item.explain;
    nextBtn.hidden = false;
    nextBtn.textContent = i === questions.length - 1 ? "לסיום" : "לשאלה הבאה";
    progressBar.style.width = ((i + 1) / questions.length) * 100 + "%";
  }

  function finish() {
    quizCard.hidden = true;
    scoreCard.hidden = false;
    scoreNum.textContent = score + " / " + questions.length;
    const ratio = score / questions.length;
    scoreMsg.textContent =
      ratio === 1
        ? "מושלם. אפשר להסביר את זה גם למי שיושב בספסל ליד."
        : ratio >= 0.67
          ? "יפה מאוד. עוד מבט קצר למילון — ואתם מסודרים."
          : "התחלה טובה. גללו למעלה, קראו עוד קצת, ונסו שוב.";
  }

  if (nextBtn) {
    nextBtn.addEventListener("click", () => {
      if (i >= questions.length - 1) finish();
      else {
        i += 1;
        renderQ();
      }
    });
  }
  if (restartBtn) {
    restartBtn.addEventListener("click", () => {
      i = 0;
      score = 0;
      quizCard.hidden = false;
      scoreCard.hidden = true;
      renderQ();
    });
  }
  if (qEl) renderQ();
})();
