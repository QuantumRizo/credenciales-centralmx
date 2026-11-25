import { useEffect, useState } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import Lenis from 'lenis'

const A = (p) => `/c26/${p}`

/* Índice: id, etiqueta, intensidad del fondo azul (como en el video), sección oscura */
const sections = [
  ['intro', 'Inicio', 1],
  ['who', 'Who we are', 0.55],
  ['positioning', 'Positioning', 0],
  ['team', 'Your team', 0],
  ['partners', 'Partners', 0.2],
  ['solutions', 'Media solutions', 0],
  ['experience', 'Brand experience', 0],
  ['tech', 'Tech & automation', 0],
  ['own-tech', 'IA & plataformas', 0],
  ['cases', 'Casos de éxito', 1],
  ['centralsimi', 'CentralSimi', 0.5, true],
  ['simi-agency', 'Agencia exclusiva', 0],
  ['sika', 'Sika × Central', 0],
  ['sika-america', 'Sika × América', 0],
  ['why', '¿Por qué Central?', 0.35],
  ['contact', 'Gracias', 1],
]

const partners = [
  ['simi.svg', 'Farmacias Similares', 0],
  ['sika.webp', 'Sika', 18],
  ['senosiain.webp', 'Senosiain', 10],
  ['colchones-america.webp', 'Colchones América', 18],
  ['sansui.webp', 'Sansui', 12],
  ['dongfeng.webp', 'Dongfeng', 14],
  ['heraldo.webp', 'El Heraldo', 20],
  ['dunas.webp', 'D-Uñas', 14],
]

const teamGroups = [
  { label: 'STRATEGY & DATA ANALYTICS', tone: 'blue', people: [['jose.webp', 'Jose Miranda'], ['felix.webp', 'Félix Rizo', '50% 20%'], ['sebastian.webp', 'Sebastián Morales', '50% 30%'], ['jorge.webp', 'Jorge Rodríguez', '50% 20%']] },
  { label: 'INNOVATIVE MEDIA SOLUTIONS', tone: 'violet', people: [['patricia.webp', 'Patricia Martínez', '50% 20%'], ['juanpablo.webp', 'Juan Pablo Millán', '50% 4%', 2.6], ['maricela.webp', 'Maricela García', '50% 25%']] },
  { label: 'DIGITAL & CREATIVE MEDIA', tone: 'rose', people: [['carolina.webp', 'Carolina Anaya', '50% 15%'], ['eugenio.webp', 'Eugenio Lamadrid', '50% 35%']] },
]

const mediaSolutions = [
  ['MEDIA & BUSINESS STRATEGY', ['Tactical development', 'Business consulting', 'Analysis', '360 campaigns', 'Data-driven strategies']],
  ['MEDIA BUYING', ['ON: Programmatic', 'Search', 'Social Ads', 'SEM / SEO', 'Lead generation', 'OFF: OOH', 'TV', 'Radio', 'Print', 'Negotiations']],
  ['CAMPAIGN REPORTING', ['Measurement & KPIs', 'Post-buy analysis', 'Visualization dashboards', 'Campaign optimization']],
  ['DATA ANALYTICS', ['Brand tracking & brand lift', 'Web analytics', 'Data visualization', 'Market & advertising research', 'Marketing mix modeling']],
]

const brandExperience = [
  ['bexel.webp', 'CREATIVE STRATEGY & PRODUCTION', ['Creative & communication strategy', 'Design', 'Post production', 'Shootings', 'Audio branding']],
  ['sansui-social.webp', 'SOCIAL MEDIA', ['Creative & design', 'Content creation', 'Community management', 'Social listening']],
  ['dongfeng-pr.webp', 'PUBLIC RELATIONS', ['Event management & planning', 'Talent management', 'Media relations & profile development', 'Communication guidelines', 'High-impact activations', 'Influencer marketing']],
  ['sika-sponsorship.webp', 'SPONSORSHIPS & PARTNERSHIPS', ['Coordination & mediation', 'Strategic consulting', 'Impact analysis', 'Negotiation & closing', 'Sponsorship management', 'Special activations']],
]

const reasons = ['+10 categorías de especialización', 'Client-centric: flexibilidad y agilidad', 'Estrategias 100% a medida y enfocadas', 'Equipo híbrido: experiencia + juventud', 'Ecosistema de socios estratégicos', 'Business intelligence', 'Tecnología propia', 'Data analytics, reporting, automatización y optimización de inversión']

const sikaServices = ['Campañas ON & OFF (full service)', 'Estudios de consumidor y mercado', 'Diseño & creative', 'Patrocinios deportivos', 'Data analytics & business intelligence', 'Consultoría de negocio']

/* ───────── piezas reutilizables ───────── */
const Headline = ({ lines, solid, as: Tag = 'h2', className = '' }) => (
  <Tag className={`hl ${solid ? 'hl-solid' : ''} ${className}`}>
    {lines.map((l) => <span className="mask" key={l}><span className="ln">{l}</span></span>)}
  </Tag>
)

const Words = ({ text, className = '', em = [] }) => (
  <span className={className}>
    {text.split(' ').map((w, i) => <span className={`w ${em.includes(i) ? 'em' : ''}`} key={i}>{w} </span>)}
  </span>
)

const Kicker = ({ children, className = '' }) => <p className={`kicker ${className}`} data-fade>{children}</p>

const Count = ({ to, prefix = '', suffix = '', dec = 0 }) => (
  <span data-count data-to={to} data-prefix={prefix} data-suffix={suffix} data-dec={dec}>{prefix}{Number(to).toFixed(dec)}{suffix}</span>
)

const Stat = ({ to, prefix, suffix, dec, label, tone = 'navy' }) => (
  <div className={`stat stat-${tone}`} data-fade>
    <strong><Count to={to} prefix={prefix} suffix={suffix} dec={dec} /></strong>
    <span>{label}</span>
  </div>
)

const Bullets = ({ items }) => <ul className="bullets">{items.map((i) => <li key={i} data-fade>{i}</li>)}</ul>

const Chips = ({ items }) => <div className="chips">{items.map((i) => <span key={i} data-pop>{i}</span>)}</div>

const LogoBar = ({ logos }) => (
  <div className="logo-bar" data-fade>
    {logos.map(([src, alt, h]) => <img key={src} src={A(`logos/${src}`)} alt={alt} style={{ height: h }} />)}
  </div>
)

const Browser = ({ src, alt, className = '' }) => (
  <figure className={`browser ${className}`}>
    <div className="browser-bar"><i /><i /><i /></div>
    <img src={A(`tech/${src}`)} alt={alt} />
  </figure>
)

const InfoCard = ({ title, items }) => (
  <article className="glass info-card" data-fade>
    <h3>{title}</h3>
    <Bullets items={items} />
  </article>
)

function App() {
  const [active, setActive] = useState('intro')
  const [menuOpen, setMenuOpen] = useState(false)

  useEffect(() => {
    gsap.registerPlugin(ScrollTrigger)
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    const lenis = reduce ? null : new Lenis({ lerp: 0.085, smoothWheel: true })
    let frame
    if (lenis) {
      lenis.on('scroll', ScrollTrigger.update)
      const raf = (time) => { lenis.raf(time); frame = requestAnimationFrame(raf) }
      frame = requestAnimationFrame(raf)
    }

    // sección activa → índice + intensidad del fondo
    const root = document.documentElement
    const observer = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return
        const s = sections.find(([id]) => id === entry.target.id)
        if (!s) return
        setActive(s[0])
        root.style.setProperty('--depth', s[2])
        root.dataset.dark = s[3] ? 'true' : 'false'
      })
    }, { rootMargin: '-45% 0px -45% 0px' })
    document.querySelectorAll('[data-section]').forEach((el) => observer.observe(el))

    const ctx = gsap.context(() => {
      // barra de progreso
      gsap.to('.progress i', { scaleX: 1, ease: 'none', scrollTrigger: { trigger: document.body, start: 'top top', end: 'bottom bottom', scrub: 0.3 } })
      if (reduce) return

      const ease = 'expo.out'
      const build = (scope, startDelay = 0) => {
        const tl = gsap.timeline({ paused: true, delay: startDelay })
        let t = 0
        const nodes = scope.querySelectorAll('.ln, [data-fade], .w, [data-pop], [data-rule], [data-count], .photo-reveal')
        nodes.forEach((el) => {
          if (el.matches('.ln')) {
            tl.fromTo(el, { yPercent: 108, rotate: 2.5 }, { yPercent: 0, rotate: 0, duration: 0.9, ease }, t); t += 0.09
          } else if (el.matches('.w')) {
            tl.fromTo(el, { opacity: 0, y: 18, filter: 'blur(6px)' }, { opacity: 1, y: 0, filter: 'blur(0px)', duration: 0.55, ease }, t); t += 0.025
          } else if (el.matches('[data-pop]')) {
            tl.fromTo(el, { opacity: 0, scale: 0.6 }, { opacity: 1, scale: 1, duration: 0.7, ease: 'back.out(1.6)' }, t); t += 0.05
          } else if (el.matches('[data-rule]')) {
            tl.fromTo(el, { scaleX: 0 }, { scaleX: 1, duration: 0.9, ease: 'power3.inOut' }, t)
          } else if (el.matches('[data-count]')) {
            const o = { v: 0 }; const { to, prefix, suffix, dec } = el.dataset
            el.textContent = `${prefix}${(0).toFixed(dec)}${suffix}`
            tl.to(o, { v: Number(to), duration: 1.5, ease: 'power3.out', onUpdate: () => { el.textContent = `${prefix}${o.v.toFixed(dec)}${suffix}` } }, t)
          } else if (el.matches('.photo-reveal')) {
            tl.fromTo(el, { clipPath: 'inset(100% 0 0 0 round 28px)' }, { clipPath: 'inset(0% 0 0 0 round 28px)', duration: 1.1, ease: 'expo.inOut' }, t); t += 0.1
          } else {
            tl.fromTo(el, { opacity: 0, y: 36, filter: 'blur(8px)' }, { opacity: 1, y: 0, filter: 'blur(0px)', duration: 0.8, ease }, t); t += 0.07
          }
        })
        return tl
      }

      document.querySelectorAll('[data-section]').forEach((section) => {
        const tl = build(section, section.id === 'intro' ? 0.15 : 0)
        if (section.id === 'intro') { tl.play(); return }
        ScrollTrigger.create({ trigger: section, start: 'top 68%', once: true, onEnter: () => tl.play() })
      })

      // intro: barrido del símbolo
      gsap.fromTo('.intro-mark', { clipPath: 'inset(0 100% 0 0)', scale: 1.1, filter: 'blur(18px)' }, { clipPath: 'inset(0 0% 0 0)', scale: 1, filter: 'blur(0px)', duration: 1.6, ease: 'expo.out', delay: 0.2 })
      gsap.fromTo('.intro-mark .shine', { backgroundPosition: '100% 0', opacity: 1 }, { backgroundPosition: '0% 0', duration: 1.3, ease: 'power2.inOut', delay: 1.5, onComplete: () => gsap.set('.intro-mark .shine', { opacity: 0 }) })

      // zoom lento de fotos (Ken Burns) y símbolos de vidrio
      gsap.utils.toArray('.kb img').forEach((img) => {
        gsap.fromTo(img, { scale: 1.14 }, { scale: 1, ease: 'none', scrollTrigger: { trigger: img.closest('section'), start: 'top bottom', end: 'bottom top', scrub: true } })
      })
      gsap.utils.toArray('.glass-mark').forEach((m) => {
        gsap.fromTo(m, { rotate: -10, scale: 0.95 }, { rotate: -2, scale: 1.08, ease: 'none', scrollTrigger: { trigger: m.closest('section'), start: 'top bottom', end: 'bottom top', scrub: true } })
      })
      gsap.utils.toArray('[data-parallax]').forEach((el) => {
        gsap.fromTo(el, { y: Number(el.dataset.parallax) }, { y: -Number(el.dataset.parallax), ease: 'none', scrollTrigger: { trigger: el.closest('section'), start: 'top bottom', end: 'bottom top', scrub: true } })
      })
      gsap.to('.float', { y: -12, duration: 2.4, ease: 'sine.inOut', yoyo: true, repeat: -1 })
    })

    return () => { observer.disconnect(); ctx.revert(); lenis?.destroy(); cancelAnimationFrame(frame) }
  }, [])

  const goTo = (id) => {
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' })
    setMenuOpen(false)
  }

  return <div className="shell">
    <div className="bg" aria-hidden="true"><div className="bg-glow" /><div className="bg-wave" /><div className="bg-wave2" /><div className="bg-glass" /><div className="bg-vignette" /></div>

    <header className="site-header">
      <button className="brand-lockup" onClick={() => goTo('intro')} aria-label="Ir al inicio"><span className="mark-ink small" /><span>Credenciales 2026</span></button>
      <a href="mailto:hola@centraldenegociosmx.com">hola@centraldenegociosmx.com</a>
      <button className="mobile-menu" onClick={() => setMenuOpen(!menuOpen)} aria-expanded={menuOpen}>Índice</button>
    </header>

    <nav className={`rail ${menuOpen ? 'is-open' : ''}`} aria-label="Secciones">
      {sections.map(([id, label], i) => <button className={active === id ? 'active' : ''} onClick={() => goTo(id)} key={id}><span>{String(i + 1).padStart(2, '0')}</span><em>{label}</em></button>)}
    </nav>

    <div className="progress" aria-hidden="true"><i /></div>

    <main>
      {/* 01 · INTRO */}
      <section id="intro" data-section className="scene intro">
        <div className="intro-mark"><span className="mark-ink" /><span className="shine" /></div>
        <img className="wordmark" src={A('logos/wordmark.webp')} alt="Central" data-fade />
        <span className="rule" data-rule />
        <Kicker>Credenciales 2026</Kicker>
        <button className="scroll-cue" onClick={() => goTo('who')} aria-label="Siguiente sección" data-fade>↓</button>
      </section>

      {/* 02 · WHO WE ARE */}
      <section id="who" data-section className="scene who">
        <div className="glass-mark" aria-hidden="true" />
        <Headline lines={['WHO WE ARE']} solid className="who-title" />
        <div className="word-stack">
          {[['AGENCIA BOUTIQUE', 1], ['RAPIDEZ', 2], ['CERCANÍA', 3], ['EXPERIENCIA', 4], ['NEGOCIACIÓN', 5], ['FLEXIBILIDAD', 6], ['PARTNERSHIP', 7]].map(([w, n]) => <span className="mask" key={w}><span className={`ln s${n}`}>{w}</span></span>)}
        </div>
      </section>

      {/* 03 · POSITIONING */}
      <section id="positioning" data-section className="scene split positioning">
        <div>
          <Headline lines={['OUR', 'POSITIONING']} />
          <span className="rule short" data-rule />
        </div>
        <blockquote className="glass quote" data-fade>
          <span className="quote-mark">“</span>
          <p>
            <Words text="Somos el" />
            <Words text="ecosistema" className="em big" />
            <Words text="para marcas que necesitan" />
            <Words text="atención senior, criterio de negocio, capacidad de ejecución, gobernanza y negociación de alto valor," className="em" />
            <Words text="sin la burocracia de una red global." />
          </p>
        </blockquote>
      </section>

      {/* 04 · YOUR TEAM */}
      <section id="team" data-section className="scene team">
        <div className="team-top">
          <div>
            <Headline lines={['YOUR TEAM']} />
            <p className="lead" data-fade>Un equipo multidisciplinario de <b>más de 30 especialistas</b> que integra décadas de experiencia con talento joven, creativo y data-driven para resolver retos reales de negocio.</p>
            <div className="stats-row">
              <Stat to={35} prefix="+" suffix=" años" label="Experiencia en medios" />
              <Stat to={8} prefix="+" suffix=" años" label="Construyendo soluciones" />
              <Stat to={30} prefix="+" label="Especialistas" />
            </div>
          </div>
          <div className="ceo">
            <figure className="avatar xl" data-pop><img src={A('team/fanny-circle.webp')} alt="Fanny García" style={{ objectPosition: '50% 40%' }} /></figure>
            <div><Headline lines={['CEO']} solid as="p" className="ceo-title" /><p className="ceo-name" data-fade>Fanny García</p></div>
          </div>
        </div>
        <div className="team-groups">
          {teamGroups.map((g) => <div className="team-group" key={g.label}>
            <p className={`pill pill-${g.tone}`} data-fade>{g.label}</p>
            <div className="people">
              {g.people.map(([src, name, pos, zoom]) => <figure key={name}>
                <span className="avatar" data-pop><img src={A(`team/${src}`)} alt={name} style={{ objectPosition: pos, scale: zoom ? String(zoom) : undefined, transformOrigin: pos }} /></span>
                <figcaption data-fade>{name}</figcaption>
              </figure>)}
            </div>
          </div>)}
        </div>
      </section>

      {/* 05 · PARTNERS */}
      <section id="partners" data-section className="scene split partners">
        <Headline lines={['OUR', 'PARTNERS']} />
        <div className="partner-grid">
          {partners.map(([src, name, pad]) => <figure key={name}>
            <span className="partner-circle" data-pop><img src={A(`logos/${src}`)} alt={name} style={{ padding: `${pad}%` }} /></span>
            <figcaption data-fade>{name}</figcaption>
          </figure>)}
        </div>
      </section>

      {/* 06 · MEDIA SOLUTIONS */}
      <section id="solutions" data-section className="scene">
        <Headline lines={['BUSINESS-DRIVEN', 'MEDIA SOLUTIONS']} />
        <div className="cards-2">
          {mediaSolutions.map(([title, items], i) => <article className="glass cap-card" key={title} data-fade>
            <span className="num">{String(i + 1).padStart(2, '0')}</span>
            <div><h3>{title}</h3><p className="dots">{items.map((it) => <span key={it}>{it}</span>)}</p></div>
          </article>)}
        </div>
      </section>

      {/* 07 · BRAND EXPERIENCE */}
      <section id="experience" data-section className="scene">
        <Headline lines={['BRAND', 'EXPERIENCE']} />
        <div className="cards-2">
          {brandExperience.map(([img, title, items]) => <article className="glass cap-card" key={title} data-fade>
            <span className="cap-photo" data-pop><img src={A(`cases/${img}`)} alt="" /></span>
            <div><h3>{title}</h3><p className="dots">{items.map((it) => <span key={it}>{it}</span>)}</p></div>
          </article>)}
        </div>
      </section>

      {/* 08 · TECH & AUTOMATION */}
      <section id="tech" data-section className="scene split tech">
        <div>
          <Headline lines={['TECH & AUTOMATION', 'SOLUTIONS']} />
          <p className="subline"><Words text="Tecnología" /><Words text="a la medida" className="em" /><Words text="para que tu equipo" /><Words text="decida con datos." className="em" /></p>
          <div className="info-stack">
            <InfoCard title="DASHBOARDS & BI" items={['Dashboards web a la medida', 'Migración desde Power BI o integración con su BI actual', 'Inversión, competencia y campañas', 'Actualización sin depender de TI']} />
            <InfoCard title="MODELOS DE PLANEACIÓN" items={['Modelos calibrados con benchmarks', 'Simulación de escenarios de inversión', 'Optimización de mezcla de medios', 'Conciliación de pauta vs. monitoreo']} />
          </div>
        </div>
        <div className="mockups">
          <div data-parallax="30" data-fade><Browser src="dashboard-inversion.webp" alt="Dashboard de inversión en medios" /></div>
          <div className="mock-second" data-parallax="-40" data-fade><Browser src="dashboard-planeacion.webp" alt="Modelo de alcance y frecuencia" /></div>
          <p className="footnote" data-fade>Imágenes ilustrativas con datos ficticios.</p>
        </div>
      </section>

      {/* 09 · TECNOLOGÍA PROPIA: IA & AUTOMATIZACIÓN */}
      <section id="own-tech" data-section className="scene split tech reverse">
        <div className="mockups">
          <div data-parallax="24" data-fade><Browser src="platform-timesheets.webp" alt="Plataforma interna de timesheets" /></div>
          <figure className="phone" data-parallax="-50" data-fade><img src={A('tech/app-agenda.webp')} alt="App móvil de agenda" /></figure>
          <p className="footnote" data-fade>Imágenes ilustrativas con datos ficticios.</p>
        </div>
        <div>
          <Headline lines={['TECNOLOGÍA PROPIA', 'PARA TU MARCA']} solid />
          <p className="subline"><Words text="Desarrollamos" className="em" /><Words text="las herramientas para decidir con datos." /></p>
          <div className="info-stack">
            <InfoCard title="AUTOMATIZACIÓN & IA" items={['Reportes y envíos automáticos', 'Integración de fuentes de datos', 'Flujos sin captura manual', 'Agentes de IA para procesos']} />
            <InfoCard title="PLATAFORMAS WEB & APPS" items={['Plataformas internas (RH, operación)', 'Sitios web y landing pages', 'Apps móviles iOS / Android', 'Paneles con accesos por usuario']} />
          </div>
        </div>
      </section>

      {/* 10 · CASOS DE ÉXITO */}
      <section id="cases" data-section className="scene divider">
        <div className="glass-mark" aria-hidden="true" />
        <Headline lines={['CASOS', 'DE ÉXITO']} solid className="divider-title" />
      </section>

      {/* 11 · CENTRALSIMI · VERTICAL EXCLUSIVA */}
      <section id="centralsimi" data-section className="scene simi-hero">
        <div className="simi-photo kb"><img src={A('cases/simi-walking.webp')} alt="Dr. Simi con sudadera CentralSimi" /></div>
        <Headline lines={['VERTICAL', 'EXCLUSIVA']} solid className="simi-title" />
        <div className="simi-banner" data-fade>
          <p className="banner-kicker">CENTRAL SIMI</p>
          <p>Agencia especializada y exclusiva del ecosistema <b>Farmacias Similares</b>, enfocada en la planeación estratégica y compra de medios publicitarios offline con integración digital, innovación comercial y expansión de activos de marca.</p>
          <img src={A('logos/centralsimi.webp')} alt="CentralSimi" data-pop />
        </div>
      </section>

      {/* 12 · CENTRALSIMI · AGENCIA EXCLUSIVA */}
      <section id="simi-agency" data-section className="scene simi-agency">
        <div className="simi-main">
          <Headline lines={['CENTRALSIMI:', 'AGENCIA EXCLUSIVA PARA', 'FARMACIAS SIMILARES']} solid />
          <LogoBar logos={[['farmacias-similares-banner.webp', 'Farmacias Similares', 46], ['centralsimi.webp', 'CentralSimi', 64]]} />
          <span className="rule" data-rule />
          <div className="stats-row">
            <Stat to={15} prefix="+" label="Campañas anuales" tone="red" />
            <Stat to={100} prefix="+" label="Socios comerciales" />
            <Stat to={100} suffix="%" label="Cobertura nacional" tone="red" />
          </div>
          <span className="rule" data-rule />
          <div className="simi-cols">
            <div>
              <Kicker>Ejecución</Kicker>
              <p className="strong-line" data-fade>Gestionamos el portafolio de medios offline</p>
              <Chips items={['OOH', 'TV', 'RADIO', 'PRENSA', 'DERRAME DIGITAL', 'PROYECTOS ESPECIALES']} />
            </div>
            <div>
              <Kicker>Solución</Kicker>
              <Bullets items={['Planeación estratégica', 'Compra e implementación de medios', 'Innovación en medios tradicionales', 'Proyectos alto impacto (Mundial, eventos, patrocinios)', 'Reporting, Data Analytics, Automatización']} />
            </div>
          </div>
        </div>
        <div className="simi-visuals">
          <div className="photo-reveal kb"><img src={A('cases/simi-neon.webp')} alt="Campaña Suplementos de otro planeta" /></div>
          <div className="photo-reveal kb"><img src={A('cases/simi-street.webp')} alt="Espectacular de Farmacias Similares" /></div>
          <img className="statue float" src={A('cases/simi-statue.webp')} alt="Estatua del Dr. Simi" />
        </div>
      </section>

      {/* 13 · SIKA × CENTRAL MX */}
      <section id="sika" data-section className="scene case-split">
        <div className="case-photo photo-reveal kb"><img src={A('cases/sika-station-2.webp')} alt="Publicidad Sika en estación de transporte" /></div>
        <div>
          <LogoBar logos={[['sika.webp', 'Sika', 70], ['mark-with-mx.webp', 'Central MX', 40]]} />
          <Headline lines={['SIKA × CENTRAL MX']} solid />
          <Kicker>Resultados</Kicker>
          <div className="big-stats">
            <div className="stat stat-red" data-fade><strong className="oswald"><Count to={140} prefix="x" /></strong><span>Incremental de inversión de la marca en 8 años de relación</span></div>
            <div className="stat" data-fade><strong className="oswald"><Count to={8} prefix="+" /></strong><span>Años de relación</span></div>
          </div>
          <Kicker>Solución · Servicios</Kicker>
          <ol className="services">{sikaServices.map((s, i) => <li key={s} data-fade><span>{String(i + 1).padStart(2, '0')}</span>{s}</li>)}</ol>
        </div>
      </section>

      {/* 14 · SIKA × CLUB AMÉRICA */}
      <section id="sika-america" data-section className="scene case-split reverse">
        <div>
          <LogoBar logos={[['club-america.webp', 'Club América', 62], ['sika.webp', 'Sika', 62], ['mark-with-mx.webp', 'Central MX', 36]]} />
          <Headline lines={['PATROCINIO', 'SIKA × CLUB AMÉRICA']} solid />
          <div className="band" data-fade>
            <div><strong><Count to={12} prefix="+" suffix="M" /></strong><span>De media value en negociación</span></div>
            <div><strong><Count to={11} prefix="+" suffix="M" /></strong><span>De impactos orgánicos en patrocinio</span></div>
            <div><strong><Count to={115} prefix="+" suffix="%" /></strong><span>Incremental de impactos en patrocinio</span></div>
          </div>
          <Kicker>Solución</Kicker>
          <p className="strong-line" data-fade>Gestión integral del patrocinio</p>
          <Chips items={['BRAND AWARENESS', 'ESTRATEGIA DIGITAL', 'COMMUNITY', 'EXPERIENTIAL']} />
          <Bullets items={['Consultoría estratégica, análisis de impacto y rentabilidad', 'Coordinación y negociación de patrocinio', 'Gestión estratégica y operativa de patrocinio', 'Activaciones de producto', 'Diseño e implementación de estrategia digital']} />
        </div>
        <div className="case-photo photo-reveal kb"><img src={A('cases/sika-america.webp')} alt="Activación Sika con mascotas del Club América" /></div>
      </section>

      {/* 15 · ¿POR QUÉ CENTRAL? */}
      <section id="why" data-section className="scene split why">
        <div>
          <Headline lines={['¿POR QUÉ', 'CENTRAL?']} solid className="why-title" />
          <p className="statement"><Words text="Acompañamos" className="em big" /><Words text="a tu marca a convertir su marketing en un verdadero motor de crecimiento comercial." /></p>
        </div>
        <ol className="glass reasons" data-fade>{reasons.map((r, i) => <li key={r} data-fade><span>{String(i + 1).padStart(2, '0')}</span>{r}</li>)}</ol>
      </section>

      {/* 16 · GRACIAS */}
      <section id="contact" data-section className="scene contact">
        <h2 className="gracias">{'GRACIAS'.split('').map((l, i) => <span className="mask" key={i}><span className="ln">{l}</span></span>)}</h2>
        <img className="contact-logo" src={A('logos/central.webp')} alt="Central MX" data-fade />
        <span className="rule" data-rule />
        <Kicker>Credenciales 2026</Kicker>
        <a href="mailto:hola@centraldenegociosmx.com" data-fade>hola@centraldenegociosmx.com</a>
        <p className="address" data-fade>Lope de Vega 132, Piso 2 · Polanco V Sección, CDMX</p>
        <p className="confidential">La información contenida en esta presentación es confidencial y propiedad de Central MX.</p>
      </section>
    </main>
  </div>
}

export default App
