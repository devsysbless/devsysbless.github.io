import {
  MonitorSmartphone,
  Workflow,
  ServerCog,
  Database,
  Network,
  Stethoscope,
  MessagesSquare,
  UserCheck,
  Target,
  KeyRound,
  HeartHandshake,
  MessageCircle,
  FileText,
  Hammer,
  PackageCheck,
  LifeBuoy,
} from 'lucide-react'
import { CAREER_START_YEAR } from './experience.js'

// ============================================================
// Teks website versi BAHASA INGGRIS (bahasa default).
// Pasangannya content.id.js — setiap perubahan di sini harus dibuat juga di sana
// (susunan, id, dan jumlah isinya harus sama).
// ============================================================

// Judul tab & deskripsi halaman. Samakan dengan index.html (dibaca Google & preview link).
export const META = {
  title: 'Dev Sys Bless — Systems That Bless, Not Burden',
  description: `Dev Sys Bless: cross-platform apps (responsive web/PWA, mobile & desktop), automation, servers & cloud, data & dashboards, and network monitoring apps. Built directly by a practitioner who has worked in the IT world since ${CAREER_START_YEAR}, explained in everyday language.`,
}

// Teks tetap di tiap section (judul, tombol, label)
export const UI = {
  nav: {
    label: 'Main navigation',
    cta: 'Free Consultation',
    toLight: 'Switch to light mode',
    toDark: 'Switch to dark mode',
    menu: 'Open menu',
    language: 'Choose language',
  },
  hero: {
    pill: 'Software · DevOps · Data',
    // Kata di `highlight` diberi warna gradasi
    title: { before: 'Systems That ', highlight: 'Bless', after: ', Not Burden.' },
    sub: `Dev Sys Bless helps small and medium businesses get their technology in order — from apps and automation to servers and data. Explained in everyday language, and built directly by a practitioner who has been in the IT world since ${CAREER_START_YEAR}.`,
    ctaPrimary: 'Tell Us Your Problem',
    ctaSecondary: 'What do I need?',
    assurances: ['Free prototype', 'Pay in stages', 'You own the code'],
    cardLabel: 'Example of a healthy system',
    cardName: 'your-business-status',
    cardTitle: 'This is how a healthy system feels:',
    cardFoot: 'You focus on selling. The system quietly does its job.',
  },
  finder: {
    eyebrow: 'Does this sound familiar?',
    title: 'Click the problem that sounds most like yours',
    lead: 'No need to know the technical terms. Just pick one and we will show you the solution.',
    solution: 'The solution:',
    firstStep: 'A first step you can take',
    cta: 'Discuss this problem',
    empty: 'Pick one of the problems to see its solution.',
  },
  services: {
    eyebrow: 'Services',
    title: 'One place for everything, from apps to servers',
    lead: 'Normally you would need a separate programmer, server admin, and data manager. Here, everything is handled by one person who understands the whole picture.',
  },
  offers: {
    free: 'Free',
    packagesTitle: 'If it feels right, here is what the packages look like',
    recommended: 'Recommended',
    from: 'from',
    noPrice: 'Written estimate before we start',
    cta: 'Request a written proposal',
    workDays: 'Working days',
  },
  principles: {
    eyebrow: 'What makes us different',
    title: 'The B·L·E·S·S principles',
    lead: 'Our name is more than just a name. Each letter is a promise about how we work with you.',
  },
  vision: { eyebrow: 'Where we are heading', title: 'Vision & Mission', vision: 'Vision', mission: 'Mission' },
  process: {
    eyebrow: 'How it works',
    title: '5 steps, no hassle',
    lead: 'You always know which stage we are at, what is being worked on, and what you will receive.',
  },
  faq: { eyebrow: 'FAQ', title: 'Frequently asked questions' },
  contact: {
    eyebrow: 'Free consultation',
    title: 'Tell us your problem. We will help turn it into a solution.',
    lead: 'No technical documents needed. Just tell us what is getting in the way of your business today — we will reply with initial advice, with no obligation.',
    copyEmail: 'Copy email address',
    successTitle: 'Message sent!',
    // Alamat email pengunjung (tebal) disisipkan di antara dua kalimat ini
    successBefore: (name) => `Thank you, ${name}. We have received your story and will reply to `,
    successAfter: ' as soon as possible.',
    sendAnother: 'Send another message',
    optional: '(optional)',
    name: 'Your name',
    namePlaceholder: 'e.g. Budi',
    email: 'Email',
    emailPlaceholder: 'name@email.com',
    phone: 'Phone / WhatsApp',
    phonePlaceholder: '08xx-xxxx-xxxx',
    business: 'Business name / type',
    businessPlaceholder: 'e.g. Hardware store, clinic, café',
    need: 'What you need',
    story: 'Briefly describe the problem',
    storyPlaceholder: 'e.g. Every month-end our admin needs 3 days to compile sales from 4 branches…',
    or: 'Or',
    viaEmailApp: 'send it from your email app',
    sending: 'Sending…',
    send: 'Send Message',
    sendByEmail: 'Send by Email',
    noteApi: 'Your message comes straight to us. You will receive a confirmation email.',
    noteMailto: 'This button opens your email app with the message already written.',
    mail: {
      subject: 'Consultation',
      hello: 'Hello',
      name: 'Name',
      phone: 'Phone / WhatsApp',
      business: 'Business',
      need: 'Need',
      story: 'Short description',
    },
  },
  footer: {
    tagline: 'Systems That Bless, Not Burden.',
    label: 'Footer navigation',
    contact: 'Contact',
    madeWith: 'Made with heart.',
  },
  whatsapp: 'Chat via WhatsApp',
}

// Pesan gagal, dipilih dari kode error di lib/api.js
export const ERRORS = {
  offline: 'Unable to connect. Please check your internet connection.',
  contactInvalid: 'Please check your details, especially the email address.',
  contactLimit: 'Too many messages from your network. Please try again in about an hour.',
  contactFailed: 'Your message could not be sent. Please try again in a moment.',
  chatLimit: 'The question limit has been reached. Please try again later or use the contact form.',
  chatBusy: 'The assistant is busy. Please try again in a moment.',
}

// Ditampilkan bila backend aktif (pencatatan kunjungan & formulir lewat server)
export const PRIVACY_NOTE =
  'This website records visit data — IP address, approximate location, and device & browser type — for statistics and security. Your data is not sold or shared with other parties.'

export const NAV = [
  { href: '#layanan', label: 'Services' },
  { href: '#paket', label: 'Packages' },
  { href: '#prinsip', label: 'Principles' },
  { href: '#visi-misi', label: 'Vision & Mission' },
  { href: '#faq', label: 'FAQ' },
]

export const HERO_STATUS = [
  { text: 'Website & apps online', note: 'monitored 24 hours a day' },
  { text: 'Automatic data backups', note: 'every night' },
  { text: 'Daily reports delivered', note: 'no retyping' },
  { text: 'Stock always up to date', note: 'check it from your phone' },
]

export const SERVICES = [
  {
    id: 'aplikasi',
    icon: MonitorSmartphone,
    title: 'Apps Built Around Your Needs',
    plain:
      'Cross-platform apps: Responsive Web (PWA), Mobile & Desktop — apps that follow the way your business works, instead of forcing you to follow the app.',
    examples: [
      'Responsive web (PWA) & admin dashboards',
      'Mobile apps (Android & iOS)',
      'Desktop apps (Windows)',
      'Point of sale, stock, orders & attendance',
    ],
  },
  {
    id: 'otomasi',
    icon: Workflow,
    title: 'Routine Work Automation',
    plain: 'Let computers do the boring work while your team focuses on what matters.',
    examples: [
      'Automatic reports by email',
      'Data sync between apps',
      'Data import from Excel / web',
      'Third-party API integration',
    ],
  },
  {
    id: 'server',
    icon: ServerCog,
    title: 'Servers, Cloud & DevOps',
    plain: 'Your apps stay up, stay secure, and can be updated without drama.',
    examples: [
      'VPS / cloud setup',
      'Docker & automated deployment (CI/CD)',
      'Monitoring & outage alerts',
      'Domains, SSL & server migration',
    ],
  },
  {
    id: 'data',
    icon: Database,
    title: 'Data & Dashboards',
    plain: 'Turn piles of scattered data into numbers you can use to make decisions.',
    examples: [
      'Move from Excel to a database',
      'Scheduled backups & recovery',
      'Sales / operations dashboards',
      'Data access control',
    ],
  },
  {
    id: 'jaringan',
    icon: Network,
    title: 'Network Monitoring Apps',
    plain: 'See the state of your office network on one screen — know about problems before your staff complain.',
    examples: [
      'Device & connection status dashboard',
      'Alerts when the internet / a device goes down',
      'Bandwidth usage reports',
      'Hotspot user & voucher management',
    ],
  },
  {
    id: 'cek-kesehatan',
    icon: Stethoscope,
    title: 'IT Health Check',
    plain: 'Like a medical check-up, but for your business systems. Know the risks before they become problems.',
    examples: [
      'Basic security audit',
      'Review of vendor-built apps',
      'Step-by-step digitalization roadmap',
      'Guidance on choosing software',
    ],
  },
]

// Pemilih masalah: orang awam cukup klik masalah yang paling mirip.
export const PROBLEMS = [
  {
    id: 'excel',
    text: 'Our data is still in Excel, scattered across many laptops, and we are afraid of losing it.',
    service: 'data',
    answer:
      'We bring your data together into one tidy database, with automatic backups every night. If a laptop breaks, your data is still safe.',
    firstStep: 'Send us a sample of the Excel file you use most — we will map it out together.',
  },
  {
    id: 'ketik-ulang',
    text: 'The same work gets retyped every day: summaries, reports, copy-paste.',
    service: 'otomasi',
    answer:
      'Repetitive work can be run automatically by a small program. Reports create themselves and go straight to your email.',
    firstStep: 'Write down the one routine task that takes the most time, then walk us through the steps.',
  },
  {
    id: 'web-mati',
    text: 'Our website or app suddenly goes down, and nobody knows why.',
    service: 'server',
    answer:
      'We set up monitoring that alerts you as soon as something goes wrong — often before your customers notice — then tidy up the server so it is more resilient.',
    firstStep: 'Gather the details of the hosting / server you are using now.',
  },
  {
    id: 'wifi',
    text: 'The office internet keeps dropping, but nobody knows which device is causing it.',
    service: 'jaringan',
    answer:
      'We build you a monitoring app that shows the state of every network device on one screen and sends an alert when one goes down. You know where the problem is instead of guessing.',
    firstStep:
      'List the network devices you have (router brand, number of access points) and when the problems usually happen.',
  },
  {
    id: 'vendor',
    text: 'We paid a vendor, but the app is hard to change and we were never given the code.',
    service: 'cek-kesehatan',
    answer:
      'We check the condition of your app, explain the risks in plain language, then give you options: continue it, fix it, or rebuild it.',
    firstStep: 'Collect the access you have (hosting, domain, app admin account).',
  },
  {
    id: 'mulai',
    text: 'We want to "go digital" but do not know where to start without wasting money.',
    service: 'aplikasi',
    answer:
      'Start with what has the most impact: small, but felt right away. It could be a website, a phone app, or a desktop app — we pick the best fit, then build it in stages to suit your budget.',
    firstStep: 'Tell us how your business runs, from an incoming order until the customer receives the product/service.',
  },
]

// Prinsip kerja — huruf depannya membentuk kata B.L.E.S.S.
export const PRINCIPLES = [
  {
    letter: 'B',
    icon: MessagesSquare,
    title: 'Broken Down Simply',
    desc: 'No confusing jargon. Every proposal is explained like a chat with a friend, so you can decide with confidence.',
  },
  {
    letter: 'L',
    icon: UserCheck,
    title: 'Linked Straight to the Expert',
    desc: 'No messages lost along the way. You talk directly to the person who designs, builds, and maintains your system.',
  },
  {
    letter: 'E',
    icon: Target,
    title: 'Efficient & Fit for Purpose',
    desc: 'The right solution, not the most complicated or most expensive one. If a tidied-up spreadsheet is enough, we will tell you so.',
  },
  {
    letter: 'S',
    icon: KeyRound,
    title: 'Signed Over in Full',
    highlight: '100% of the code & access is yours',
    desc: 'Source code, server access, and documentation are handed over to you. You are never "held hostage" by a vendor — including us.',
  },
  {
    letter: 'S',
    icon: HeartHandshake,
    title: 'Staying by Your Side',
    desc: 'Finished building does not mean finished caring. There is a warranty period and optional routine maintenance to keep your system healthy.',
  },
]

export const VISION =
  'To be the technology partner that lets every business — however small — enjoy the benefits of good systems: calm, tidy, and always growing.'

export const MISSIONS = [
  'Translate technology into everyday language, so every client can make decisions with confidence.',
  'Build solutions that are fit for purpose and within budget — not the most expensive or most complicated.',
  'Hand over full ownership to the client: source code, access, and documentation.',
  'Keep systems healthy after they are built through ongoing support and maintenance.',
  'Share knowledge openly through open source and education, so the local digital ecosystem grows too.',
]

export const PROCESS = [
  { icon: MessageCircle, title: 'Talk First', desc: 'Describe your problem in your own words. The first consultation is free.' },
  {
    icon: FileText,
    title: 'Diagnosis & Proposal',
    desc: 'You receive a written proposal: what the problem is, what the solution is, how long it takes, and what it costs.',
  },
  {
    icon: Hammer,
    title: 'Build in Stages',
    desc: 'Built piece by piece with regular demos. You see the progress instead of just waiting.',
  },
  {
    icon: PackageCheck,
    title: 'Handover',
    desc: 'The system, source code, access, and user guide are all handed over to you.',
  },
  {
    icon: LifeBuoy,
    title: 'Support & Care',
    desc: 'A warranty period for fixes, plus optional monthly maintenance if you need it.',
  },
]

// ============================================================
// Paket & promosi (section #paket)
// Prinsip: tidak ada harga coret, countdown, atau testimoni rekaan.
// Harga `price` = batas bawah ("mulai dari"); harga akhir tetap lewat usulan tertulis.
// Kosongkan bila belum mau ditampilkan: tampil "Written estimate before we start".
// ============================================================
export const OFFERS = {
  eyebrow: 'Packages & Offers',
  title: 'See the result first, then decide',
  lead: 'AI makes the groundwork much faster. We pass those savings back to you as lower risk: try it first, clear pricing, pay in stages.',
  // Alasan di balik harga — orang percaya harga yang ada alasannya
  honesty:
    'We use AI to speed up the work, then every result is checked and directed by an experienced practitioner. Fast, but with a human who takes responsibility.',
}

// Langkah pertama tanpa biaya — mengurangi rasa takut "salah beli".
// `need` harus sama dengan salah satu `value` di CONTACT_NEEDS (tidak diterjemahkan).
export const FREE_STARTERS = [
  {
    id: 'prototipe',
    need: 'Prototipe gratis (1–2 minggu)',
    title: 'Free Prototype',
    badge: 'Most popular to try',
    desc: 'Tell us one problem. Within 1–2 weeks you receive a clickable sample of the screens, so you can judge for yourself before paying anything.',
    points: ['One main workflow', 'No obligation to continue', 'Yours to take to another team'],
    cta: 'Request a prototype',
  },
  {
    id: 'cek-ringan',
    need: 'Cek kesehatan IT',
    title: 'Light IT Health Check',
    desc: 'A relaxed conversation about the systems you use now, followed by a written summary: what is safe, what is risky, and what can wait.',
    points: ['Simple written summary', 'No technical jargon', 'Great for vendor-built apps'],
    cta: 'Schedule a check',
  },
]

export const PACKAGES = [
  {
    id: 'mulai',
    need: 'Aplikasi (web / HP / desktop)',
    name: 'Starter',
    for: 'One clear problem',
    price: 'IDR 8 million',
    duration: '± 4–6 weeks',
    points: ['One app / one automation', 'Responsive web (PWA)', 'Demo at every stage', 'Code & access handover'],
  },
  {
    id: 'bisnis',
    need: 'Aplikasi (web / HP / desktop)',
    name: 'Business',
    for: 'Businesses that want everything in order',
    price: 'IDR 30 million',
    duration: '± 2–4 months',
    featured: true,
    points: [
      'Several connected modules',
      'Web + mobile / desktop',
      'Server, backup & monitoring',
      'Team training',
      'Warranty + initial maintenance',
    ],
  },
  {
    id: 'khusus',
    need: 'Belum tahu, mau konsultasi',
    name: 'Custom',
    for: 'Large or unusual needs',
    price: '',
    duration: 'As per written proposal',
    points: ['Designed from scratch with you', 'Split into stages to fit your budget', 'Integration with existing systems'],
  },
]

// Pembalik risiko — setiap janji harus benar-benar ditepati
export const GUARANTEES = [
  { icon: 'wallet', title: 'Pay in stages', desc: 'You pay after seeing a demo, not everything up front.' },
  { icon: 'key', title: 'You own the code', desc: '100% of the code & access is handed over. No vendor lock-in.' },
  { icon: 'shield', title: 'Fix warranty', desc: 'A warranty period after handover, written in the proposal.' },
]

// Jam kerja yang jujur — durasi paket di atas sudah memperhitungkan ini.
export const WORK_SCHEDULE = {
  title: 'A note on timing',
  desc: 'Projects are worked on 2 days a week, on Saturday and Sunday. The durations above already take this schedule into account, so you know from the start when you can see results.',
  days: ['Saturday', 'Sunday'],
}

export const FAQ = [
  {
    q: 'I know nothing about technology. Is that okay?',
    a: 'You are exactly who we are here for. Just describe the problem in everyday language and leave the technical side to us. Every decision is explained until you understand it.',
  },
  {
    q: 'Do you only build websites?',
    a: 'No. We build cross-platform apps: responsive web (PWA), mobile (Android & iOS), and desktop for office computers. We help you choose the form that best fits your needs and budget — often one system can be used from both computers and phones.',
  },
  {
    q: 'How much does it cost?',
    a: 'It depends on the size of what you need, but there are no surprise fees. The consultation and initial prototype are free, then you receive a written proposal with the scope, duration, and cost breakdown before paying anything. Payment is split into stages after each demo. See the Packages section for an idea.',
  },
  {
    q: 'I hear it is made with AI. Is the quality guaranteed?',
    a: 'We use AI to speed up routine work, not to replace responsibility. Every result is checked and directed by an experienced practitioner, tested, then documented. Because the code is handed over to you, anyone can check its quality at any time.',
  },
  {
    q: 'My business is still small. Is it worth it?',
    a: 'Absolutely. Many small improvements — like automatic backups or automatic reports — cost little but make a difference every day.',
  },
  {
    q: 'Will the source code and access belong to me?',
    a: 'Yes, 100%. Source code, server access, domain, and documentation are handed over to you. If you ever want to move to another team, everything is ready.',
  },
  {
    q: 'What if something goes wrong after it is finished?',
    a: 'Every project has a warranty period for fixes. After that, you can choose monthly maintenance from IDR 500 thousand (backups, monitoring, and small fixes), or per-incident help when needed.',
  },
  {
    q: 'Can you continue an app built by another vendor?',
    a: 'Yes. We start with an "IT Health Check" to see its condition, then give you honest options: continue it, fix it, or rebuild it.',
  },
  {
    q: 'When will my project be worked on?',
    a: 'Work is done 2 days a week, on Saturday and Sunday. That is why every written proposal includes an estimated duration that already takes this schedule into account, and you follow the progress through a demo at each stage.',
  },
  {
    q: 'Do you work online or on-site?',
    a: 'Almost all work can be done remotely, so your location is not an obstacle. If needed, in-person meetings can be arranged by agreement.',
  },
]

// Kantor pixel + asisten AI (section #kantor). Hanya tampil bila API & AI aktif.
export const OFFICE = {
  eyebrow: 'Virtual Office',
  title: 'Drop by our office',
  lead: 'Meet Sasa, the Dev Sys Bless virtual assistant. Ask anything about our services and get an answer right away.',
  canvasLabel:
    'Illustration of the Dev Sys Bless pixel office: three virtual employees (Rara, Dimas, Sasa) at their desks, and you in the lobby.',
  you: 'You',
  agentStatus: { idle: 'taking it easy', working: 'working', failed: 'having trouble' },
  hint: 'Click a character to say hello.',
  status: { online: 'Virtual assistant · online', typing: 'Virtual assistant · typing…' },
  inputLabel: 'Question for Sasa',
  send: 'Send',
  agents: [
    { id: 'resepsionis', name: 'Rara', role: 'Receptionist', intro: 'Hi! I receive the messages from the contact form.' },
    { id: 'analis', name: 'Dimas', role: 'Analyst', intro: 'I tidy up the numbers so they are easy to read.' },
    { id: 'asisten', name: 'Sasa', role: 'Assistant', intro: 'Got a question? Type it in the chat box!' },
  ],
  greeting:
    'Hi, I am Sasa 👋 I can explain Dev Sys Bless services, how we work, and what kind of app suits your business. What would you like to know?',
  suggestions: ['What services do you offer?', 'Can you build a phone app?', 'How much does it cost?', 'Is it right for a small business?'],
  placeholder: 'Type your question…',
  typing: 'Typing…',
  privacyNote:
    'Please do not write personal data. Phone numbers, emails, and addresses are automatically masked before being sent to the AI, and chats are not stored.',
  redactedNote: 'Personal data masked',
  disclaimer: 'Answers are AI-generated and may be wrong. To be certain, contact us through the contact form.',
  contactCta: 'Consult via the form',
}

// Pilihan "What you need". `value` dikirim ke backend dan HARUS sama di kedua bahasa
// (dipakai sebagai kategori di devsysbless-api); hanya `label` yang diterjemahkan.
export const CONTACT_NEEDS = [
  { value: 'Aplikasi (web / HP / desktop)', label: 'App (web / phone / desktop)' },
  { value: 'Otomasi pekerjaan', label: 'Work automation' },
  { value: 'Server / cloud', label: 'Server / cloud' },
  { value: 'Data & dashboard', label: 'Data & dashboard' },
  { value: 'Aplikasi pemantau jaringan', label: 'Network monitoring app' },
  { value: 'Cek kesehatan IT', label: 'IT health check' },
  { value: 'Belum tahu, mau konsultasi', label: 'Not sure yet, I want a consultation' },
  { value: 'Prototipe gratis (1–2 minggu)', label: 'Free prototype (1–2 weeks)' },
]
