import React from 'react';
import { createRoot } from 'react-dom/client';
import { copy, jewelryProject, links, skills, selectLang, selectTheme, type Lang, type Theme } from './data';
import jewelryCover from './ozen-kuyumculuk.webp';
import './style.css';
const read=(k:string)=>{try{return localStorage.getItem(k)}catch{return null}};
const write=(k:string,v:string)=>{try{localStorage.setItem(k,v)}catch{/* storage optional */}};
const sections=['projects','experience','skills','contact'];
function External({href,children,primary=false}:{href:string;children:React.ReactNode;primary?:boolean}) {return <a className={primary?'button primary':'button secondary'} href={href} target="_blank" rel="noopener noreferrer">{children}<span aria-hidden="true">↗</span></a>}
function Tags({items}:{items:string[]}){return <div className="tags">{items.map(item=><span key={item}>{item}</span>)}</div>}
class App extends React.Component<Record<string,never>,{lang:Lang;theme:Theme;menu:boolean}> {
 state={lang:selectLang(read('portfolio-lang'),navigator.language),theme:selectTheme(read('portfolio-theme'),matchMedia('(prefers-color-scheme: dark)').matches),menu:false};
 sync=()=>{document.documentElement.lang=this.state.lang;document.documentElement.dataset.theme=this.state.theme;document.title=this.state.lang==='tr'?'İbrahim Öz | Bilgisayar Mühendisi':'İbrahim Öz | Computer Engineer';};
 componentDidMount(){this.sync()}
 componentDidUpdate(){this.sync()}
 toggleLang=()=>{const lang=this.state.lang==='en'?'tr':'en';write('portfolio-lang',lang);this.setState({lang})};
 toggleTheme=()=>{const theme=this.state.theme==='dark'?'light':'dark';write('portfolio-theme',theme);this.setState({theme})};
 render(){const {lang,theme,menu}=this.state;const t=copy[lang];return <>
 <a className="skip" href="#main">{t.skip}</a>
 <header className="header"><div className="nav-wrap"><a href="#top" className="brand" aria-label="İbrahim Öz"><span className="monogram">İÖ<span>.</span></span><span>İbrahim Öz</span></a><nav aria-label={t.menu} className={menu?'nav open':'nav'}>{sections.map((id,i)=><a key={id} href={'#'+id} onClick={()=>this.setState({menu:false})}>{t.nav[i]}</a>)}</nav><div className="controls"><button type="button" className="control" onClick={this.toggleLang} aria-label={t.lang}>{lang==='en'?'TR':'EN'}</button><button type="button" className="control theme" onClick={this.toggleTheme} aria-label={t.theme}>{theme==='dark'?'☀':'☾'}</button><button type="button" className="control menu-toggle" aria-label={t.menu} aria-expanded={menu} onClick={()=>this.setState({menu:!menu})}>☰</button></div></div></header>
 <main id="main"><section className="hero" id="top"><div className="hero-copy"><p className="eyebrow">{t.role}</p><h1>{t.hero}</h1><p className="intro">{t.intro}</p><div className="actions"><a className="button primary" href="#projects">{t.explore} <span aria-hidden="true">↓</span></a><External href={links.github}>{t.github}</External></div><div className="availability"><span className="status-dot"/>{t.available}</div></div><aside className="hero-panel" aria-label="Portfolio"><div className="panel-top"><span>İÖ / PORTFOLIO</span><span>01 — 2026</span></div><div className="visual-mark" aria-hidden="true">
  <svg viewBox="0 0 320 200" fill="none">
    <g
      stroke="currentColor"
      strokeWidth="1.4"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      {/* Laptop */}
      <rect x="29" y="48" width="132" height="91" rx="7" />
      <rect x="37" y="56" width="116" height="73" rx="3" />

      <path d="M29 139L12 153Q10 159 20 159H170Q180 159 178 153L161 139" />
      <path d="M73 148H116" />

      {/* Code symbol */}
      <path d="M80 78L64 93L80 108" />
      <path d="M110 78L126 93L110 108" />
      <path d="M101 73L89 113" />

      {/* Microprocessor */}
      <rect x="214" y="65" width="65" height="65" rx="6" />
      <rect x="226" y="77" width="41" height="41" rx="3" />

      {[226, 239, 252, 265].map(x => (
        <path
          key={`vertical-${x}`}
          d={`M${x} 65V53M${x} 130V142`}
        />
      ))}

      {[77, 90, 103, 116].map(y => (
        <path
          key={`horizontal-${y}`}
          d={`M214 ${y}H202M279 ${y}H291`}
        />
      ))}

      {/* Connections */}
      <path d="M161 80H182V90H202" />
      <path d="M161 115H184V116H202" />
      <path d="M246 53V30H291" />
      <path d="M246 142V165H291" />

      <circle cx="291" cy="30" r="3" />
      <circle cx="291" cy="165" r="3" />
      <circle cx="246" cy="98" r="8" />
      <path d="M246 90V106M238 98H254" opacity=".6" />
    </g>
  </svg>
</div><div className="panel-bottom"><strong>Software × Hardware</strong><span>{t.areas}</span></div></aside></section>
 <section id="projects" className="section"><p className="eyebrow">{t.selected}</p><h2>{t.projectTitle}</h2><p className="section-intro">{t.projectIntro}</p><article className="featured"><div className="feature-copy"><p className="eyebrow">{t.flagship}</p><h3>{t.cafeTitle}</h3><p className="subtitle">{t.cafeSub}</p><p>{t.cafeDesc}</p><ul className="feature-list">{t.cafeFeatures.map(x=><li key={x}>{x}</li>)}</ul><Tags items={['React','TypeScript','Supabase','PostgreSQL','Firebase','PWA']}/><div className="actions"><External href={links.demo} primary>{t.demo}</External><External href={links.demoRepo}>{t.repo}</External></div><small>{t.demoNote}</small></div><div className="feature-image"><div className="browser-bar"><span>● ● ●</span><span>CAFEFLOW / DEMO</span></div><img src="/images/desktop-tables.png" alt={lang==='tr'?'CafeFlow örnek masa yönetimi ekranı':'CafeFlow demo table management dashboard'} width="1440" height="1000" loading="lazy"/><div className="image-caption">CAFEFLOW · PORTFOLIO DEMO</div></div></article>
 <article className="featured jewelry-project">
   <div className="feature-copy">
     <h3>{jewelryProject.name}</h3>
     <p className="subtitle">{jewelryProject[lang].subtitle}</p>
     <p>{jewelryProject[lang].description}</p>
     <Tags items={jewelryProject.technologies}/>
     <div className="actions">
       <External href={jewelryProject.url}>{jewelryProject[lang].action}</External>
     </div>
   </div>
   <div className="feature-image">
     <img
       src={jewelryCover}
       alt={lang === 'tr' ? 'Taş üzerinde altın bilezik, yüzükler ve kolye' : 'Gold bangle, rings and necklace displayed on stone'}
       width={1440}
       height={960}
       loading="lazy"
     />
   </div>
 </article>
 <article className="embedded"><div className="embedded-icon" aria-hidden="true">CAN<span>STM32 / ISO-TP</span></div><div><p className="eyebrow">{t.embedded}</p><h3>{t.obdTitle}</h3><p>{t.obdDesc}</p><Tags items={['STM32','Embedded C','CAN Bus','OBD-II','ISO 15765-4']}/><small>{t.obdNote}</small></div></article>
<h3 className="other-heading">{t.other}</h3>

<div className="other-grid">
  {t.otherProjects.map(([name, desc], i) => (
    <article className="other-card" key={name}>
      <span className="ordinal">0{i + 3}</span>

      <h3>{name}</h3>
      <p>{desc}</p>

      <a
        href={[links.compiler, links.terrain, links.game][i]}
        target="_blank"
        rel="noopener noreferrer"
      >
        {t.source} ↗
      </a>

      {i === 2 && (
        <a
          href="https://ibrahimoz16.github.io/JetpackPenguin/"
          target="_blank"
          rel="noopener noreferrer"
          style={{ display: 'block', marginTop: '10px' }}
        >
          {lang === 'tr' ? 'Oyunu oyna' : 'Play game'} ↗
        </a>
      )}
    </article>
  ))}
</div>
</section>
 <section id="experience" className="section"><p className="eyebrow">{t.expLabel}</p><h2>{t.expTitle}</h2><div className="experience-grid"><article className="detail-card"><span className="ordinal">01 / EXPERIENCE</span><h3>Daiichi</h3><p className="subtitle">{t.internship}</p><p className="meta">{t.internDate}</p><ul className="feature-list">{t.internItems.map(x=><li key={x}>{x}</li>)}</ul></article><article className="detail-card"><span className="ordinal">02 / EDUCATION</span><h3>Bandırma Onyedi Eylül University</h3><p className="subtitle">{t.degree}</p><p className="meta">{t.degreeDate}</p><p>{t.degreeDesc}</p></article></div></section>
 <section id="skills" className="section"><p className="eyebrow">{t.skillLabel}</p><h2>{t.skillTitle}</h2><div className="skill-grid">{skills.map(group=><article className="detail-card" key={group.en}><h3>{group[lang]}</h3><Tags items={group.items}/></article>)}</div></section>
 <section id="contact" className="contact"><p className="eyebrow">{t.contactLabel}</p><h2>{t.contactTitle}</h2><p>{t.contactText}</p><div className="actions"><External href={links.github} primary>{t.github}</External>{links.linkedin&&<External href={links.linkedin}>{t.linkedin}</External>}{links.cv && (
  <a
    className="button secondary"
    href={lang === 'tr' ? links.cv : links.cvEn}
    download
  >
    {t.cv} ↓
  </a>
)}</div></section></main><footer><span>© {new Date().getFullYear()} İbrahim Öz</span><span>{t.footer}</span><a href="#top">↑</a></footer>
 </>}
}
createRoot(document.getElementById('root')!).render(<App/>);
