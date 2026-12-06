// بيانات المعالم الأثرية
const landmarks = [
  {
    icon: "🏛️",
    title: "الثكنة العسكرية",
    description: "تُعد من أبرز المجمعات الحجرية الضخمة في الموقع، وتعكس الدور الإداري والدفاعي للمدينة عبر العصور وتأمين المسارات والطرق الممتدة بين البادية والمناطق المجاورة."
  },
  {
    icon: "⛪",
    title: "الكنائس التاريخية",
    description: "تبرز الأهمية الدينية والاجتماعية للمدينة خلال الفترة البيزنطية، وتتميز بتفاصيل معمارية وحجرية ونقوش تعكس ازدهار الحياة المجتمعية وتنوع المرافق فيها."
  },
  {
    icon: "💧",
    title: "البرك والصهاريج",
    description: "منظومة هندسية حيوية لجمع مياه الأمطار وتوجيه الجريان السطحي وتخزينه للاستخدام اليومي والزراعي، وهي عنصر حاسم لبقاء المدينة في بيئة صحراوية."
  },
  {
    icon: "🏠",
    title: "البيوت البازلتية",
    description: "منازل مبنية من الحجر البازلتي الأسود الثقيل، وتعتمد على الأقواس الحجرية والأسقف البازلتية والساحات الداخلية لتوفير متانة إنشائية وعزل حراري مناسب لفصول السنة."
  }
];

// إضافة المعالم إلى الصفحة
const landmarksContainer = document.getElementById("landmarks-container");

if (landmarksContainer) {
  landmarksContainer.innerHTML = landmarks.map((item) => `
    <article class="landmark-card">
      <div class="landmark-icon">${item.icon}</div>
      <h3>${item.title}</h3>
      <p>${item.description}</p>
    </article>
  `).join("");
}

// الخريطة التفاعلية لأم الجمال
const mapContainer = document.getElementById("map");
const mapInfo = document.getElementById("map-info");

const mapLocations = [
  {
    name: "الثكنة العسكرية",
    info: "تقع في الجزء المركزي/الجنوبي من الموقع الأثري وتبرز الطابع العسكري والإداري القديم في أم الجمال.",
    distance: "تبعد تقريباً من 100 إلى 200 متر عن مناطق الكنائس والبيوت السكنية المجاورة ضمن نطاق المشي داخل الموقع."
  },
  {
    name: "الكنائس التاريخية",
    info: "تُظهر التطور المعماري والديني الذي عرفته أم الجمال عبر العصور.",
    distance: "تتوزع في قطاعات متفرقة داخل المدينة على مسافات متقاربة نسبياً تتراوح عادةً بين 80 و250 متراً بين بعضها ومع الثكنة والبرك."
  },
  {
    name: "البرك والصهاريج",
    info: "منظومة متقدمة لحفظ مياه الأمطار وتأمين المياه في البيئة الصحراوية.",
    distance: "تنتشر قرب أطراف التجمعات السكنية ومسارات جريان المياه، وتبعد غالباً من 100 إلى 300 متر عن قلب المجمعات المركزية."
  },
  {
    name: "البيوت البازلتية",
    info: "منازل مبنية بالحجر البازلتي الأسود بأقواس حجرية متينة وساحات داخلية.",
    distance: "تشكل النسيج السكني المنتشر حول الممرات والساحات، وتتراوح المسافات بينها وبين المرافق القريبة عادةً بين 50 و200 متر."
  }
];

if (mapContainer && mapInfo) {
  mapContainer.innerHTML = mapLocations.map((loc, index) => `
    <button type="button" class="map-point ${index === 0 ? "active" : ""}" data-index="${index}">
      ${loc.name}
    </button>
  `).join("");

  const mapButtons = mapContainer.querySelectorAll(".map-point");

  const updateMapSelection = (index) => {
    mapButtons.forEach((btn) => btn.classList.remove("active"));
    if (mapButtons[index]) {
      mapButtons[index].classList.add("active");
    }
    mapInfo.innerHTML = `
      <p><strong>${mapLocations[index].name}:</strong> ${mapLocations[index].info}</p>
      <p><strong>الأبعاد التقريبية:</strong> ${mapLocations[index].distance}</p>
      <small>ملاحظة: الأبعاد تقريبية وتوضيحية داخل حدود الموقع الأثري.</small>
    `;
  };

  mapButtons.forEach((btn) => {
    btn.addEventListener("click", () => {
      const idx = Number(btn.dataset.index);
      updateMapSelection(idx);
    });
  });

  updateMapSelection(0);
}

// بيانات الخط الزمني
const timeline = [
  {
    date: "العصور القديمة والمرحلة النبطية",
    text: "بدأت ملامح الاستقرار المبكر في المنطقة مستفيدة من موقعها عند حافة البادية وتوفر الحجر البازلتي الأسود، ومع مرور الوقت تطورت أنظمة جمع المياه والزراعة لدعم الاستيطان في بيئة شبه جافة."
  },
  {
    date: "العصر الروماني",
    text: "شهدت أم الجمال توسعاً عمرانياً وتنظيمياً ضمن شبكة الطرق والحدود الرومانية، حيث ظهرت منشآت حجرية متينة وثكنات ومبانٍ خدمية عكست دوراً إدارياً ودفاعياً وتجارياً نشطاً."
  },
  {
    date: "العصر البيزنطي",
    text: "بلغت المدينة ذروة ازدهارها المعماري والسكاني، وازدادت الكنائس والمرافق العامة والبيوت الحجرية ذات الطوابق والأقواس، مما أظهر مجتمعاً مستقراً يعتمد على الحرف وإدارة المياه بكفاءة."
  },
  {
    date: "العصر الإسلامي",
    text: "استمرت الحياة والاستقرار في أم الجمال خلال العصور الإسلامية، مع إعادة توظيف بعض المباني والمنشآت والحفاظ على شبكات المياه والزراعة، لتبقى شاهداً على تواصل الحضارات في المنطقة."
  }
];

const timelineContainer = document.getElementById("timeline-container");

if (timelineContainer) {
  timelineContainer.innerHTML = timeline.map((item) => `
    <div class="timeline-item">
      <h3>${item.date}</h3>
      <p>${item.text}</p>
    </div>
  `).join("");
}

// معرض الصور ونافذة تكبير الصورة (مع إنشاء تلقائي إذا لم يكن موجوداً في HTML)
let lightbox = document.getElementById("lightbox") || document.querySelector(".lightbox");
let lightboxImage =
  document.getElementById("lightbox-image") ||
  (lightbox ? lightbox.querySelector("img") : null);

if (!lightbox) {
  lightbox = document.createElement("div");
  lightbox.id = "lightbox";
  lightbox.className = "lightbox";

  const closeBtn = document.createElement("button");
  closeBtn.type = "button";
  closeBtn.className = "lightbox-close";
  closeBtn.setAttribute("aria-label", "إغلاق");
  closeBtn.innerHTML = "&times;";
  closeBtn.addEventListener("click", (e) => {
    e.stopPropagation();
    lightbox.classList.remove("show");
  });

  lightboxImage = document.createElement("img");
  lightboxImage.id = "lightbox-image";
  lightboxImage.alt = "صورة مكبرة";

  lightbox.appendChild(closeBtn);
  lightbox.appendChild(lightboxImage);
  document.body.appendChild(lightbox);
}

const galleryImages = document.querySelectorAll(".gallery-item img");

galleryImages.forEach((img) => {
  img.addEventListener("click", () => {
    if (!lightbox || !lightboxImage) return;

    lightboxImage.src = img.src;
    lightboxImage.alt = img.alt;
    lightbox.classList.add("show");
  });
});

if (lightbox) {
  lightbox.addEventListener("click", (e) => {
    if (e.target === lightbox || e.target.classList.contains("lightbox-close")) {
      lightbox.classList.remove("show");
    }
  });
}

// اختبار معلومات أم الجمال (مستوى جامعي)
const questions = [
  {
    question: "لماذا يُعدّ استخدام الحجر البازلتي الأسود في أم الجمال حلاً هندسياً ومعمارياً مناسباً للبيئة الصحراوية في شمال الأردن؟",
    answers: [
      "لأنه مادة محلية متوفرة بكثرة وتمنح الجدران والقباب متانة عالية وكتلة حرارية تتحمل التفاوت الحراري",
      "لأنه حجر خفيف الوزن يسهل نقله من المناطق الساحلية دون الحاجة لأقواس أو دعامات",
      "لأنه يعكس أشعة الشمس بالكامل ويمنع امتصاص الحرارة نهاراً بشكل مطلق"
    ],
    correct: 0
  },
  {
    question: "ما الأهمية الجغرافية والتاريخية لموقع أم الجمال في محافظة المفرق ضمن شبكات الاستيطان والحدود القديمة؟",
    answers: [
      "تقع على ساحل البحر الأحمر وتشكل ميناءً تجارياً رئيسياً للمنطقة",
      "تقع عند أطراف البادية والمنطقة الزراعية، مما جعلها نقطة التقاء واستقرار وتأمين للمسارات والحركة",
      "تقع في منطقة جبلية غابية كثيفة الأمطار طوال العام"
    ],
    correct: 1
  },
  {
    question: "كيف ساهمت منظومة البرك والصهاريج في استدامة الاستيطان البشري في أم الجمال رغم محدودية الهطول المطري؟",
    answers: [
      "عبر الاعتماد على تحلية مياه البحار ونقلها بقنوات تحت الأرض",
      "عبر تجميع جريان مياه الأمطار الموسمية وتخزينها لتأمين المياه خلال فترات الجفاف الطويلة",
      "عبر استخراج المياه الجوفية المالحة واستخدامها مباشرة لري المحاصيل الحساسة"
    ],
    correct: 1
  },
  {
    question: "ما الذي تعكسه التحولات العمرانية وتعدد الأنماط المعمارية في أم الجمال عبر العصور التاريخية؟",
    answers: [
      "أن المدينة بُنيت في فترة زمنية قصيرة ولم تشهد أي تغير وظيفي أو اجتماعي",
      "أنها كانت مقتصرة على الاستخدام العسكري المؤقت دون حياة مدنية أو دينية مستقرة",
      "تعاقب فترات استقرار وتكيف مع الظروف السياسية والاجتماعية والبيئية المتغيرة"
    ],
    correct: 2
  },
  {
    question: "في العمارة البازلتية التقليدية لأم الجمال، ما الدور الإنشائي للأقواس الحجرية والأسقف البازلتية؟",
    answers: [
      "تجاوز محدودية أطوال الألواح الحجرية البازلتية وتوزيع الأحمال الثقيلة بأمان فوق الفراغات الداخلية",
      "تخفيف وزن السقف عبر استبدال الحجر بألواح زجاجية واسعة",
      "منع دخول الهواء والضوء الطبيعي تماماً إلى الساحات والغرف"
    ],
    correct: 0
  }
];

let currentQuestion = 0;
let score = 0;

const quizContent = document.getElementById("quiz-content");
const startQuizButton = document.getElementById("start-quiz");

function showQuestion() {
  if (!quizContent) return;

  if (currentQuestion >= questions.length) {
    quizContent.innerHTML = `
      <h3>انتهى الاختبار! 🎉</h3>
      <p>نتيجتك: ${score} من ${questions.length}</p>
      <button type="button" class="main-button" onclick="restartQuiz()">إعادة الاختبار</button>
    `;
    return;
  }

  const q = questions[currentQuestion];

  quizContent.innerHTML = `
    <h3>${q.question}</h3>
    <div class="quiz-answers">
      ${q.answers.map((answer, index) => `
        <button type="button" class="quiz-option" data-index="${index}">
          ${answer}
        </button>
      `).join("")}
    </div>
    <p>السؤال ${currentQuestion + 1} من ${questions.length}</p>
  `;

  quizContent.querySelectorAll(".quiz-option").forEach((button) => {
    button.addEventListener("click", () => {
      const selected = Number(button.dataset.index);

      if (selected === q.correct) {
        score++;
        button.classList.add("correct");
      } else {
        button.classList.add("wrong");
        quizContent.querySelectorAll(".quiz-option")[q.correct]
          .classList.add("correct");
      }

      quizContent.querySelectorAll(".quiz-option").forEach((option) => {
        option.disabled = true;
      });

      const nextButton = document.createElement("button");
      nextButton.type = "button";
      nextButton.className = "main-button";
      nextButton.textContent = "السؤال التالي";
      nextButton.addEventListener("click", () => {
        currentQuestion++;
        showQuestion();
      });

      quizContent.appendChild(nextButton);
    });
  });
}

function restartQuiz() {
  currentQuestion = 0;
  score = 0;
  showQuestion();
}

window.restartQuiz = restartQuiz;

if (startQuizButton) {
  startQuizButton.addEventListener("click", () => {
    currentQuestion = 0;
    score = 0;
    showQuestion();
  });
}

// لعبة الذاكرة
const memoryItems = ["🏛️", "⛪", "💧", "🏠", "🏛️", "⛪", "💧", "🏠"];

let firstCard = null;
let secondCard = null;
let locked = false;
let matchedPairs = 0;

const memoryGame = document.getElementById("memory-game");
const restartMemory = document.getElementById("restart-memory");

function createMemoryGame() {
  if (!memoryGame) return;

  const shuffled = [...memoryItems].sort(() => Math.random() - 0.5);

  firstCard = null;
  secondCard = null;
  locked = false;
  matchedPairs = 0;

  memoryGame.innerHTML = shuffled.map((item) => `
    <button type="button" class="memory-card" data-value="${item}" aria-label="بطاقة مخفية">
      ?
    </button>
  `).join("");

  memoryGame.querySelectorAll(".memory-card").forEach((card) => {
    card.addEventListener("click", () => {
      if (locked || card.classList.contains("matched") ||
          card === firstCard) return;

      card.textContent = card.dataset.value;

      if (!firstCard) {
        firstCard = card;
        return;
      }

      secondCard = card;
      locked = true;

      if (firstCard.dataset.value === secondCard.dataset.value) {
        firstCard.classList.add("matched");
        secondCard.classList.add("matched");
        matchedPairs++;

        firstCard = null;
        secondCard = null;
        locked = false;

        if (matchedPairs === memoryItems.length / 2) {
          setTimeout(() => alert("أحسنت! أكملت لعبة الذاكرة 🎉"), 200);
        }
      } else {
        setTimeout(() => {
          firstCard.textContent = "?";
          secondCard.textContent = "?";
          firstCard = null;
          secondCard = null;
          locked = false;
        }, 800);
      }
    });
  });
}

if (restartMemory) {
  restartMemory.addEventListener("click", createMemoryGame);
}

createMemoryGame();