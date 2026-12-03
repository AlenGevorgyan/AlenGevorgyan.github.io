// All site content lives here. Edit this file to add projects, log entries or posts.
// Every text field has an English (en) and Armenian (hy) version.

window.SITE = {
  name: { en: "Alen Gevorgyan", hy: "Ալեն Գևորգյան" },
  role: { en: "AI & Software Developer", hy: "AI և ծրագրավորող" },
  tagline: {
    en: "I build AI tools for problems I see in Armenia.",
    hy: "Ստեղծում եմ AI գործիքներ Հայաստանում իմ տեսած խնդիրների համար։",
  },
  status: { en: "high-school senior", hy: "ավագ դպրոցի աշակերտ" },
  location: { en: "Earth, Solar System", hy: "Երկիր, Արեգակնային համակարգ" },
  timezone: "Asia/Yerevan",

  links: [
    { label: "github", url: "https://github.com/AlenGevorgyan" },
    { label: "linkedin", url: "https://www.linkedin.com/in/alen-gevorgyan-b98051310/" },
    { label: "email", url: "mailto:alengevorgyan2009@gmail.com" },
    { label: "telegram", url: "https://t.me/MamanTsaxkaman" },
  ],

  about: {
    en: [
      "High-school senior in Yerevan. My school is one of about 50 in Armenia with an AI track.",
      "I want to study Computer Science or Data Science, then come back to Armenia, build software for Armenian Sign Language and help grow AI here.",
      "Code: Python, Java, C#, C++ (basics). Languages: Armenian (native), Russian (fluent), English (intermediate).",
      "Outside of code: volleyball and basketball.",
    ],
    hy: [
      "Ավագ դպրոցի աշակերտ եմ Երևանում։ Իմ դպրոցը Հայաստանի մոտ 50 դպրոցներից մեկն է, որտեղ կա AI հոսք։",
      "Ուզում եմ սովորել Համակարգչային գիտություն կամ Տվյալների գիտություն, հետո վերադառնալ Հայաստան, ստեղծել ծրագրեր հայերեն ժեստերի լեզվի համար և օգնել AI-ի զարգացմանը։",
      "Ծրագրավորում՝ Python, Java, C#, C++ (հիմունքներ)։ Լեզուներ՝ հայերեն (մայրենի), ռուսերեն (ազատ), անգլերեն (միջին)։",
      "Կոդից դուրս՝ վոլեյբոլ և բասկետբոլ։",
    ],
  },

  // Project categories, in display order. A project's first category decides
  // which group it is shown in; the others make it show up in those tabs too.
  categories: [
    { id: "research", label: { en: "Research", hy: "Հետազոտություն" } },
    { id: "ml", label: { en: "Machine Learning", hy: "Մեքենայական ուսուցում" } },
    { id: "cv", label: { en: "Computer Vision", hy: "Համակարգչային տեսողություն" } },
    { id: "web", label: { en: "Web", hy: "Վեբ" } },
    { id: "mobile", label: { en: "Mobile", hy: "Մոբայլ" } },
    { id: "games", label: { en: "Games", hy: "Խաղեր" } },
  ],

  projects: [
    {
      id: "breaking-scaling-laws",
      title: "breaking-scaling-laws-modularity",
      featured: true,
      cats: ["research", "ml"],
      desc: {
        en: "Modular neural networks on Compositional CIFAR-10, inspired by Boopathy et al. (ICLR 2025). A data-driven module initialization lets each module find its own image slot. In a first single run (k = 3) it reached 39.4% test accuracy vs 33.3% for random init.",
        hy: "Մոդուլային նեյրոնային ցանցեր Compositional CIFAR-10-ի վրա՝ ոգեշնչված Boopathy et al. (ICLR 2025) աշխատանքից։ Տվյալներից ստացված սկզբնարժեքավորումը թույլ է տալիս յուրաքանչյուր մոդուլի գտնել իր նկարը։ Առաջին միակ փորձում (k = 3)՝ 39.4% թեստային ճշգրտություն՝ պատահական սկզբնարժեքավորման 33.3%-ի դիմաց։",
      },
      tags: ["pytorch", "numpy", "jupyter"],
      source: "https://github.com/AlenGevorgyan/breaking-scaling-laws-modularity",
    },
    {
      id: "arsen-ai",
      title: "ArSen_AI",
      featured: true,
      cats: ["cv", "ml"],
      desc: {
        en: "Real-time translator from Armenian Sign Language to text. Webcam, MediaPipe hand landmarks and an LSTM network. Runs on a CPU. 25 single words for now.",
        hy: "Հայերեն ժեստերի լեզվից տեքստի իրական ժամանակի թարգմանիչ։ Վեբ-տեսախցիկ, MediaPipe ձեռքի կետեր և LSTM ցանց։ Աշխատում է CPU-ով։ Առայժմ՝ 25 առանձին բառ։",
      },
      tags: ["python", "tensorflow", "mediapipe", "cv"],
      source: "https://github.com/AlenGevorgyan/ArSen_AI",
    },
    {
      id: "ocarm",
      title: "OCArm",
      featured: true,
      cats: ["cv", "ml", "web"],
      desc: {
        en: "OCR for handwritten Armenian. Photo in, text or file out (TXT, PDF, CSV, Excel). Fine-tuned on handwriting my friends and I collected. FastAPI back end and a web app.",
        hy: "Ձեռագիր հայերենի OCR։ Լուսանկարից ստանում ես տեքստ կամ ֆայլ (TXT, PDF, CSV, Excel)։ Fine-tune է արված իմ և ընկերներիս հավաքած ձեռագրերով։ FastAPI և վեբ հավելված։",
      },
      tags: ["python", "pytorch", "fastapi", "react"],
      source: "https://github.com/AlenGevorgyan/OCArm",
    },
    {
      id: "codveda",
      title: "ml-internship-codveda",
      cats: ["ml"],
      desc: {
        en: "Two ML tasks from my internship at Codveda Technologies: a tuned Random Forest for customer churn and a neural network for MNIST.",
        hy: "Codveda Technologies-ում պրակտիկայի երկու ML առաջադրանք՝ Random Forest հաճախորդների արտահոսքի համար և նեյրոնային ցանց MNIST-ի համար։",
      },
      tags: ["python", "scikit-learn", "tensorflow"],
      source: "https://github.com/AlenGevorgyan/ml-internship-codveda",
    },
    {
      id: "mnist-scratch",
      title: "mnist-from-scratch",
      cats: ["ml"],
      desc: {
        en: "A neural network for MNIST written with NumPy only, including manual backpropagation.",
        hy: "Նեյրոնային ցանց MNIST-ի համար՝ գրված միայն NumPy-ով, ձեռքով գրված backpropagation-ով։",
      },
      tags: ["python", "numpy"],
      source: "https://github.com/AlenGevorgyan/MNIST_Dataset_Classificaton_from_Scratch",
    },
    {
      id: "happy-tails",
      title: "Happy Tails",
      cats: ["mobile"],
      desc: {
        en: "Android app for helping stray dogs. Anyone can make a page for a dog with the place it usually stays and start Patreon campaigns for food, toys or treats.",
        hy: "Android հավելված թափառող շների համար։ Ցանկացածը կարող է էջ բացել շան համար՝ նշելով, թե որտեղ է նա սովորաբար լինում, և Patreon-ով հանգանակություն սկսել կերի, խաղալիքների կամ հյուրասիրության համար։",
      },
      tags: ["java", "android", "firebase"],
      source: "https://github.com/AlenGevorgyan/Happy__Tails",
    },
    {
      id: "shooter",
      title: "2d-shooter",
      cats: ["games"],
      desc: {
        en: "My first project: a 2D shooter game built at Yandex Programming School.",
        hy: "Իմ առաջին նախագիծը՝ 2D shooter խաղ, ստեղծված Յանդեքսի ծրագրավորման դպրոցում։",
      },
      tags: ["python", "game"],
      source: "https://github.com/AlenGevorgyan/First-Project",
    },
    {
      id: "handmage",
      title: "handmage",
      featured: true,
      cats: ["web", "cv", "games"],
      desc: {
        en: "A spellcasting sandbox you play with your bare hand and a webcam. Pinch, trace a shape, release: 9 spells, custom physics, mesh slicing and sounds made with WebAudio. Hand tracking runs in the browser.",
        hy: "Կախարդանքների ավազարկղ, որը խաղում ես մերկ ձեռքով և վեբ-տեսախցիկով։ Սեղմիր մատներդ, գծիր ձև, բաց թող՝ 9 կախարդանք, սեփական ֆիզիկա, մոդելների կտրում և WebAudio-ով ստեղծված ձայներ։ Ձեռքի հետևումն աշխատում է բրաուզերում։",
      },
      tags: ["javascript", "three.js", "mediapipe"],
      live: "https://alengevorgyan.github.io/handmage/",
      source: "https://github.com/AlenGevorgyan/handmage",
    },
    {
      id: "this-site",
      title: "alengevorgyan.github.io",
      cats: ["web"],
      desc: {
        en: "This site. Plain HTML, CSS and JS: a terminal you can type in, a rotating ASCII globe, and English and Armenian versions.",
        hy: "Այս կայքը։ Մաքուր HTML, CSS և JS՝ տերմինալ, որտեղ կարող ես գրել, պտտվող ASCII գլոբուս, անգլերեն և հայերեն տարբերակներ։",
      },
      tags: ["javascript", "html", "css"],
      live: "https://alengevorgyan.github.io/",
      source: "https://github.com/AlenGevorgyan/AlenGevorgyan.github.io",
    },
  ],

  // Shown newest first. Use "----" when the year is unknown.
  log: [
    { year: "2026", level: "WIN", text: {
      en: "IOAI 2026: selected for Armenia's team. Team finished 5th in the Team Challenge.",
      hy: "IOAI 2026՝ ընտրվել եմ Հայաստանի թիմում։ Թիմը 5-րդ տեղն է զբաղեցրել Team Challenge-ում։" } },
    { year: "2026", level: "RUN", text: {
      en: "Hack Club Haven: built the game Moonbounce in 48 hours with my team.",
      hy: "Hack Club Haven՝ թիմով 48 ժամում ստեղծեցինք Moonbounce խաղը։" } },
    { year: "----", level: "WIN", text: {
      en: "Digicode, national programming competition: 2nd place.",
      hy: "Digicode ազգային ծրագրավորման մրցույթ՝ 2-րդ տեղ։" } },
    { year: "----", level: "WIN", text: {
      en: "Dilijan Business Hackathon: 1st place.",
      hy: "Dilijan Business Hackathon՝ 1-ին տեղ։" } },
    { year: "2025", level: "RUN", text: {
      en: "Hackathons: DevHacks 2025, MPP Insights Hackathon 2025.",
      hy: "Հաքաթոններ՝ DevHacks 2025, MPP Insights Hackathon 2025։" } },
    { year: "----", level: "JOB", text: {
      en: "ML Engineering Intern, Codveda Technologies.",
      hy: "ML Engineering պրակտիկանտ, Codveda Technologies։" } },
    { year: "----", level: "JOB", text: {
      en: "Full-stack programmer intern: a dentist's website, AI chatbots, REST APIs and WebSockets.",
      hy: "Full-stack ծրագրավորող պրակտիկանտ՝ ատամնաբույժի կայք, AI չաթբոտներ, REST API և WebSocket։" } },
    { year: "----", level: "EDU", text: {
      en: "Samsung Innovation Campus, mobile track: Java and Android, built a complete app.",
      hy: "Samsung Innovation Campus, մոբայլ հոսք՝ Java և Android, ստեղծել եմ ամբողջական հավելված։" } },
    { year: "----", level: "EDU", text: {
      en: "Yandex Programming School at VTC: advanced Python, OOP, built a 2D shooter.",
      hy: "Յանդեքսի ծրագրավորման դպրոց (VTC)՝ խորացված Python, OOP, ստեղծել եմ 2D shooter։" } },
    { year: "----", level: "EDU", text: {
      en: "VTC: Python basics, and C++ basics at a summer school.",
      hy: "VTC՝ Python-ի հիմունքներ, ամառային դպրոցում՝ C++-ի հիմունքներ։" } },
    { year: "----", level: "EDU", text: {
      en: "Armath robotics lab: Scratch, KTurtle, Python, C#, programmed robots.",
      hy: "Արմաթ ռոբոտաշինության լաբորատորիա՝ Scratch, KTurtle, Python, C#, ռոբոտների ծրագրավորում։" } },
  ],

  // Blog posts, newest first. "body" is a list of paragraphs.
  // TODO (Alen): replace this sample post with your own.
  posts: [
    {
      id: "hackclub-haven",
      date: "2026-12-03",
      title: { en: "Hack Club Haven: a game in 48 hours", hy: "Hack Club Haven՝ խաղ 48 ժամում" },
      body: {
        en: [
          "I recently took part in Hack Club Haven, and it was pretty cool. It ran on November 14–15, and it was the first year it came to Armenia.",
          "The task was to build a game in 48 hours around a theme. Our theme was “Bounce Back”: a game where you go back in time, or rely on your earlier tries, to reach a goal.",
          "We didn't win, but it was a really good experience in game development, and I hope to take part in more hackathons like this.",
          "You can play our game in the browser: https://gab0yan.itch.io/moonbounce",
        ],
        hy: [
          "Վերջերս մասնակցեցի Hack Club Haven-ին, և դա իսկապես հետաքրքիր էր։ Այն անցկացվեց նոյեմբերի 14–15-ին, և առաջին տարին էր, որ այն եկավ Հայաստան։",
          "Առաջադրանքն էր 48 ժամում ստեղծել խաղ տրված թեմայով։ Մեր թեման «Bounce Back»-ն էր՝ խաղ, որտեղ նպատակին հասնելու համար կարող ես վերադառնալ ժամանակի մեջ կամ հենվել քո նախորդ փորձերի վրա։",
          "Մենք չհաղթեցինք, բայց դա շատ լավ փորձ էր խաղերի մշակման մեջ, և հուսով եմ՝ դեռ կմասնակցեմ նման հաքաթոնների։",
          "Մեր խաղը կարող եք խաղալ բրաուզերում՝ https://gab0yan.itch.io/moonbounce",
        ],
      },
    },
    {
      id: "hello-world",
      date: "2026-10-28",
      title: { en: "Hello, world", hy: "Բարև, աշխարհ" },
      body: {
        en: [
          "This is my new site. Here I will write short notes about my projects, competitions and what I learn.",
          "First up: progress on ArSen_AI and tests with real users.",
        ],
        hy: [
          "Սա իմ նոր կայքն է։ Այստեղ կգրեմ կարճ գրառումներ իմ նախագծերի, մրցույթների և իմ սովորածի մասին։",
          "Առաջինը՝ ArSen_AI-ի առաջընթացը և փորձարկումներ իրական օգտատերերի հետ։",
        ],
      },
    },
  ],
};
