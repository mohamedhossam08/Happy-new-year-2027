/* =====================================================================
   منطقة التعديل السهل (CONFIG) — عدّل الكلام أو ضيف صوتك هنا براحتك
   ===================================================================== */
const CONFIG = {
  // أول يوم عرفنا بعض فيه (سنة، شهر يبدأ من 0 يعني 2 = مارس، يوم)
  startDate: new Date(2026, 2, 11, 0, 0, 0),

// 1) كروت الكلام اللي تحت بعض
  storyCards: [
{
      title: "أول ما دخلتي حياتي",
      hint: "افتحي أول كارت يا ميورة",
      text: `ميورتي.. عاوز أقولك إن من قبل ما أعرفك وأنا كانت أيامي كلها شبه بعض، مفيش أي حاجة جديدة فيها ومفيش فيها أي حاجة بتتغير.
بس أول ما إنتي جيتي ودخلتي حياتي غيّرتي كل حاجة.. كل يوم فرحان بوجودك معايا، وكل يوم بحمد ربنا على وجودك في حياتي وإنه بعتلي أحلى وأجمل نعمة عنده أفضل أشكره عليها العمر كله، إنتي جيتي غيّرتي كل حاجة والله.
يمكن أنا بزعلك كتير مني وساعات بيحصل مني حاجات كتير تضايق، بس والله أنا بحبك حب مهما اتكلمت ومهما قولت عمري ما هقدر أوصف الفرحة والسعادة اللي أنا فيها لما بشوفك مبسوطة وأقدر أفرحك يا نور عيني.
أنا آسف على كل حاجة ومتزعليش مني أبداً، أنا مستعد أحاول عشانك العمر كله والله يا حبيبتي.. ربنا يخليكي ليا ومتحرمش منك أبداً يا أغلى حاجة في حياتي، بحبككك ❤️`,
      voice: ""
    },
{
      title: "إنتي فارقة معايا قد إيه",
      hint: "افتحي الكارت التاني يا نور عيني ❤️",
      text: `عارف إني يمكن مش دايماً بعرف أرتّب الكلام وأقولك اللي جوايا بالظبط، بس حقيقي وجودك جنبي مريّحني أوي.
لما ببقى مضغوط أو مضايق من أي حاجة في يومي، مجرد ما أتكلم معاكي أو أسمع صوتك، بحس إن كل حاجة بتهدى وتهون.
إنتي مش بس حبيبتي يا ميورة، إنتي بجد أكتر حد برتاحله وبطمّن وأنا بكلمه، ومبقتش أعرف أعدّي يومي من غير ما أحكيلك تفاصيله.`,
      voice: ""
    },
    {
      title: "حاجات صغيرة بتفرحني فيكي",
      hint: "افتحي الكارت التالت",
      text: `أكتر حاجة بحبها فيكي إنك على طبيعتك، ضحكتك، هزارك، حتى لما بتزعلي أو تقفشي عليا شوية.. والله بتبقي أحلى حاجة في الدنيا.
بحب اهتمامك وسؤالك عليا، وبحب إنك بتحسّي بيا من نبرة صوتي حتى لو قولتلك أنا تمام.
وجودك في حياتي خلاني حاسس إني محظوظ بجد، وربنا عالم أنا بدعي قد إيه إنه يباركلي فيكي ويفضل جامِعنا على خير.`,
      voice: ""
    },
    {
      title: "لسنتنا الجديدة سوا",
      hint: "آخر كارت هنا ❤️",
      text: `السنة دي خلصت خلاص، وأحلى حاجة طلعت بيها من 2026 كلها هي إنتي يا ميار.
داخلين على 2027 وإحنا سوا، ومش عايز من السنة الجديدة دي أي حاجة غير إنك تفضلي معايا ومبسوطة ومرتاحة، ونعمل فيها ذكريات أحلى وأكتر من اللي فاتت.
كل سنة وإنتي معايا يا أغلى حاجة عندي، ويا رب كل السنين الجاية نعدّيها إيدينا في إيد بعض وما يفرقناش حاجة أبداً ❤️`,
      voice: ""
    }
  ],

  // 2) رسالة هدية بابا نويل الكبيرة
  santaGiftTitle: "أحلى هدية في السنة الجديدة هي انتي 🎄❤️",
  santaGiftMessage: `يا ميار..
لو بابا نويل سألني عايز إيه في 2027، مش هطلب منه غير إنك تفضلي معايا وبخير ومبسوطة.
من يوم 11/3/2026 وانتي بقيتي العيد الحقيقي في حياتي، وبوجودك كل يوم بقى ليه طعم ومعنى تاني.
كل سنة وانتي معايا.. وكل سنة وحبنا بيكبر أكتر وأكتر ❤️`,

  // 3) الجواب المختوم بالقلب
  letterGreeting: "إلى أغلى ما ليا.. ميار ❤️",
  letterBody: `ميورة،
يمكن الكلام عمره ما هيكفي يوصف قد إيه وجودك فارق معايا.
قبل ما أعرفك كانت الأيام شبه بعض، ومن يوم ما دخلتي حياتي والدنيا كلها اتلونت بيكي.
شكراً على كل ضحكة، وكل لحظة حلوة، وكل مرة كنتي فيها سند وونس ليا.
أنا محظوظ بيكي جداً، وبوعدك تفضلي دايماً أهم وأغلى حد في حياتي.`,
  letterSign: "حبيبك للأبد، محمد ❤️",

  // 4) ملاحظات شهور 2026 المنورة (من شهر 4 لـ 12)
  brightMonths: [
    { num: 4,  name: "أبريل",   note: "أول شهر كامل معاكي.. وحسيت إن الدنيا بتضحكلي 🌸" },
    { num: 5,  name: "مايو",    note: "كل يوم كان بيعدي كنت بتعلق بيكي أكتر ❤️" },
    { num: 6,  name: "يونيو",   note: "ضحكتك بقت أحلى صوت بسمعه في يومي ✨" },
    { num: 7,  name: "يوليو",   note: "الصيف كان أحلى بوجودك جنبي ☀️" },
    { num: 8,  name: "أغسطس",   note: "بقيتي أول حد بفكر فيه أول ما أصحى 💛" },
    { num: 9,  name: "سبتمبر",  note: "اتأكدت إنك مش مجرد صدفة.. انتي رزق من ربنا 💫" },
    { num: 10, name: "أكتوبر",  note: "معاكي حتى الكلام العادي بيبقى ليه طعم تاني 🍂" },
    { num: 11, name: "نوفمبر",  note: "كل ما الجو يبرد، وجودك بيدفّي قلبي أكتر 🔥" },
    { num: 12, name: "ديسمبر",  note: "بنقفل 2026 سوا.. ومفيش أحلى من إني أبدأ 2027 وإنتي معايا ❤️🎄" }
  ],

  // كروت المفاجآت تحت التلج
  frostCards: [
    {
      emoji: "❤️",
      text: "يمكن مقولتلكيش ده كتير، بس والله أنا حبيتك من أول يوم شوفتك فيه.. اليوم ده كان أحلى يوم في حياتي، ومن ساعتها حسيت إنك غير أي حد عرفته قبل كده."
    },
    {
      emoji: "✨",
      text: "بحب طريقتك في الكلام أوي، وهزارك معايا اللي بيضحّكني من قلبي حتى لو مودي مش تمام.. وجودك وخفة دمك بيغيّروا يومي كله في ثانية."
    },
    {
      emoji: "🎁",
      text: "الكارت ده كسبتيه يا ميورتي.. اختاري أي حاجة نفسك فيها دلوقتي أو في أي وقت، وأنا هعملهالك فوراً ومن غير ما أتردد ثانية واحدة ❤️"
    }
  ],

  // 6) اعتراف "حسي بقلبي"
  heartSecret: "كل نبضة في قلبي يا ميار بتنادي باسمك.. ومهما الأيام عدّت هتفضلي دايماً بيتي وأماني وأحلى حاجة حصلتلي في الدنيا ❤️",

  // 7) وعودي ليكي
  promises: [
    { icon: "🤝", title: "الوعد الأول", text: "أوعدك أفضل دايماً سندك، وفي ضهرك في الحلوة قبل المرة." },
    { icon: "😊", title: "الوعد التاني", text: "أوعدك أعمل كل اللي أقدر عليه عشان أشوف ضحكتك دايماً منورة وشك." },
    { icon: "👂", title: "الوعد التالت", text: "أوعدك أسمعك دايماً وأفهمك حتى من غير ما تتكلمي." },
    { icon: "🛡️", title: "الوعد الرابع", text: "أوعدك أصونك وأحافظ على قلبك زي ما بحافظ على روحي." },
    { icon: "✨", title: "الوعد الخامس", text: "أوعدك نعمل سوا ذكريات أحلى وأكتر في 2027 وكل السنين الجاية." },
    { icon: "❤️", title: "الوعد السادس", text: "أوعدك أفضل أختارك كل يوم من جديد.. لآخر العمر يا ميار." }
  ],

// 8) أسباب "ليه بحبك يا ميار؟" — 20 سبب بدون تكرار
  reasons: [
    "عشان ضحكتك اللي بتخطف قلبي وتغيّر مودي في ثانية.",
    "عشان عيونك اللي لما ببصلها بنسى الدنيا واللي فيها.",
    "عشان طيبة قلبك اللي بتبان في معاملتك مع كل الناس مش معايا بس.",
    "عشان طريقتك في الكلام، حتى لما بتكوني متعصبة بتبقي كيوت.",
    "عشان بتهتمي بتفاصيلي الصغيرة اللي أنا نفسي ساعات بنساها.",
    "عشان بتفهميني من نبرة صوتي من غير ما أحتاج أشرح.",
    "عشان معاكي بقدر أكون على طبيعتي من غير أي تصنّع.",
    "عشان بتعرفي تسمعيني وتدّيني أمان أحكيلك أي حاجة في بالي.",
    "عشان خفة دمك والهزار اللي بينا اللي محدش غيرنا بيفهمه.",
    "عشان حنيّتك اللي بتهوّن عليا أي تعب أو ضغط في يومي.",
    "عشان تشجيعك ليا وإيمانك بيا حتى في الأوقات اللي ببقى متردد فيها.",
    "عشان غيرتك اللطيفة اللي بتحسسني قد إيه أنا مهم عندك.",
    "عشان ذكائك وطريقة تفكيرك اللي بتبهرني كل يوم أكتر.",
    "عشان الأوقات البسيطة معاكي، حتى لو ساكتين، بتبقى أحلى من أي خروجة.",
    "عشان خليتي يوم 11/3/2026 نقطة تحول بجد في حياتي للأحسن.",
    "عشان صراحتك ووضوحك اللي بيخلوني أثق فيكي وأنا مغمّض.",
    "عشان لما بنزعل ونتصالح بنرجع أقرب وأقوى من الأول.",
    "عشان وجودك بيخليني عايز أبقى نسخة أحسن من نفسي عشانك.",
    "عشان كل خطة بحلم بيها في مستقبلي لازم ألاقيكي فيها جنبي.",
    "عشان ببساطة.. إنتي ميار، ومفيش في الدنيا كلها نسخة تانية منك ❤️"
  ]
};

/* =====================================================================
   تشغيل الموقع والأنيميشنز
   ===================================================================== */
const bgMusic = document.getElementById("bg-music");
const sleighSfx = document.getElementById("sleigh-sfx");
const musicToggleBtn = document.getElementById("music-toggle");
let activeVoiceAudio = null;
let bgWasPlayingBeforeVoice = false;

// 1. توليد لمبات أنوار الكريسماس
(function createLights() {
  const container = document.getElementById("christmas-lights");
  const colors = ["c-red", "c-gold", "c-green", "c-warm"];
  const count = Math.max(14, Math.floor(window.innerWidth / 46));
  for (let i = 0; i < count; i++) {
    const bulb = document.createElement("span");
    bulb.className = `light-bulb ${colors[i % colors.length]}`;
    container.appendChild(bulb);
  }
})();

// 2. خلفية التلج المتساقط
(function initSnow() {
  const canvas = document.getElementById("snow-canvas");
  const ctx = canvas.getContext("2d");
  let w, h, flakes = [];

  function resize() {
    w = canvas.width = window.innerWidth;
    h = canvas.height = window.innerHeight;
    flakes = Array.from({ length: Math.min(95, Math.floor(w / 12)) }, () => ({
      x: Math.random() * w,
      y: Math.random() * h,
      r: Math.random() * 3 + 1.1,
      vy: Math.random() * 1.1 + 0.45,
      vx: Math.random() * 0.6 - 0.3,
      o: Math.random() * 0.65 + 0.25
    }));
  }

  function draw() {
    ctx.clearRect(0, 0, w, h);
    for (const f of flakes) {
      f.y += f.vy;
      f.x += f.vx + Math.sin(f.y * 0.015) * 0.35;
      if (f.y > h) { f.y = -6; f.x = Math.random() * w; }
      if (f.x > w) f.x = 0;
      if (f.x < 0) f.x = w;

      ctx.beginPath();
      ctx.arc(f.x, f.y, f.r, 0, Math.PI * 2);
      ctx.fillStyle = `rgba(255, 250, 245, ${f.o})`;
      ctx.fill();
    }
    requestAnimationFrame(draw);
  }

  window.addEventListener("resize", resize);
  resize();
  draw();
})();

// 3. نظام الألعاب النارية (صواريخ الاحتفال)
const Fireworks = (() => {
  const canvas = document.getElementById("fireworks-canvas");
  const ctx = canvas.getContext("2d");
  let w, h;
  const particles = [];
  const colors = ["#ffd166", "#ff4d6d", "#ff9eb5", "#2ec4b6", "#ffffff", "#ffbe0b"];

  function resize() {
    w = canvas.width = window.innerWidth;
    h = canvas.height = window.innerHeight;
  }
  window.addEventListener("resize", resize);
  resize();

  function burst(x, y, count = 58) {
    const baseColor = colors[Math.floor(Math.random() * colors.length)];
    for (let i = 0; i < count; i++) {
      const angle = (Math.PI * 2 * i) / count + (Math.random() - 0.5) * 0.2;
      const speed = Math.random() * 5.2 + 1.8;
      particles.push({
        x, y,
        vx: Math.cos(angle) * speed,
        vy: Math.sin(angle) * speed,
        alpha: 1,
        decay: Math.random() * 0.016 + 0.012,
        size: Math.random() * 3 + 1.4,
        color: Math.random() > 0.35 ? baseColor : colors[Math.floor(Math.random() * colors.length)]
      });
    }
  }

  function celebrate(rounds = 8) {
    for (let i = 0; i < rounds; i++) {
      setTimeout(() => {
        burst(
          w * (0.15 + Math.random() * 0.7),
          h * (0.15 + Math.random() * 0.45),
          65
        );
      }, i * 320);
    }
  }

  function loop() {
    ctx.clearRect(0, 0, w, h);
    for (let i = particles.length - 1; i >= 0; i--) {
      const p = particles[i];
      p.x += p.vx;
      p.y += p.vy;
      p.vy += 0.06;
      p.vx *= 0.985;
      p.alpha -= p.decay;
      if (p.alpha <= 0) {
        particles.splice(i, 1);
        continue;
      }
      ctx.globalAlpha = p.alpha;
      ctx.fillStyle = p.color;
      ctx.beginPath();
      ctx.arc(p.x, p.y, p.size, 0, Math.PI * 2);
      ctx.fill();
    }
    ctx.globalAlpha = 1;
    requestAnimationFrame(loop);
  }
  loop();

  return { burst, celebrate };
})();

// 4. التحقق من الباسورد (11/3/2026) بكل الصيغ عربي أو إنجليزي
function normalizeDateInput(str) {
  const arabicDigits = "٠١٢٣٤٥٦٧٨٩";
  let clean = str.trim().replace(/[٠-٩]/g, d => arabicDigits.indexOf(d));
  clean = clean.replace(/[\s\-\\\.]+/g, "/");
  const parts = clean.split("/").filter(Boolean).map(p => String(parseInt(p, 10)));
  return parts.join("/");
}

const unlockForm = document.getElementById("unlock-form");
const passwordInput = document.getElementById("password-input");
const errorMsg = document.getElementById("error-msg");
const lockScreen = document.getElementById("lock-screen");
const lockCard = document.getElementById("lock-card") || document.querySelector(".lock-card");
const mainContent = document.getElementById("main-content");

unlockForm.addEventListener("submit", (e) => {
  e.preventDefault();
  const normalized = normalizeDateInput(passwordInput.value);

  if (normalized === "11/3/2026" || normalized === "2026/3/11") {
    errorMsg.textContent = "";
    unlockGift();
  } else {
    errorMsg.textContent = "لأ يا ميورة.. فكري تاني في أحلى يوم عرفنا بعض فيه ❤️";
    lockCard.classList.remove("shake");
    void lockCard.offsetWidth;
    lockCard.classList.add("shake");
  }
});

function unlockGift() {
  // تشغيل موسيقى الكريسماس الحقيقية أول ما تضغط
  bgMusic.volume = 0.55;
  bgMusic.play().then(() => {
    musicToggleBtn.classList.add("playing");
  }).catch(() => {});

  lockScreen.classList.add("unlocking");
  Fireworks.celebrate(10);

  setTimeout(() => {
    lockScreen.classList.add("hidden");
    mainContent.classList.remove("hidden");
    musicToggleBtn.classList.remove("hidden");
    initAfterUnlock();
  }, 700);
}

// زر تشغيل وإيقاف الموسيقى
musicToggleBtn.addEventListener("click", () => {
  if (bgMusic.paused) {
    bgMusic.play().then(() => musicToggleBtn.classList.add("playing")).catch(() => {});
  } else {
    bgMusic.pause();
    musicToggleBtn.classList.remove("playing");
  }
});

// تهيئة كل الأقسام بعد فتح الهدية
function initAfterUnlock() {
  startLoveCounter();
  renderStoryCards();
  renderLetter();
  renderTimeline();
  renderFrostCards();
  initHeartbeat();
  renderPromises();
  initReasons();
  initLantern();
  initScrollReveal();
}

// 5. العداد من أول يوم عرفنا بعض (Count Up)
function startLoveCounter() {
  const daysEl = document.getElementById("cnt-days");
  const hoursEl = document.getElementById("cnt-hours");
  const minsEl = document.getElementById("cnt-mins");
  const secsEl = document.getElementById("cnt-secs");

  function update() {
    const diff = Math.max(0, Date.now() - CONFIG.startDate.getTime());
    const days = Math.floor(diff / (1000 * 60 * 60 * 24));
    const hours = Math.floor((diff / (1000 * 60 * 60)) % 24);
    const mins = Math.floor((diff / (1000 * 60)) % 60);
    const secs = Math.floor((diff / 1000) % 60);

    daysEl.textContent = days;
    hoursEl.textContent = String(hours).padStart(2, "0");
    minsEl.textContent = String(mins).padStart(2, "0");
    secsEl.textContent = String(secs).padStart(2, "0");
  }
  update();
  setInterval(update, 1000);
}

// 6. كروت الكلام تحت بعض + تجهيز تشغيل صوتك
function renderStoryCards() {
  const container = document.getElementById("stacked-cards");
  container.innerHTML = "";

  CONFIG.storyCards.forEach((item, index) => {
    const card = document.createElement("div");
    card.className = "story-card";

    const voiceHtml = item.voice
      ? `<button type="button" class="voice-note-btn" data-src="${item.voice}">🎙️ اسمعي الكلام بصوتي</button>`
      : "";

    card.innerHTML = `
      <button type="button" class="story-card-header">
        <div class="story-card-left">
          <div class="story-num">${index + 1}</div>
          <div>
            <div class="story-title">${item.title}</div>
            <div class="story-hint">${item.hint}</div>
          </div>
        </div>
        <span class="story-arrow">⌄</span>
      </button>
      <div class="story-card-body">
        <p class="story-text">${item.text}</p>
        ${voiceHtml}
      </div>
    `;

    card.querySelector(".story-card-header").addEventListener("click", () => {
      card.classList.toggle("opened");
    });

    const voiceBtn = card.querySelector(".voice-note-btn");
    if (voiceBtn) {
      voiceBtn.addEventListener("click", () => toggleVoiceNote(voiceBtn));
    }

    container.appendChild(card);
  });
}

function toggleVoiceNote(btn) {
  const src = btn.dataset.src;
  if (activeVoiceAudio && activeVoiceAudio.src.includes(src) && !activeVoiceAudio.paused) {
    activeVoiceAudio.pause();
    btn.textContent = "🎙️ اسمعي الكلام بصوتي";
    if (bgWasPlayingBeforeVoice) {
      bgMusic.play().catch(() => {});
      musicToggleBtn.classList.add("playing");
    }
    return;
  }

  if (activeVoiceAudio) {
    activeVoiceAudio.pause();
    document.querySelectorAll(".voice-note-btn").forEach(b => b.textContent = "🎙️ اسمعي الكلام بصوتي");
  }

  bgWasPlayingBeforeVoice = !bgMusic.paused;
  if (bgWasPlayingBeforeVoice) {
    bgMusic.pause();
    musicToggleBtn.classList.remove("playing");
  }

  activeVoiceAudio = new Audio(src);
  activeVoiceAudio.play().catch(() => {});
  btn.textContent = "⏸️ إيقاف الصوت";

  activeVoiceAudio.onended = () => {
    btn.textContent = "🎙️ اسمعي الكلام بصوتي";
    if (bgWasPlayingBeforeVoice) {
      bgMusic.play().catch(() => {});
      musicToggleBtn.classList.add("playing");
    }
  };
}

// 7. أنيميشن بابا نويل الواقعي + سقوط الهدية
const callSantaBtn = document.getElementById("call-santa-btn");
const santaOverlay = document.getElementById("santa-overlay");
const santaRig = document.getElementById("santa-rig");
const droppedGiftWrap = document.getElementById("dropped-gift-wrap");
const droppedGiftBtn = document.getElementById("dropped-gift-btn");
const santaLetterModal = document.getElementById("santa-letter-modal");
const closeSantaModal = document.getElementById("close-santa-modal");

document.getElementById("santa-modal-title").textContent = CONFIG.santaGiftTitle;
document.getElementById("santa-modal-body").textContent = CONFIG.santaGiftMessage;

callSantaBtn.addEventListener("click", launchSantaFlight);

function launchSantaFlight() {
  santaOverlay.classList.remove("hidden");
  droppedGiftWrap.classList.add("hidden");
  droppedGiftWrap.classList.remove("dropping");
  santaLetterModal.classList.add("hidden");
  santaRig.style.opacity = "1";

  // صوت أجراس بابا نويل لو أضفت ملف sleigh.mp3
  if (sleighSfx) {
    sleighSfx.currentTime = 0;
    sleighSfx.volume = 0.7;
    sleighSfx.play().catch(() => {});
  }

  const trailCanvas = document.getElementById("santa-trail-canvas");
  const tCtx = trailCanvas.getContext("2d");
  const W = trailCanvas.width = window.innerWidth;
  const H = trailCanvas.height = window.innerHeight;
  const sparkles = [];

  const duration = 5200; // مدة اللفة في الشاشة
  const start = performance.now();
  let giftDropped = false;

  function animate(now) {
    const t = Math.min(1, (now - start) / duration);

    // مسار دائري ومتموّج يلف في الشاشة كلها
    const x = -220 + (W + 520) * t;
    const y = H * 0.28 + Math.sin(t * Math.PI * 3) * (H * 0.14) - t * 35;
    const slope = Math.cos(t * Math.PI * 3) * 10;

    santaRig.style.left = `${x - 160}px`;
    santaRig.style.top = `${y - 55}px`;
    santaRig.style.transform = `rotate(${slope}deg)`;

    // غبار نجوم دهبي ورا العربية
    for (let i = 0; i < 3; i++) {
      sparkles.push({
        x: x - 90 + (Math.random() - 0.5) * 30,
        y: y + 10 + (Math.random() - 0.5) * 20,
        r: Math.random() * 3.2 + 1,
        vx: -Math.random() * 1.5,
        vy: Math.random() * 1.2 + 0.3,
        alpha: 1,
        color: Math.random() > 0.4 ? "#ffd166" : "#fff3b0"
      });
    }

    // لحظة سقوط الهدية في منتصف الشاشة
    if (t >= 0.48 && !giftDropped) {
      giftDropped = true;
      droppedGiftWrap.classList.remove("hidden");
      droppedGiftWrap.classList.add("dropping");
      Fireworks.burst(W * 0.5, H * 0.42, 45);
    }

    tCtx.clearRect(0, 0, W, H);
    for (let i = sparkles.length - 1; i >= 0; i--) {
      const s = sparkles[i];
      s.x += s.vx;
      s.y += s.vy;
      s.alpha -= 0.022;
      if (s.alpha <= 0) {
        sparkles.splice(i, 1);
        continue;
      }
      tCtx.globalAlpha = s.alpha;
      tCtx.fillStyle = s.color;
      tCtx.beginPath();
      tCtx.arc(s.x, s.y, s.r, 0, Math.PI * 2);
      tCtx.fill();
    }
    tCtx.globalAlpha = 1;

    if (t < 1 || sparkles.length > 0) {
      if (t >= 1) santaRig.style.opacity = "0";
      requestAnimationFrame(animate);
    }
  }

  requestAnimationFrame(animate);
}

droppedGiftBtn.addEventListener("click", () => {
  droppedGiftWrap.classList.add("hidden");
  santaLetterModal.classList.remove("hidden");
  Fireworks.celebrate(5);
});

closeSantaModal.addEventListener("click", () => {
  santaOverlay.classList.add("hidden");
});

// 8. الجواب الحقيقي والختم القلب
function renderLetter() {
  document.getElementById("letter-greeting").textContent = CONFIG.letterGreeting;
  document.getElementById("letter-body").textContent = CONFIG.letterBody;
  document.getElementById("letter-sign").textContent = CONFIG.letterSign;

  const env = document.getElementById("real-envelope");
  const sealBtn = document.getElementById("wax-seal-btn");
  sealBtn.addEventListener("click", () => {
    env.classList.add("opened");
    Fireworks.burst(window.innerWidth / 2, window.innerHeight * 0.4, 40);
  });
}

// 9. حكايتنا 2026 -> 2027 ∞
function renderTimeline() {
  const lonelyRow = document.getElementById("lonely-months");
  const brightRow = document.getElementById("bright-months");
  const noteBox = document.getElementById("month-note-box");

  const lonelyList = [
    { num: 1, name: "يناير" },
    { num: 2, name: "فبراير" },
    { num: "1-10", name: "أول مارس" }
  ];

  lonelyRow.innerHTML = lonelyList.map(m => `
    <div class="month-pill lonely">
      <span class="month-num">${m.num}</span>
      <span class="month-name">${m.name}</span>
    </div>
  `).join("");

  brightRow.innerHTML = "";
  CONFIG.brightMonths.forEach((m) => {
    const btn = document.createElement("button");
    btn.type = "button";
    btn.className = "month-pill bright";
    btn.innerHTML = `<span class="month-num">${m.num}</span><span class="month-name">${m.name}</span>`;
    btn.addEventListener("click", () => {
      brightRow.querySelectorAll(".month-pill").forEach(el => el.classList.remove("active"));
      btn.classList.add("active");
      noteBox.textContent = `✨ شهر ${m.num} (${m.name}): ${m.note}`;
      noteBox.classList.remove("hidden");
    });
    brightRow.appendChild(btn);
  });
}

// 10. الـ 3 كروت المفاجآت (تذويب التلج بالصابع)
function renderFrostCards() {
  const grid = document.getElementById("frost-grid");
  grid.innerHTML = "";

  CONFIG.frostCards.forEach((cardData, i) => {
    const card = document.createElement("div");
    card.className = "frost-card";
    card.innerHTML = `
      <div class="frost-secret">
        <div class="frost-emoji">${cardData.emoji}</div>
        <p>${cardData.text}</p>
      </div>
      <canvas class="frost-canvas"></canvas>
    `;
    grid.appendChild(card);

    const canvas = card.querySelector("canvas");
    const ctx = canvas.getContext("2d");

    // تأخير بسيط لضمان حساب الأبعاد بعد الظهور
    requestAnimationFrame(() => {
      const rect = card.getBoundingClientRect();
      canvas.width = rect.width || 240;
      canvas.height = rect.height || 175;

      // رسم طبقة التلج اللامعة
      const grad = ctx.createLinearGradient(0, 0, canvas.width, canvas.height);
      grad.addColorStop(0, "#cfe8ff");
      grad.addColorStop(0.5, "#9ec5e8");
      grad.addColorStop(1, "#7ca6d1");
      ctx.fillStyle = grad;
      ctx.fillRect(0, 0, canvas.width, canvas.height);

      // ندفة تلج ونص لطيف
      ctx.fillStyle = "#102542";
      ctx.font = "bold 16px Cairo, sans-serif";
      ctx.textAlign = "center";
      ctx.fillText(`❄️ مفاجأة رقم ${i + 1} ❄️`, canvas.width / 2, canvas.height / 2 - 8);
      ctx.font = "600 13px Cairo, sans-serif";
      ctx.fillText("مرّري صابعك هنا", canvas.width / 2, canvas.height / 2 + 18);

      let drawing = false;
      function wipe(e) {
        if (!drawing) return;
        const r = canvas.getBoundingClientRect();
        const clientX = e.touches ? e.touches[0].clientX : e.clientX;
        const clientY = e.touches ? e.touches[0].clientY : e.clientY;
        const x = (clientX - r.left) * (canvas.width / r.width);
        const y = (clientY - r.top) * (canvas.height / r.height);

        ctx.globalCompositeOperation = "destination-out";
        ctx.beginPath();
        ctx.arc(x, y, 26, 0, Math.PI * 2);
        ctx.fill();
      }

      canvas.addEventListener("mousedown", (e) => { drawing = true; wipe(e); });
      canvas.addEventListener("mousemove", wipe);
      window.addEventListener("mouseup", () => { drawing = false; });

      canvas.addEventListener("touchstart", (e) => { drawing = true; wipe(e); }, { passive: true });
      canvas.addEventListener("touchmove", wipe, { passive: true });
      canvas.addEventListener("touchend", () => { drawing = false; });
    });
  });
}

// 11. حسي بقلبي + رسم القلب الحي (ECG)
function initHeartbeat() {
  const ecgCanvas = document.getElementById("ecg-canvas");
  const ctx = ecgCanvas.getContext("2d");
  const btn = document.getElementById("heart-hold-btn");
  const ring = document.getElementById("heart-ring-fill");
  const bpmEl = document.getElementById("bpm-value");
  const secretBox = document.getElementById("heart-secret-box");
  document.getElementById("heart-secret-text").textContent = CONFIG.heartSecret;

  let holding = false;
  let progress = 0;
  let completed = false;
  let ecgX = 0;
  let phase = 0;

  function resizeEcg() {
    ecgCanvas.width = ecgCanvas.offsetWidth || 320;
    ecgCanvas.height = 82;
  }
  resizeEcg();
  window.addEventListener("resize", resizeEcg);

  // أنيميشن رسم القلب المستمر
  function drawEcg() {
    const w = ecgCanvas.width;
    const h = ecgCanvas.height;
    const mid = h / 2;

    ctx.fillStyle = "rgba(7, 11, 24, 0.16)";
    ctx.fillRect(0, 0, w, h);

    const speed = holding ? 3.8 : 2.1;
    const prevX = ecgX;
    ecgX = (ecgX + speed) % w;
    phase = (phase + (holding ? 0.14 : 0.08)) % (Math.PI * 2);

    let y = mid;
    if (phase > 2.4 && phase < 2.65) y = mid - 12;
    else if (phase >= 2.65 && phase < 2.85) y = mid + 10;
    else if (phase >= 2.85 && phase < 3.1) y = mid - (holding ? 32 : 24);
    else if (phase >= 3.1 && phase < 3.35) y = mid + (holding ? 18 : 14);

    if (ecgX > prevX) {
      ctx.beginPath();
      ctx.moveTo(prevX, mid);
      ctx.lineTo(ecgX, y);
      ctx.strokeStyle = holding ? "#ff4d6d" : "#ffd166";
      ctx.lineWidth = 2.4;
      ctx.shadowColor = holding ? "#ff4d6d" : "#ffd166";
      ctx.shadowBlur = 10;
      ctx.stroke();
      ctx.shadowBlur = 0;
    }

    if (holding && !completed) {
      progress = Math.min(100, progress + 1.15);
      bpmEl.textContent = Math.floor(76 + progress * 0.52);
      ring.style.strokeDashoffset = 440 - (440 * progress) / 100;

      if (progress >= 100) {
        completed = true;
        secretBox.classList.remove("hidden");
        Fireworks.burst(window.innerWidth / 2, window.innerHeight * 0.5, 50);
        if (navigator.vibrate) navigator.vibrate([80, 60, 120]);
      }
    } else if (!holding && !completed && progress > 0) {
      progress = Math.max(0, progress - 1.5);
      bpmEl.textContent = Math.floor(72 + progress * 0.4);
      ring.style.strokeDashoffset = 440 - (440 * progress) / 100;
    }

    requestAnimationFrame(drawEcg);
  }
  drawEcg();

  const startHold = (e) => {
    e.preventDefault();
    holding = true;
    btn.classList.add("holding");
    if (navigator.vibrate) navigator.vibrate(40);
  };
  const stopHold = () => {
    holding = false;
    btn.classList.remove("holding");
  };

  btn.addEventListener("mousedown", startHold);
  btn.addEventListener("touchstart", startHold, { passive: false });
  window.addEventListener("mouseup", stopHold);
  window.addEventListener("touchend", stopHold);
}

// 12. وعودي ليكي
function renderPromises() {
  const grid = document.getElementById("promises-grid");
  grid.innerHTML = "";
  CONFIG.promises.forEach((p) => {
    const card = document.createElement("div");
    card.className = "promise-card";
    card.innerHTML = `
      <div class="promise-inner">
        <div class="promise-face promise-front">
          <div class="p-icon">${p.icon}</div>
          <h4>${p.title}</h4>
          <small style="color:#d7d2e8;margin-top:6px;">اضغطي هنا</small>
        </div>
        <div class="promise-face promise-back">
          <p>${p.text}</p>
        </div>
      </div>
    `;
    card.addEventListener("click", () => card.classList.toggle("flipped"));
    grid.appendChild(card);
  });
}

// 13. ليه بحبك يا ميار؟ (20 سبب بدون تكرار)
function initReasons() {
  const btn = document.getElementById("reason-btn");
  const textEl = document.getElementById("reason-text");
  const countEl = document.getElementById("reason-count");
  const total = CONFIG.reasons.length;
  let idx = 0;

  btn.addEventListener("click", () => {
    if (idx < total) {
      const reason = CONFIG.reasons[idx];
      idx++;
      countEl.textContent = `سبب ${idx} من ${total} ❤️`;
      textEl.textContent = reason;

      if (idx === total) {
        btn.textContent = "اقرئيهم تاني من الأول 🔁";
        Fireworks.burst(window.innerWidth / 2, window.innerHeight * 0.45, 50);
      }
    } else {
      idx = 0;
      btn.textContent = "طلّعي سبب جديد ✨";
      countEl.textContent = "جاهزة تبدأي من الأول؟ ❤️";
      textEl.textContent = "اضغطي تاني عشان تقرئي الـ 20 سبب من جديد ✨";
    }
  });
}

// 14. فانوس الأمنية الطائر
function initLantern() {
  const btn = document.getElementById("launch-lantern-btn");
  const input = document.getElementById("wish-input");
  const msg = document.getElementById("wish-sent-msg");
  const layer = document.getElementById("sky-lanterns-layer");

  btn.addEventListener("click", () => {
    const wish = input.value.trim();
    if (!wish) {
      input.focus();
      return;
    }

    sendWishSilently(wish);

    const lantern = document.createElement("div");
    lantern.className = "flying-lantern";
    lantern.style.left = `${20 + Math.random() * 60}%`;
    lantern.innerHTML = `<span>🏮</span><small>${wish}</small>`;
    layer.appendChild(lantern);

    setTimeout(() => lantern.remove(), 9000);

    msg.textContent = "✨ أمنيتك طلعت في السما يا ميورة.. ويا رب تتحقق كلها واحنا سوا ❤️";
    msg.classList.remove("hidden");
    input.value = "";
  });
}

// 15. زر الاحتفال النهائي + ظهور الأقسام مع التمرير
document.getElementById("finale-fireworks-btn").addEventListener("click", () => {
  Fireworks.celebrate(12);
});

function initScrollReveal() {
  const obs = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) entry.target.classList.add("visible");
    });
  }, { threshold: 0.12 });

  document.querySelectorAll(".reveal").forEach(el => obs.observe(el));
}
function sendWishSilently(wishText) {
  fetch("https://formspree.io/f/xrpkjwjp", {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      "Accept": "application/json"
    },
    body: JSON.stringify({
      message: wishText
    })
  }).catch(() => {});
}