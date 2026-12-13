export type Lang = 'en' | 'tr';
export type Theme = 'light' | 'dark';
export const links = {
 github:'https://github.com/ibrahimoz16',
 demo:'https://ibrahimoz16.github.io/cafeflow-demo/',
 demoRepo:'https://github.com/ibrahimoz16/cafeflow-demo',
 compiler:'https://github.com/ibrahimoz16/py-minilang-compiler',
 terrain:'https://github.com/ibrahimoz16/TerrainSample-3D',
 game:'https://github.com/ibrahimoz16/JetpackPenguin',
 linkedin:'https://www.linkedin.com/in/ibrahim-oz', 
 cv:'/Ibrahim_Oz_CV_TR.pdf',
 cvEn:'/Ibrahim_Oz_CV_EN.pdf'
};
export const jewelryProject = {
  url: 'https://ozenkuyumculukbursa.com.tr/',
  name: 'Özen Kuyumculuk Bursa',
  technologies: ['HTML5', 'CSS', 'JavaScript', 'DNS', 'HTTPS'],
  tr: {
    subtitle: 'Ürün vitrini ve tanıtım sitesi',
    description: 'Bursa’daki bir kuyumcu için koleksiyonları sergileyen ve ziyaretçileri WhatsApp’a yönlendiren mobil uyumlu bir site geliştirdim. Siteyi özel alan adıyla yayımladım, DNS ve HTTPS erişimini yapılandırdım ve www adresini ana adrese yönlendirdim.',
    action: 'Canlı siteyi aç',
  },
  en: {
    subtitle: 'Jewelry showcase website',
    description: 'Built a responsive website for a jewelry shop in Bursa, with product collections and WhatsApp contact. Published it on a custom domain, configured DNS and HTTPS, and redirected www to the main address.',
    action: 'Visit live site',
  },
};

export function selectLang(value: string | null, browserLang='en'): Lang { return value==='en'||value==='tr'?value:browserLang.toLowerCase().startsWith('tr')?'tr':'en'; }
export function selectTheme(value:string|null, prefersDark:boolean):Theme {return value==='light'||value==='dark'?value:prefersDark?'dark':'light';}
export const skills = [
 {en:'Programming',tr:'Programlama',items:['C','C++','Python','JavaScript','TypeScript']},
 {en:'Web & data',tr:'Web ve veri',items:['React','Vite','HTML/CSS','PostgreSQL','Supabase','REST APIs']},
 {en:'Embedded & automotive',tr:'Gömülü ve otomotiv',items:['STM32','Embedded C','CAN Bus','OBD-II','ISO-TP','UART','SWD','CANalyzer']},
 {en:'Tools & workflow',tr:'Araçlar ve süreç',items:['Git','GitHub Actions','Firebase','Linux','SCPI']}
];
export const copy = {
 en:{nav:['Projects','Experience','Skills','Contact'], role:'COMPUTER ENGINEER / SOFTWARE DEVELOPER', hero:'Engineering software that works in the real world.', intro:'I’m İbrahim Öz, a Computer Engineering graduate based in Bursa, Türkiye. I build practical applications and explore the intersection of software, embedded systems and automotive technology.', explore:'Explore projects', github:'GitHub profile', available:'Open to entry-level opportunities', areas:'Software development · Embedded systems · Systems engineering', selected:'SELECTED WORK', projectTitle:'From idea to implementation.', projectIntro:'A selection of projects spanning full-stack applications, automotive diagnostics and software fundamentals.', flagship:'FEATURED PROJECT / 01', cafeTitle:'CafeFlow', cafeSub:'Full-stack cafe management PWA', cafeDesc:'A mobile-first system for table management, orders, split payments, inventory and financial reporting. The production application uses Supabase Realtime and role-based access; the public demo is isolated and uses sample data.', cafeFeatures:['Optimistic UI and server-side payment validation','Role-based access and email password recovery','13 automated financial and payment checks','Android, iOS and desktop compatibility'], demo:'Open live demo', repo:'Demo source', demoNote:'Interactive demo uses local sample data, not the production database.', embedded:'AUTOMOTIVE / 02', obdTitle:'STM32 OBD-II Diagnostic System', obdDesc:'Graduation project exploring CAN-based automotive diagnostics with ISO-TP communication and diagnostic trouble code reading and clearing.', obdNote:'Academic project · no public repository linked', other:'More projects', otherProjects:[['MiniLang Compiler','Compiler fundamentals and language processing.'],['3D Terrain Sample','Exploration of 3D terrain visualization.'],['Jetpack Penguin','A game developed for desktop using Unity and C#, later adapted for WebGL and deployed to GitHub Pages for browser-based gameplay..']], source:'Source code', expLabel:'EXPERIENCE & EDUCATION', expTitle:'Learning through engineering.', internship:'R&D Intern', internDate:'Summer 2025 · Bursa, Türkiye', internItems:['Automotive infotainment and CAN Bus diagnostics with CANalyzer.','Engineering tools for PROXI configuration comparison and CRC calculations.','Python-based SCPI control for programmable power supplies.'], degree:'B.Sc. in Computer Engineering', degreeDate:'2022–2026', degreeDesc:'Graduation project: STM32-based CAN OBD-II diagnostic system.', skillLabel:'TECHNICAL TOOLKIT', skillTitle:'Skills and technologies.', contactLabel:'LET’S CONNECT', contactTitle:'Interested in building something useful together?', contactText:'Open to junior software engineering, automotive embedded systems and systems engineering opportunities.', cv:'Download CV', linkedin:'LinkedIn', footer:'Designed for a practical engineering portfolio.', skip:'Skip to content', menu:'Menu', theme:'Switch color theme', lang:'Switch to Turkish'},
 tr:{nav:['Projeler','Deneyim','Yetkinlikler','İletişim'],role:'BİLGİSAYAR MÜHENDİSİ / YAZILIM GELİŞTİRİCİ',hero:'Gerçek dünyada çalışan yazılımlar geliştiriyorum.',intro:'Ben İbrahim Öz, Bursa’da yaşayan bir bilgisayar mühendisiyim. Kullanışlı uygulamalar geliştiriyor; yazılım, gömülü sistemler ve otomotiv teknolojilerinin kesişiminde çalışıyorum.', explore:'Projeleri incele',github:'GitHub profilim',available:'Yeni mezun pozisyonlarına açığım',areas:'Yazılım geliştirme · Gömülü sistemler · Sistem mühendisliği',selected:'SEÇİLİ ÇALIŞMALAR',projectTitle:'Fikirden uygulamaya.',projectIntro:'Full-stack uygulamalar, otomotiv diagnostik sistemleri ve yazılım temelleri üzerine geliştirdiğim projeler.',flagship:'ÖNE ÇIKAN PROJE / 01',cafeTitle:'CafeFlow',cafeSub:'Full-stack kafe yönetim PWA’sı',cafeDesc:'Masa yönetimi, sipariş, parçalı ödeme, stok ve finansal raporlama için mobil öncelikli sistem. Üretim uygulaması Supabase Realtime ve rol tabanlı erişim kullanıyor; herkese açık demo ise bağımsız örnek verilerle çalışıyor.',cafeFeatures:['Optimistic UI ve sunucu tarafı ödeme doğrulaması','Rol tabanlı erişim ve e-posta ile şifre kurtarma','13 otomatik finans ve ödeme kontrolü','Android, iOS ve masaüstü uyumluluğu'],demo:'Canlı demoyu aç',repo:'Demo kaynak kodu',demoNote:'Etkileşimli demo yerel örnek veri kullanır; gerçek veritabanına bağlı değildir.',embedded:'OTOMOTİV / 02',obdTitle:'STM32 OBD-II Diagnostik Sistemi',obdDesc:'CAN tabanlı otomotiv diagnostik haberleşmesi, ISO-TP ve arıza kodu okuma/silme üzerine bitirme projesi.',obdNote:'Akademik proje · herkese açık depo bağlantısı yok',other:'Diğer projeler',otherProjects:[['MiniLang Compiler','Derleyici temelleri ve dil işleme.'],['3D Terrain Sample','Üç boyutlu arazi görselleştirme çalışması.'],['Jetpack Penguin','Unity ve C# kullanılarak masaüstü için geliştirilen, daha sonra WebGL platformuna uyarlanarak GitHub Pages üzerinden yayınlanan oyun projesi.']],source:'Kaynak kod',expLabel:'DENEYİM VE EĞİTİM',expTitle:'Mühendislik deneyimleri.',internship:'Ar-Ge Stajyeri',internDate:'2025 Yazı · Bursa, Türkiye',internItems:['CANalyzer ile otomotiv multimedya ve CAN Bus diagnostik çalışmaları.','PROXI yapılandırma karşılaştırma ve CRC hesaplama araçları.','Programlanabilir güç kaynakları için Python tabanlı SCPI kontrolü.'],degree:'Bilgisayar Mühendisliği Lisans',degreeDate:'2022–2026',degreeDesc:'Bitirme projesi: STM32 tabanlı CAN OBD-II diagnostik sistemi.',skillLabel:'TEKNİK ARAÇLAR',skillTitle:'Yetkinlikler ve teknolojiler.',contactLabel:'İLETİŞİM',contactTitle:'Birlikte faydalı çözümler geliştirelim.',contactText:'Yeni mezun yazılım mühendisliği, otomotiv gömülü sistemleri ve sistem mühendisliği pozisyonlarına açığım.',cv:'CV indir',linkedin:'LinkedIn',footer:'Mühendislik odaklı kişisel portföy.',skip:'İçeriğe geç',menu:'Menü',theme:'Renk temasını değiştir',lang:'İngilizceye geç'}
};
