import { caseDepth } from './case-depth'
const l=(en,fa,de)=>({en,fa,de})
const entries={
  'ai-assistant':{
    title:l('AI Assistant: local models and retrieval','دستیار هوش مصنوعی؛ مدل محلی و بازیابی دانش','KI-Assistent: lokale Modelle und Retrieval'),
    lead:l('A practical assistant developed through deployment and real usage, connecting local language models to a Django backend.','دستیار کاربردی توسعه‌یافته تا استقرار و استفاده واقعی، با اتصال مدل‌های محلی به بک‌اند جنگو.','Ein praktischer Assistent, bis zur Bereitstellung und Nutzung entwickelt, mit lokalen Sprachmodellen und Django-Backend.'),
    problem:l('Connect document knowledge and language models inside a usable software application.','اتصال دانش اسناد و مدل‌های زبانی در یک نرم‌افزار قابل استفاده.','Dokumentenwissen und Sprachmodelle in einer nutzbaren Anwendung verbinden.'),
    solution:l('Python and Django manage the application workflow; Ollama serves local language models, and RAG supplies retrieved knowledge. The current résumé confirms PostgreSQL with pgvector for vector storage, embeddings and semantic retrieval. The project was developed from analysis and architecture through implementation and VPS deployment.','مدیریت جریان برنامه با پایتون و جنگو، اجرای مدل محلی با Ollama و بازیابی دانش با RAG. رزومه فعلی، PostgreSQL همراه pgvector را برای ذخیره برداری، امبدینگ و بازیابی معنایی تأیید می‌کند. پروژه از تحلیل و معماری تا پیاده‌سازی و استقرار روی VPS توسعه یافته است.','Python und Django verwalten den Anwendungsablauf, Ollama führt lokale Modelle aus und RAG liefert Wissen. Der aktuelle Lebenslauf bestätigt PostgreSQL mit pgvector für Vektorspeicherung, Embeddings und semantisches Retrieval. Das Projekt reicht von Analyse und Architektur bis zur Implementierung und VPS-Bereitstellung.'),
  },
  'intelligent-asset-valuation':{
    title:l('Intelligent product inquiry & asset valuation','استعلام هوشمند قیمت کالا و ارزش‌گذاری دارایی','Intelligente Produktpreisanfrage & Vermögensbewertung'),
    lead:l('A price inquiry and valuation project, separate from the Houshiva Track asset management platform.','پروژه استعلام قیمت و ارزش‌گذاری، مستقل از سامانه مدیریت اموال Houshiva Track.','Ein Projekt für Preisanfragen und Bewertung, unabhängig von Houshiva Track.'),
    problem:l('Support product price inquiries and asset valuation using structured information.','پشتیبانی از استعلام قیمت کالا و ارزش‌گذاری اموال با اطلاعات ساختاریافته.','Produktpreisanfragen und Vermögensbewertung mit strukturierten Informationen unterstützen.'),
    solution:l('The existing résumé documents Django, React and SQL Server. Data collection, cleaning, outlier removal and historical comparison are the broader proposed architecture; implementation details and current completion status need verification.','این پروژه در رزومه موجود با Django، React و SQL Server ثبت شده است. جمع‌آوری داده، پاک‌سازی، حذف داده پرت و مقایسه تاریخی، معماری پیشنهادی گسترده‌تر هستند؛ جزئیات پیاده‌سازی و وضعیت تکمیل نیازمند بررسی است.','Im bestehenden Lebenslauf sind Django, React und SQL Server dokumentiert. Datensammlung, Bereinigung, Ausreißerentfernung und historische Vergleiche gehören zum vorgeschlagenen Konzept; Implementierung und Fertigstellungsstand sind noch zu prüfen.'),
  },
  dezast:{
    title:l('DezAst: local discovery in Dezful','دزاست؛ کشف کسب‌وکارهای دزفول','DezAst: lokale Angebote in Dezful'),
    lead:l('A local discovery and marketplace project in planning and development.','پروژه کشف کسب‌وکار محلی و بازارگاه، در مرحله برنامه‌ریزی و توسعه.','Ein lokales Entdeckungs- und Marktplatzprojekt in Planung und Entwicklung.'),
    problem:l('Help people discover local businesses, initially cafés and restaurants.','کمک به پیدا کردن کسب‌وکارهای محلی، با تمرکز اولیه بر کافه‌ها و رستوران‌ها.','Menschen helfen, lokale Unternehmen zu entdecken, zunächst Cafés und Restaurants.'),
    solution:l('Business profiles, listings, online payments and settlement are conceptual scope, not delivered features. The technology stack is unverified.','پروفایل کسب‌وکار، فهرست خدمات، پرداخت آنلاین و تسویه در محدوده مفهومی هستند و به‌عنوان قابلیت تحویل‌شده معرفی نمی‌شوند. فناوری پروژه تأیید نشده است.','Unternehmensprofile, Angebote, Onlinezahlungen und Abrechnung gehören zum Konzept, nicht zu ausgelieferten Funktionen. Der Stack ist nicht bestätigt.'),
  },
  'instagram-automation':{
    title:l('Instagram comment-to-DM automation','اتوماسیون کامنت به دایرکت اینستاگرام','Instagram-Kommentar-zu-DM-Automatisierung'),
    lead:l('A self-hosted automation project currently in development.','پروژه اتوماسیون مستقل، در حال توسعه.','Ein selbst gehostetes Automatisierungsprojekt in Entwicklung.'),
    problem:l('Respond to comments using configured keyword-driven direct-message workflows.','پاسخ به کامنت‌ها با جریان پیام مستقیم مبتنی بر کلیدواژه.','Kommentare mit schlüsselwortgesteuerten Direktnachrichten beantworten.'),
    solution:l('The concept connects comment events to messaging rules. Source-code review is needed before claiming an implemented API integration, webhook flow or final architecture.','ایده پروژه، اتصال رویدادهای کامنت به قواعد پیام‌رسانی است. پیش از ادعای اتصال API پیاده‌سازی‌شده، جریان webhook یا معماری نهایی، کد واقعی باید بررسی شود.','Das Konzept verbindet Kommentarereignisse mit Nachrichtenregeln. Vor Aussagen über implementierte API-Anbindungen, Webhooks oder die finale Architektur muss der Quellcode geprüft werden.'),
  },
}
export const newProjectCopy=Object.fromEntries(['en','fa','de'].map(lang=>[lang,Object.fromEntries(Object.entries(entries).map(([slug,e])=>[slug,{title:e.title[lang],lead:e.lead[lang],overview:e.lead[lang],problem:e.problem[lang],solution:e.solution[lang],build:[e.solution[lang]],features:[],result:e.lead[lang]}]))]))
for (const lang of ['en','fa','de']) for (const [slug,details] of Object.entries(caseDepth[lang])) Object.assign(newProjectCopy[lang][slug],details)
