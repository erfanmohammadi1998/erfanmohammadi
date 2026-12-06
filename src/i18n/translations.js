import { resumeAdditions } from '../data/resume-evidence'
import { biography } from './biography'
import { contentPages } from '../data/content-pages'
import { v2Copy } from './v2'
// UI copy for fa / en / de. Content that belongs to a project, a job or a
// skill lives in src/data; this file is only for the interface around it.

export const supportedLangs = ['fa', 'en', 'de']
export const defaultLang = 'en'

export const translations = {
  fa: {
    dir: 'rtl',
    brand: 'عرفان محمدی',
    meta: {
      title: 'عرفان محمدی | توسعه‌دهنده‌ی بک‌اند پایتون و کارشناس پایگاه داده',
      description: 'عرفان محمدی، توسعه‌دهنده‌ی بک‌اند با پایتون و جنگو و کارشناس SQL Server. بیش از پنج سال سابقه در طراحی و توسعه‌ی نرم‌افزارهای سازمانی.',
    },

    nav: {
      home: 'خانه',
      about: 'درباره من',
      projects: 'نمونه‌کارها',
      skills: 'مهارت‌ها',
      resume: 'رزومه',
      contact: 'تماس',
      talk: 'بیایید حرف بزنیم',
      menu: 'منو',
      close: 'بستن',
      theme: 'تغییر تم',
      skip: 'رفتن به محتوا',
    },

    preloader: ['سلام', 'Hello', 'Hallo', 'Bonjour', 'سلام'],

    hero: {
      badge: 'پذیرای پروژه و همکاری تازه',
      hello: 'سلام، من',
      roles: ['برنامه‌نویس بک‌اند', 'متخصص SQL Server', 'برنامه‌نویس پایتون و جنگو', 'سازنده‌ی سامانه‌های سازمانی'],
      intro: 'توسعه‌دهنده‌ی بک‌اند با بیش از پنج سال سابقه در طراحی و توسعه‌ی نرم‌افزارهای سازمانی. تخصص من پایتون و جنگو، طراحی و بهینه‌سازی پایگاه داده‌ی SQL Server و ساخت سامانه‌هایی است که فرایندهای کسب‌وکار را دقیق، سریع و قابل اتکا می‌کنند.',
      ctaWork: 'نمونه‌کارها را ببینید',
      ctaTalk: 'تماس با من',
      ctaCv: 'دانلود رزومه',
      scroll: 'اسکرول کنید',
      localTime: 'ساعت تهران',
      ring: 'PYTHON • DJANGO • SQL SERVER • REACT • DOCKER • ',
    },

    statement: {
      tag: 'خلاصه',
      text: 'تمرکز من ساخت نرم‌افزارهای سازمانی پایدار و مقیاس‌پذیر است؛ از طراحی مدل داده و بهینه‌سازی پایگاه داده تا توسعه‌ی API. در کنار آن، هوش مصنوعی را به بخشی از خود محصول تبدیل می‌کنم: دستیارهای مبتنی بر مدل‌های زبانی بزرگ (LLM)، پردازش تصویر با بینایی ماشین و خودکارسازی فرایندهای کسب‌وکار. در توسعه هم از ابزارهای هوش مصنوعی مثل Claude و Codex بهره می‌برم تا سریع‌تر و با کیفیت بالاتر تحویل بدهم.',
      more: 'بیشتر درباره‌ی من',
    },

    services: { tag: 'کارهایی که انجام می‌دهم', title: 'از جدول دیتابیس تا صفحه‌ای که کاربر می‌بیند' },

    work: {
      tag: 'نمونه‌کارهای منتخب',
      title: 'چند پروژه که دوستشان دارم',
      all: 'همه‌ی نمونه‌کارها',
      drag: 'بکشید',
    },


    process: { tag: 'روش کار', title: 'پروژه با من این‌طور جلو می‌رود' },

    experienceShort: { tag: 'سابقه', title: 'کجا کار می‌کنم', more: 'سابقه‌ی کامل' },

    cta: {
      eyebrow: 'پروژه‌ی بعدی',
      title: 'بیایید با هم بسازیمش',
      body: 'یک سامانه‌ی سازمانی، یک API یا دیتابیسی که کند شده؛ هر چه هست، برایم بنویسید.',
      button: 'شروع گفتگو',
      emailMe: 'یا مستقیم ایمیل بزنید',
    },

    projects: {
      eyebrow: 'نمونه‌کارها',
      title: 'پروژه‌هایی که ساخته‌ام',
      subtitle: 'هر کدام مسئله‌ی مشخصی را برای یک کسب‌وکار واقعی حل کرده است. می‌توانید بر اساس نوع پروژه فیلتر کنید.',
      count: 'پروژه',
      view: 'مشاهده جزئیات پروژه',
      cursor: 'مشاهده',
      categories: {
        all: 'همه',
        website: 'وب‌سایت',
        software: 'نرم‌افزار',
        'management-system': 'سیستم مدیریتی',
        store: 'فروشگاه',
        dashboard: 'داشبورد',
      },
    },

    project: {
      back: 'بازگشت به نمونه‌کارها',
      similar: 'درخواست پروژه‌ی مشابه',
      live: 'مشاهده پروژه',
      overview: 'معرفی پروژه',
      problem: 'نیاز و مسئله',
      solution: 'راهکار',
      build: 'چطور ساختمش',
      features: 'امکانات',
      result: 'نتیجه',
      tags: 'تکنولوژی‌ها و برچسب‌ها',
      gallery: 'تصاویر پروژه',
      related: 'نمونه‌کارهای دیگر',
      next: 'پروژه‌ی بعدی',
      prev: 'پروژه‌ی قبلی',
      ctaTitle: 'پروژه‌ی بعدی می‌تواند مال کسب‌وکار شما باشد',
      ctaBody: 'اگر نیاز مشابهی دارید یا ایده‌ای برای یک راهکار اختصاصی در ذهن دارید، بیایید درباره‌اش صحبت کنیم.',
      ctaButton: 'درخواست مشاوره',
      category: 'دسته',
      stack: 'تکنولوژی',
      images: 'تصویر',
    },

    lightbox: { close: 'بستن', prev: 'قبلی', next: 'بعدی' },

    about: {
      eyebrow: 'درباره من',
      title: 'عرفان محمدی',
      lead: 'برنامه‌نویس بک‌اند، عاشق دیتابیس، ساکن تهران.',
      story: [
        'برنامه‌نویسی را از هنرستان شروع کردم و بعد کاردانی نرم‌افزار را در آموزشکده‌ی فنی امام صادق گرفتم. بعد از سربازی، دو سال تقریباً تمام وقتم را گذاشتم روی SQL Server و پایتون؛ بیش از ۳۵۰ ساعت دوره، و کنارش پروژه‌های شخصی.',
        'از مرداد ۱۴۰۱ در یک شرکت تولیدی کار می‌کنم. آنجا تقریباً هر واحدی که فکرش را بکنید، از انبار و فروش تا کالیبراسیون و کنترل کیفیت، روی نرم‌افزاری کار می‌کند که من طراحی و پیاده کرده‌ام. یاد گرفتم اول به حرف کسی که پشت سیستم می‌نشیند گوش بدهم و بعد کد بزنم.',
        'سال ۱۴۰۵ هوشیوا را راه انداختم؛ یک استودیوی کوچک که برای کسب‌وکارها نرم‌افزار اختصاصی می‌سازد. هم‌زمان کارشناسی را هم شروع کرده‌ام و آلمانی یاد می‌گیرم.',
      ],
      facts: {
        based: 'محل زندگی',
        focus: 'تمرکز',
        focusValue: 'پایتون، جنگو، SQL Server',
        now: 'الان',
        nowValue: 'نرم‌افزار سازمانی + هوشیوا',
        languages: 'زبان‌ها',
        languagesValue: 'فارسی، انگلیسی، آلمانی',
      },
      experience: 'سابقه‌ی کاری',
      education: 'تحصیلات',
      training: 'دوره‌های تخصصی',
      trainingTotal: 'حدود ۴۲۰ ساعت دوره‌ی تخصصی',
      languages: 'زبان‌ها',
      current: 'فعلی',
      photoAlt: 'عکس عرفان محمدی',
    },

    skills: {
      eyebrow: 'مهارت‌ها',
      title: 'ابزارهایی که هر روز با آن‌ها کار می‌کنم',
      subtitle: 'سطح‌ها همان است که در رزومه نوشته‌ام؛ نه بیشتر، نه کمتر.',
      levels: { 3: 'پیشرفته', 2: 'خوب', 1: 'مقدماتی' },
      groups: {
        backend: 'بک‌اند',
        database: 'پایگاه داده',
        frontend: 'فرانت‌اند',
        devops: 'ابزار و استقرار',
        bi: 'گزارش و هوش تجاری',
        other: 'سایر',
      },
      usageTitle: 'در پروژه‌ها چه چیزی بیشتر استفاده شده؟',
      usageBody: 'این نمودار مستقیم از پروژه‌های بخش نمونه‌کارها شمرده می‌شود.',
      projectsUnit: 'پروژه',
    },

    resume: {
      eyebrow: 'رزومه',
      title: 'رزومه',
      subtitle: 'نسخه‌ی کامل و به‌روز. نسخه‌ی PDF انگلیسی و آلمانی را هم می‌توانید دانلود کنید.',
      downloadEn: 'PDF انگلیسی',
      downloadDe: 'PDF آلمانی',
      print: 'چاپ این صفحه',
      profile: 'خلاصه',
      profileText: 'توسعه‌دهنده‌ی بک‌اند با بیش از پنج سال سابقه‌ی ساخت نرم‌افزار سازمانی برای یک واحد تولیدی. تمرکزم پایتون و جنگو، REST API و Microsoft SQL Server است؛ از تحلیل نیاز و مدل‌سازی داده تا بهینه‌سازی عملکرد و استقرار با Docker. مسئول بیش از ۱۵ ماژول ERP (انبار، فروش، حسابداری، کیفیت، منابع انسانی) و از ۱۴۰۵ بنیان‌گذار استودیوی نرم‌افزاری هوشیوا.',
      experience: 'سابقه‌ی کاری',
      education: 'تحصیلات',
      projects: 'پروژه‌های منتخب',
      training: 'دوره‌های تخصصی',
      skills: 'مهارت‌های فنی',
      languages: 'زبان‌ها',
      contact: 'تماس',
      hours: 'ساعت',
    },

    contact: {
      eyebrow: 'تماس',
      title: 'برایم بنویسید',
      subtitle: 'برای پروژه، همکاری یا فرصت شغلی. معمولاً تا یک روز کاری جواب می‌دهم.',
      formTitle: 'یک پیام کوتاه',
      name: 'اسم شما',
      email: 'ایمیل',
      type: 'موضوع',
      types: ['پروژه‌ی نرم‌افزاری', 'فرصت شغلی', 'مشاوره‌ی دیتابیس', 'سایر'],
      message: 'پیام',
      messagePlaceholder: 'چند خط درباره‌ی کاری که در ذهن دارید…',
      send: 'ارسال با ایمیل',
      sendNote: 'با زدن دکمه، برنامه‌ی ایمیل شما با همین متن باز می‌شود.',
      similarTo: 'درباره‌ی پروژه‌ای شبیه',
      direct: 'راه‌های مستقیم',
      emailLabel: 'ایمیل',
      phoneLabel: 'تلفن / واتساپ / تلگرام',
      location: 'محل',
      copy: 'کپی',
      copied: 'کپی شد',
      social: 'شبکه‌ها',
      houshiva: 'استودیوی من',
    },

    footer: {
      title: 'یک ایده دارید؟',
      sub: 'بیایید درباره‌اش حرف بزنیم.',
      nav: 'صفحه‌ها',
      social: 'شبکه‌ها',
      rights: 'همه‌ی حقوق محفوظ است.',
      top: 'بالای صفحه',
      local: 'ساعت محلی',
    },

    notFound: {
      title: 'این صفحه پیدا نشد',
      body: 'شاید آدرس اشتباه تایپ شده یا صفحه جابه‌جا شده باشد.',
      back: 'برگردیم به خانه',
    },
  },

  en: {
    dir: 'ltr',
    brand: 'Erfan Mohammadi',
    meta: {
      title: 'Erfan Mohammadi | Python Backend Developer & Database Specialist',
      description: 'Erfan Mohammadi, Python / Django backend developer and SQL Server specialist. 5+ years of experience designing and building enterprise software. Open to backend roles in Germany.',
    },

    nav: {
      home: 'Home',
      about: 'About',
      projects: 'Work',
      skills: 'Skills',
      resume: 'Résumé',
      contact: 'Contact',
      talk: 'Let’s talk',
      menu: 'Menu',
      close: 'Close',
      theme: 'Toggle theme',
      skip: 'Skip to content',
    },

    preloader: ['Hello', 'سلام', 'Hallo', 'Bonjour', 'Hello'],

    hero: {
      badge: 'Open to backend roles in Germany',
      hello: 'Hi, I’m',
      roles: ['Backend developer', 'SQL Server specialist', 'Python & Django engineer', 'Builder of business systems'],
      intro: 'Backend developer with 5+ years of experience designing and building enterprise software. I specialise in Python and Django, SQL Server database design and performance tuning, and systems that make business processes faster, more accurate and more reliable.',
      ctaWork: 'See my work',
      ctaTalk: 'Get in touch',
      ctaCv: 'Download CV',
      scroll: 'Scroll',
      localTime: 'Tehran time',
      ring: 'PYTHON • DJANGO • SQL SERVER • REACT • DOCKER • ',
    },

    statement: {
      tag: 'In short',
      text: 'I build stable, scalable enterprise software, from data modelling and database tuning to clean, well-designed APIs. Alongside that, I bring AI into the product itself: assistants built on large language models (LLMs), computer vision for image processing, and automation of business processes. In my own workflow I use AI tools such as Claude and Codex to deliver faster without compromising quality.',
      more: 'More about me',
    },

    services: { tag: 'What I do', title: 'From the database table to the screen people use' },

    work: {
      tag: 'Selected work',
      title: 'A few projects I’m proud of',
      all: 'All projects',
      drag: 'Drag',
    },


    process: { tag: 'How I work', title: 'What working with me looks like' },

    experienceShort: { tag: 'Experience', title: 'Where I work', more: 'Full history' },

    cta: {
      eyebrow: 'Next project',
      title: 'Let’s build it together',
      body: 'A business system, an API, a database that got slow, or a backend role on your team. Drop me a line.',
      button: 'Start a conversation',
      emailMe: 'or email me directly',
    },

    projects: {
      eyebrow: 'Work',
      title: 'Things I’ve built',
      subtitle: 'Each one solved a specific problem for a real business. Filter by type of project.',
      count: 'projects',
      view: 'View project details',
      cursor: 'View',
      categories: {
        all: 'All',
        website: 'Websites',
        software: 'Software',
        'management-system': 'Management systems',
        store: 'Stores',
        dashboard: 'Dashboards',
      },
    },

    project: {
      back: 'Back to work',
      similar: 'Request a similar project',
      live: 'View project',
      overview: 'Overview',
      problem: 'The problem',
      solution: 'The solution',
      build: 'How I built it',
      features: 'Features',
      result: 'Result',
      tags: 'Technologies',
      gallery: 'Screens',
      related: 'More work',
      next: 'Next project',
      prev: 'Previous project',
      ctaTitle: 'Your business could be the next project',
      ctaBody: 'If you need something similar or have an idea for custom software, let’s talk about it.',
      ctaButton: 'Get in touch',
      category: 'Category',
      stack: 'Stack',
      images: 'images',
    },

    lightbox: { close: 'Close', prev: 'Previous', next: 'Next' },

    about: {
      eyebrow: 'About',
      title: 'Erfan Mohammadi',
      lead: 'Backend developer, database nerd, based in Tehran.',
      story: [
        'I started programming at a technical high school, then earned a two-year degree in computer software at Imam Sadegh Technical College. After military service I spent two years almost entirely on SQL Server and Python: more than 350 hours of courses, plus my own side projects.',
        'Since July 2022 I’ve worked as a developer at a manufacturing company. Pretty much every department you can think of, from the warehouse and sales to calibration and quality control, runs on software I designed and built. It taught me to listen to the person who sits in front of the system before writing a line of code.',
        'In 2026 I started Houshiva, a small studio that builds custom software for businesses. I’ve also started a bachelor’s degree alongside work, and I’m learning German because I’d like my next chapter to be on a backend team in Germany.',
      ],
      facts: {
        based: 'Based in',
        focus: 'Focus',
        focusValue: 'Python, Django, SQL Server',
        now: 'Now',
        nowValue: 'Enterprise software + Houshiva',
        languages: 'Languages',
        languagesValue: 'Persian, English, German',
      },
      experience: 'Experience',
      education: 'Education',
      training: 'Professional training',
      trainingTotal: 'Around 420 hours of professional training',
      languages: 'Languages',
      current: 'Current',
      photoAlt: 'Portrait of Erfan Mohammadi',
    },

    skills: {
      eyebrow: 'Skills',
      title: 'The tools I use every day',
      subtitle: 'Levels are exactly what’s on my CV. No inflated percentages.',
      levels: { 3: 'Advanced', 2: 'Good', 1: 'Basic' },
      groups: {
        backend: 'Backend',
        database: 'Databases',
        frontend: 'Frontend',
        devops: 'DevOps & tools',
        bi: 'Reporting & BI',
        other: 'Other',
      },
      usageTitle: 'What shows up most in the work?',
      usageBody: 'Counted directly from the projects in the portfolio.',
      projectsUnit: 'projects',
    },

    resume: {
      eyebrow: 'Résumé',
      title: 'Résumé',
      subtitle: 'The full, current version. You can also download it as a PDF in English or German.',
      downloadEn: 'English PDF',
      downloadDe: 'German PDF',
      print: 'Print this page',
      profile: 'Profile',
      profileText: 'Backend developer with 5+ years of professional experience building in-house enterprise software for an industrial manufacturer. Focus on Python/Django, REST APIs and Microsoft SQL Server, from requirements analysis and data modelling through performance tuning to deployment with Docker. Responsible for more than 15 ERP modules (inventory, sales, accounting, quality management, HR). Since 2026 also founder of my own software studio. Seeking a position as a Python/Django backend developer in a development team in Germany.',
      experience: 'Experience',
      education: 'Education',
      projects: 'Selected projects',
      training: 'Professional training',
      skills: 'Technical skills',
      languages: 'Languages',
      contact: 'Contact',
      hours: 'h',
    },

    contact: {
      eyebrow: 'Contact',
      title: 'Say hello',
      subtitle: 'For a project, a collaboration or a job opening. I usually reply within one working day.',
      formTitle: 'A short message',
      name: 'Your name',
      email: 'Email',
      type: 'Topic',
      types: ['Software project', 'Job opportunity', 'Database consulting', 'Something else'],
      message: 'Message',
      messagePlaceholder: 'A few lines about what you have in mind…',
      send: 'Send via email',
      sendNote: 'This opens your email app with the message filled in.',
      similarTo: 'About a project like',
      direct: 'Direct lines',
      emailLabel: 'Email',
      phoneLabel: 'Phone / WhatsApp / Telegram',
      location: 'Location',
      copy: 'Copy',
      copied: 'Copied',
      social: 'Elsewhere',
      houshiva: 'My studio',
    },

    footer: {
      title: 'Got an idea?',
      sub: 'Let’s talk about it.',
      nav: 'Pages',
      social: 'Elsewhere',
      rights: 'All rights reserved.',
      top: 'Back to top',
      local: 'Local time',
    },

    notFound: {
      title: 'This page doesn’t exist',
      body: 'Maybe the address has a typo, or the page has moved.',
      back: 'Take me home',
    },
  },

  de: {
    dir: 'ltr',
    brand: 'Erfan Mohammadi',
    meta: {
      title: 'Erfan Mohammadi | Python Backend-Entwickler & Datenbank-Spezialist',
      description: 'Erfan Mohammadi, Python/Django Backend-Entwickler und SQL-Server-Spezialist. Über 5 Jahre Erfahrung in Konzeption und Entwicklung von Unternehmenssoftware. Offen für Backend-Stellen in Deutschland.',
    },

    nav: {
      home: 'Start',
      about: 'Über mich',
      projects: 'Projekte',
      skills: 'Skills',
      resume: 'Lebenslauf',
      contact: 'Kontakt',
      talk: 'Kontakt aufnehmen',
      menu: 'Menü',
      close: 'Schließen',
      theme: 'Theme wechseln',
      skip: 'Zum Inhalt',
    },

    preloader: ['Hallo', 'Hello', 'سلام', 'Bonjour', 'Hallo'],

    hero: {
      badge: 'Offen für Backend-Stellen in Deutschland',
      hello: 'Hallo, ich bin',
      roles: ['Backend-Entwickler', 'SQL-Server-Spezialist', 'Python- & Django-Entwickler', 'Entwickler von Unternehmenssoftware'],
      intro: 'Backend-Entwickler mit über 5 Jahren Erfahrung in Konzeption und Entwicklung von Unternehmenssoftware. Meine Schwerpunkte: Python und Django, Design und Performance-Tuning von SQL-Server-Datenbanken sowie Systeme, die Geschäftsprozesse schneller, genauer und verlässlicher machen.',
      ctaWork: 'Projekte ansehen',
      ctaTalk: 'Kontakt',
      ctaCv: 'Lebenslauf (PDF)',
      scroll: 'Scrollen',
      localTime: 'Ortszeit Teheran',
      ring: 'PYTHON • DJANGO • SQL SERVER • REACT • DOCKER • ',
    },

    statement: {
      tag: 'Kurz gesagt',
      text: 'Ich entwickle stabile, skalierbare Unternehmenssoftware, von der Datenmodellierung und dem Datenbank-Tuning bis zu sauber entworfenen APIs. Dazu bringe ich KI direkt ins Produkt: Assistenten auf Basis großer Sprachmodelle (LLMs), Computer Vision für die Bildverarbeitung und die Automatisierung von Geschäftsprozessen. In meiner eigenen Arbeit nutze ich KI-Werkzeuge wie Claude und Codex, um schneller zu liefern, ohne Abstriche bei der Qualität.',
      more: 'Mehr über mich',
    },

    services: { tag: 'Was ich mache', title: 'Von der Datenbanktabelle bis zum Bildschirm' },

    work: {
      tag: 'Ausgewählte Projekte',
      title: 'Ein paar Projekte, auf die ich stolz bin',
      all: 'Alle Projekte',
      drag: 'Ziehen',
    },


    process: { tag: 'Arbeitsweise', title: 'So läuft ein Projekt mit mir' },

    experienceShort: { tag: 'Erfahrung', title: 'Wo ich arbeite', more: 'Kompletter Werdegang' },

    cta: {
      eyebrow: 'Nächstes Projekt',
      title: 'Lassen Sie es uns bauen',
      body: 'Ein Unternehmenssystem, eine API, eine langsam gewordene Datenbank oder eine Backend-Stelle in Ihrem Team. Schreiben Sie mir.',
      button: 'Gespräch beginnen',
      emailMe: 'oder direkt per E-Mail',
    },

    projects: {
      eyebrow: 'Projekte',
      title: 'Was ich gebaut habe',
      subtitle: 'Jedes Projekt hat ein konkretes Problem eines echten Unternehmens gelöst. Nach Projektart filtern:',
      count: 'Projekte',
      view: 'Projektdetails ansehen',
      cursor: 'Ansehen',
      categories: {
        all: 'Alle',
        website: 'Websites',
        software: 'Software',
        'management-system': 'Verwaltungssysteme',
        store: 'Shops',
        dashboard: 'Dashboards',
      },
    },

    project: {
      back: 'Zurück zu den Projekten',
      similar: 'Ähnliches Projekt anfragen',
      live: 'Projekt ansehen',
      overview: 'Überblick',
      problem: 'Ausgangslage',
      solution: 'Lösung',
      build: 'So habe ich es gebaut',
      features: 'Funktionen',
      result: 'Ergebnis',
      tags: 'Technologien',
      gallery: 'Screens',
      related: 'Weitere Projekte',
      next: 'Nächstes Projekt',
      prev: 'Vorheriges Projekt',
      ctaTitle: 'Das nächste Projekt könnte Ihres sein',
      ctaBody: 'Wenn Sie etwas Ähnliches brauchen oder eine Idee für individuelle Software haben, sprechen wir darüber.',
      ctaButton: 'Kontakt aufnehmen',
      category: 'Kategorie',
      stack: 'Stack',
      images: 'Bilder',
    },

    lightbox: { close: 'Schließen', prev: 'Zurück', next: 'Weiter' },

    about: {
      eyebrow: 'Über mich',
      title: 'Erfan Mohammadi',
      lead: 'Backend-Entwickler, Datenbank-Fan, aus Teheran.',
      story: [
        'Mit dem Programmieren habe ich an einer technischen Oberschule angefangen und danach einen zweijährigen Hochschulabschluss in Computer-Software an der Technischen Hochschule Imam Sadegh gemacht. Nach dem Wehrdienst habe ich zwei Jahre fast nur SQL Server und Python gelernt: über 350 Stunden Kurse und dazu eigene Projekte.',
        'Seit Juli 2022 arbeite ich als Entwickler in einem Industriebetrieb. So gut wie jede Abteilung, vom Lager und Vertrieb bis zur Kalibrierung und Qualitätskontrolle, läuft dort auf Software, die ich konzipiert und gebaut habe. Dabei habe ich gelernt, zuerst den Menschen zuzuhören, die mit dem System arbeiten, und erst dann Code zu schreiben.',
        '2026 habe ich Houshiva gegründet, ein kleines Studio für individuelle Business-Software. Parallel habe ich ein Bachelorstudium begonnen und lerne Deutsch, weil ich mein nächstes Kapitel gern in einem Backend-Team in Deutschland schreiben möchte.',
      ],
      facts: {
        based: 'Standort',
        focus: 'Fokus',
        focusValue: 'Python, Django, SQL Server',
        now: 'Aktuell',
        nowValue: 'Unternehmenssoftware + Houshiva',
        languages: 'Sprachen',
        languagesValue: 'Persisch, Englisch, Deutsch',
      },
      experience: 'Berufserfahrung',
      education: 'Ausbildung',
      training: 'Weiterbildung',
      trainingTotal: 'Insgesamt rund 420 Stunden fachliche Weiterbildung',
      languages: 'Sprachen',
      current: 'Aktuell',
      photoAlt: 'Porträt von Erfan Mohammadi',
    },

    skills: {
      eyebrow: 'Skills',
      title: 'Werkzeuge, mit denen ich täglich arbeite',
      subtitle: 'Die Stufen stehen genau so im Lebenslauf. Keine geschönten Prozentwerte.',
      levels: { 3: 'Sehr gut', 2: 'Gut', 1: 'Grundkenntnisse' },
      groups: {
        backend: 'Backend',
        database: 'Datenbanken',
        frontend: 'Frontend',
        devops: 'DevOps & Tools',
        bi: 'Reporting & BI',
        other: 'Weitere',
      },
      usageTitle: 'Was kommt in den Projekten am häufigsten vor?',
      usageBody: 'Direkt aus den Projekten im Portfolio gezählt.',
      projectsUnit: 'Projekte',
    },

    resume: {
      eyebrow: 'Lebenslauf',
      title: 'Lebenslauf',
      subtitle: 'Die vollständige, aktuelle Fassung. Als PDF auf Deutsch oder Englisch zum Download.',
      downloadEn: 'PDF (Englisch)',
      downloadDe: 'PDF (Deutsch)',
      print: 'Seite drucken',
      profile: 'Profil',
      profileText: 'Backend-Entwickler mit über 5 Jahren Berufserfahrung in der Entwicklung unternehmensinterner Software für einen Industriebetrieb. Schwerpunkte: Python/Django, REST-APIs und Microsoft SQL Server, von der Anforderungsanalyse und Datenmodellierung über Performance-Tuning bis zum Deployment mit Docker. Verantwortlich für mehr als 15 ERP-Module (Lager, Vertrieb, Buchhaltung, Qualitätsmanagement, Personal). Seit 2026 zusätzlich Gründer eines eigenen Softwarestudios. Ich suche eine Position als Python/Django Backend Developer in einem Entwicklerteam in Deutschland.',
      experience: 'Berufserfahrung',
      education: 'Ausbildung',
      projects: 'Ausgewählte Projekte',
      training: 'Weiterbildung',
      skills: 'IT-Kenntnisse',
      languages: 'Sprachen',
      contact: 'Kontakt',
      hours: 'Std.',
    },

    contact: {
      eyebrow: 'Kontakt',
      title: 'Schreiben Sie mir',
      subtitle: 'Für ein Projekt, eine Zusammenarbeit oder eine offene Stelle. Ich antworte in der Regel innerhalb eines Werktags.',
      formTitle: 'Eine kurze Nachricht',
      name: 'Ihr Name',
      email: 'E-Mail',
      type: 'Thema',
      types: ['Softwareprojekt', 'Stellenangebot', 'Datenbank-Beratung', 'Etwas anderes'],
      message: 'Nachricht',
      messagePlaceholder: 'Ein paar Zeilen zu Ihrem Vorhaben…',
      send: 'Per E-Mail senden',
      sendNote: 'Öffnet Ihr E-Mail-Programm mit dieser Nachricht.',
      similarTo: 'Zu einem Projekt wie',
      direct: 'Direkter Kontakt',
      emailLabel: 'E-Mail',
      phoneLabel: 'Telefon / WhatsApp / Telegram',
      location: 'Standort',
      copy: 'Kopieren',
      copied: 'Kopiert',
      social: 'Profile',
      houshiva: 'Mein Studio',
    },

    footer: {
      title: 'Eine Idee im Kopf?',
      sub: 'Lassen Sie uns darüber sprechen.',
      nav: 'Seiten',
      social: 'Profile',
      rights: 'Alle Rechte vorbehalten.',
      top: 'Nach oben',
      local: 'Ortszeit',
    },

    notFound: {
      title: 'Diese Seite gibt es nicht',
      body: 'Vielleicht ein Tippfehler in der Adresse, oder die Seite ist umgezogen.',
      back: 'Zur Startseite',
    },
  },
}

for (const lang of supportedLangs) { const C = v2Copy(lang); translations[lang].nav['ai-lab'] = C.lab; translations[lang].nav.architecture = C.architecture }

for (const lang of supportedLangs) {
  const C = v2Copy(lang)
  translations[lang].about.lead = C.principle
  translations[lang].about.story = biography[lang]
  translations[lang].about.facts.focusValue = {fa:'مهندسی هوش مصنوعی، توسعه بک‌اند و پایگاه داده',en:'AI engineering, backend development & databases',de:'KI-Engineering, Backend-Entwicklung & Datenbanken'}[lang]
  translations[lang].about.facts.nowValue = {fa:'شرکت رنگ الوان و هوشیوا',en:'Alvan Paint Company & Houshiva',de:'Alvan Paint Company & Houshiva'}[lang]
  translations[lang].skills.subtitle = {fa:'مهارت‌های تخصصی در توسعه سامانه‌های هوشمند، نرم‌افزار سازمانی و مهندسی داده',en:'Technical expertise in AI systems, enterprise software and data engineering',de:'Fachkenntnisse in KI-Systemen, Unternehmenssoftware und Daten-Engineering'}[lang]
  translations[lang].skills.usageBody = {fa:'فناوری‌های به‌کاررفته در پروژه‌های پورتفولیو و تعداد پروژه‌های مرتبط با هر فناوری',en:'Technologies used across the portfolio and the number of related projects',de:'Technologien im Portfolio und die Anzahl der zugehörigen Projekte'}[lang]
  translations[lang].contact.sendNote = ''
  translations[lang].resume.profileText = C.intro + ' ' + C.aiBody + ' ' + C.backendBody
}

for (const lang of supportedLangs) for (const [page, content] of Object.entries(contentPages)) translations[lang].nav[page] = content.title[lang]
