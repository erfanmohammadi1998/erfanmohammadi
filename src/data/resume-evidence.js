const l=(en,fa,de)=>({en,fa,de})
// Professional facts from the user-supplied current Persian CV (read 2026-12-05).
// Personal address, salary expectations and unrelated personal details are not public content.
export const resumeAdditions={
  role:l('Software Developer & AI Engineer | Database Specialist','توسعه‌دهنده نرم‌افزار و مهندس هوش مصنوعی | کارشناس پایگاه داده','Softwareentwickler & KI-Engineer | Datenbankspezialist'),
  bullets:[
    l('Design and integrate Generative AI and large language models into enterprise applications, connecting model workflows to backend services and REST APIs.','طراحی و یکپارچه‌سازی Generative AI و مدل‌های زبانی بزرگ در سامانه‌های سازمانی و اتصال جریان مدل به سرویس بک‌اند و REST API.','Entwurf und Integration generativer KI und großer Sprachmodelle in Unternehmensanwendungen sowie Anbindung an Backend-Dienste und REST-APIs.'),
    l('Develop RAG and semantic retrieval workflows using embeddings and vector databases, alongside prompt engineering and tool-calling agents.','توسعه جریان RAG و بازیابی معنایی با امبدینگ و پایگاه داده برداری، در کنار مهندسی پرامپت و عامل‌های دارای فراخوانی ابزار.','Entwicklung von RAG und semantischem Retrieval mit Embeddings und Vektordatenbanken sowie Prompt Engineering und Agenten mit Werkzeugaufrufen.'),
    l('Work with Python AI services, OpenAI/Groq APIs, local models through Ollama, LangChain and LangGraph; use AI-assisted development tools including Claude Code and Codex.','کار با سرویس AI پایتون، APIهای OpenAI و Groq، مدل محلی از طریق Ollama، LangChain و LangGraph؛ استفاده از Claude Code و Codex در فرایند توسعه نرم‌افزار.','Arbeit mit Python-KI-Diensten, OpenAI-/Groq-APIs, lokalen Ollama-Modellen, LangChain und LangGraph sowie Claude Code und Codex im Entwicklungsprozess.'),
  ],
  modulesTitle:l('Enterprise systems I work on','حوزه‌های نرم‌افزار سازمانی','Bereiche der Unternehmenssoftware'),
  modules:[
    l('Inventory, sales, orders and purchasing','انبار، فروش، سفارشات و خرید','Lager, Vertrieb, Aufträge und Einkauf'),
    l('Accounting, cash operations and asset depreciation','حسابداری، صندوق، اموال و استهلاک','Buchhaltung, Kasse und Anlagenabschreibung'),
    l('HR, personnel and administrative services','منابع انسانی، پرسنلی و خدمات اداری','Personalwesen und Verwaltung'),
    l('Maintenance, calibration and quality assurance/control','تعمیر و نگهداری، کالیبراسیون و QA/QC','Instandhaltung, Kalibrierung und QA/QC'),
    l('Product and contact master data, reporting and dashboards','بانک اطلاعات کالا و اشخاص، گزارش و داشبورد','Produkt-/Kontaktdaten, Berichte und Dashboards'),
  ],
  story:[
    l('My enterprise work brings software, data and AI together: backend services and business rules sit alongside SQL Server/PostgreSQL engineering, document retrieval and language-model integration.','در کار سازمانی، نرم‌افزار، داده و AI را کنار هم قرار می‌دهم: سرویس بک‌اند و قواعد کسب‌وکار در کنار مهندسی SQL Server/PostgreSQL، بازیابی اسناد و اتصال مدل زبانی.','Meine Unternehmensarbeit verbindet Software, Daten und KI: Backend-Dienste und Geschäftsregeln ergänzen SQL-Server-/PostgreSQL-Engineering, Dokument-Retrieval und Sprachmodellintegration.'),
    l('The current AI Assistant résumé entry confirms PostgreSQL with pgvector for vector storage, alongside Django, Ollama and RAG. My portfolio also covers management dashboards, market intelligence, valuation, document management and educational SaaS.','در رزومه فعلی، PostgreSQL همراه pgvector برای ذخیره برداری دستیار AI، در کنار Django، Ollama و RAG تأیید شده است. نمونه‌کارهایم همچنین داشبورد مدیریتی، هوش بازار، ارزش‌گذاری، مدیریت اسناد و SaaS آموزشی را پوشش می‌دهند.','Der aktuelle Lebenslauf bestätigt PostgreSQL mit pgvector für den KI-Assistenten neben Django, Ollama und RAG. Das Portfolio umfasst außerdem Management-Dashboards, Marktanalyse, Bewertung, Dokumentenverwaltung und Bildungs-SaaS.'),
    l('I continue studying Computer Engineering with a software focus alongside professional work. My training includes databases, performance tuning, business intelligence, Python, data analysis and AI engineering.','هم‌زمان با کار حرفه‌ای، در مهندسی کامپیوتر با گرایش نرم‌افزار تحصیل می‌کنم. آموزش‌هایم پایگاه داده، بهینه‌سازی کارایی، هوش تجاری، پایتون، تحلیل داده و مهندسی AI را پوشش می‌دهند.','Parallel zur Arbeit studiere ich Computer Engineering mit Software-Schwerpunkt. Meine Weiterbildung umfasst Datenbanken, Performance-Tuning, Business Intelligence, Python, Datenanalyse und KI-Engineering.'),
  ],
  skillGroups:[
    {title:l('AI systems and orchestration','سیستم‌های AI و ارکستریشن','KI-Systeme und Orchestrierung'),items:['LLMs','Generative AI','RAG','AI Agents','Tool / Function Calling','LangChain','LangGraph','Prompt Engineering','Context / Token Management']},
    {title:l('Retrieval and data workflows','بازیابی و جریان داده','Retrieval und Datenverarbeitung'),items:['Embeddings','Semantic Search','Vector Search','Cosine Similarity','PostgreSQL + pgvector','ChromaDB','NumPy','Pandas']},
    {title:l('Model platforms and engineering tools','پلتفرم مدل و ابزار مهندسی','Modellplattformen und Engineering-Werkzeuge'),items:['OpenAI API','Groq API','Ollama','Claude Code','OpenAI Codex','Git','Docker']},
  ],
  evidenceLabel:l('Additional detail from my current résumé','جزئیات تکمیلی از رزومه فعلی','Ergänzungen aus meinem aktuellen Lebenslauf'),
  experienceLink:l('Explore my professional experience','مشاهده سابقه حرفه‌ای','Berufserfahrung entdecken'),
}
