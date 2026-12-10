import type { Metadata } from 'next';
import Link from 'next/link';
import {
  Video, FileText, User, Building2,
  ClipboardList, Handshake, ArrowRight, CircleCheck,
  BadgeCheck, Heart, Users, Download, MapPin,
  Sparkles, Target, Play, Send,
} from 'lucide-react';
import s from '../landing.module.css';
import ScrollReveal from '@/components/ui/ScrollReveal';

export const metadata: Metadata = {
  title: 'OportunAI para Empresas | Encontrá al candidato antes de la entrevista',
  description: 'Accedé a perfiles digitales completos con VideoCV, CV descargable, habilidades y certificados. Sin publicar una búsqueda.',
  openGraph: {
    title: 'OportunAI para Empresas',
    description: 'VideoCV, CV descargable, habilidades y certificados de cada candidato. Sin publicar una búsqueda.',
    type: 'website',
  },
};

export default function EmpresasPage() {
  return (
    <div className={s.wrapper}>
      <ScrollReveal />

      {/* NAV */}
      <nav className={s.nav}>
        <Link href="/" className={s.logo}>
          <div className={s.logoMark}>
            <img src="/logo.png" alt="Oportunai" className={s.logoImg} />
          </div>
          <div className={s.logoTexts}>
            <span className={s.logoText}>OportunAI</span>
            <span className={s.logoTagline}>Tu perfil. Tu oportunidad.</span>
          </div>
        </Link>
        <div className={s.navCenter}>
          <Link href="/" className={s.navLink}>Para candidatos</Link>
          <Link href="/register-empresa" className={`${s.navLink} ${s.navLinkActive}`}>Para empresas</Link>
          <Link href="/register" className={s.navLink}>Capacitaciones</Link>
        </div>
        <div className={s.navLinks}>
          <Link href="/login" className={s.btnGhost}>Iniciar sesión</Link>
          <Link href="/register" className={s.btnFill}>Crear perfil</Link>
        </div>
      </nav>

      {/* HERO */}
      <div className={s.empFullHeader}>
        <div className={s.empFullHeaderInner}>

          {/* Texto */}
          <div>
            <span style={{ display: 'inline-block', background: 'rgba(255,255,255,0.15)', border: '1px solid rgba(255,255,255,0.25)', color: 'rgba(255,255,255,0.90)', borderRadius: 20, padding: '5px 15px', fontSize: 11, fontWeight: 700, letterSpacing: '0.08em', textTransform: 'uppercase', marginBottom: 24 }}>
              Para empresas y reclutadores
            </span>
            <h1 style={{ fontFamily: "'Poppins', sans-serif", fontSize: 48, fontWeight: 800, color: '#fff', lineHeight: 1.07, letterSpacing: '-0.03em', margin: '0 0 18px' }}>
              Conocé al candidato<br/>
              <span style={{ color: '#7FFFD4' }}>antes de la entrevista</span>
            </h1>
            <p style={{ fontSize: 16, color: 'rgba(255,255,255,0.72)', lineHeight: 1.65, maxWidth: 440, margin: '0 0 28px' }}>
              Accedé a perfiles completos con VideoCV, CV descargable, habilidades y certificados digitales. Sin pagar por publicar una búsqueda.
            </p>
            <div style={{ display: 'flex', flexWrap: 'wrap', gap: 10, marginBottom: 32 }}>
              {(['VideoCV de cada candidato', 'CV descargable (PDF + Word)', 'Acceso gratuito', 'Sin intermediarios'] as const).map(t => (
                <span key={t} style={{ display: 'inline-flex', alignItems: 'center', gap: 5, background: 'rgba(255,255,255,0.12)', border: '1px solid rgba(255,255,255,0.20)', borderRadius: 20, padding: '5px 12px', fontSize: 12.5, fontWeight: 600, color: 'rgba(255,255,255,0.88)' }}>
                  <CircleCheck size={12} strokeWidth={2} /> {t}
                </span>
              ))}
            </div>
            <div style={{ display: 'flex', gap: 12, flexWrap: 'wrap' }}>
              <a href="#contacto" style={{ display: 'inline-flex', alignItems: 'center', gap: 8, background: '#fff', color: '#0A9485', borderRadius: 12, padding: '14px 26px', fontSize: 15, fontWeight: 700, textDecoration: 'none', boxShadow: '0 4px 20px rgba(0,0,0,0.20)' }}>
                <Building2 size={17} strokeWidth={2} /> Registrar mi empresa
              </a>
              <a href="#como-funciona" style={{ display: 'inline-flex', alignItems: 'center', gap: 6, color: 'rgba(255,255,255,0.75)', fontSize: 14, fontWeight: 500, textDecoration: 'none', padding: '14px 0' }}>
                Ver cómo funciona <ArrowRight size={14} />
              </a>
            </div>
          </div>

          {/* Profile card mock */}
          <div style={{ display: 'flex', justifyContent: 'center', alignItems: 'center' }}>
            <div style={{ width: 300, background: 'rgba(255,255,255,0.97)', borderRadius: 22, boxShadow: '0 20px 60px rgba(0,0,0,0.30)', padding: 22, position: 'relative' }}>
              {/* Video thumb */}
              <div style={{ width: '100%', height: 160, borderRadius: 14, background: 'linear-gradient(145deg, #1e293b 0%, #334155 100%)', display: 'flex', alignItems: 'center', justifyContent: 'center', marginBottom: 16, position: 'relative', overflow: 'hidden' }}>
                <img src="/candidato.png" alt="VideoCV" style={{ width: '100%', height: '100%', objectFit: 'cover', opacity: 0.85, position: 'absolute', inset: 0 }} />
                <div style={{ width: 48, height: 48, borderRadius: '50%', background: 'rgba(255,255,255,0.95)', display: 'flex', alignItems: 'center', justifyContent: 'center', boxShadow: '0 4px 16px rgba(0,0,0,0.25)', position: 'relative', zIndex: 2 }}>
                  <Play size={18} fill="#5B3FE0" color="#5B3FE0" />
                </div>
                <span style={{ position: 'absolute', bottom: 10, left: 12, zIndex: 2, background: 'rgba(91,63,224,0.90)', color: '#fff', fontSize: 10, fontWeight: 700, padding: '3px 10px', borderRadius: 20, letterSpacing: '0.06em' }}>VideoCV · 90 seg</span>
              </div>
              {/* Info */}
              <div style={{ display: 'flex', alignItems: 'flex-start', gap: 10, marginBottom: 10 }}>
                <div style={{ width: 44, height: 44, borderRadius: 12, background: 'linear-gradient(135deg, #5B3FE0, #8B6CF6)', flexShrink: 0, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                  <User size={20} strokeWidth={1.5} color="#fff" />
                </div>
                <div>
                  <div style={{ fontSize: 14, fontWeight: 700, color: '#0f172a', lineHeight: 1.2 }}>Federico Martinez</div>
                  <div style={{ fontSize: 11, color: '#64748b', marginTop: 2 }}>Operario · Técnico industrial</div>
                  <div style={{ fontSize: 10, color: '#94a3b8', marginTop: 2, display: 'flex', alignItems: 'center', gap: 3 }}><MapPin size={9} /> Buenos Aires, Argentina</div>
                </div>
              </div>
              <div style={{ display: 'flex', flexWrap: 'wrap', gap: 5, marginBottom: 12 }}>
                {['Responsable', 'Trabajo en equipo', 'Comunicación'].map(sk => (
                  <span key={sk} style={{ background: '#f1f5f9', borderRadius: 20, padding: '3px 9px', fontSize: 10.5, fontWeight: 600, color: '#334155' }}>{sk}</span>
                ))}
              </div>
              <div style={{ display: 'flex', gap: 6 }}>
                <div style={{ flex: 1, display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 5, background: '#5B3FE0', color: '#fff', borderRadius: 8, padding: '8px 10px', fontSize: 11, fontWeight: 600 }}>
                  <Video size={11} /> Ver VideoCV
                </div>
                <div style={{ flex: 1, display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 5, background: '#f1f5f9', color: '#334155', borderRadius: 8, padding: '8px 10px', fontSize: 11, fontWeight: 600 }}>
                  <Download size={11} /> Descargar CV
                </div>
              </div>
              {/* Badge verificado */}
              <div style={{ position: 'absolute', top: 14, right: 14, background: 'rgba(34,197,94,0.12)', border: '1px solid rgba(34,197,94,0.25)', borderRadius: 20, padding: '3px 10px', fontSize: 10, fontWeight: 700, color: '#16a34a', display: 'flex', alignItems: 'center', gap: 4 }}>
                <BadgeCheck size={11} /> Perfil verificado
              </div>
            </div>
          </div>

        </div>
      </div>

      {/* CÓMO FUNCIONA */}
      <div id="como-funciona" className={s.empFullBody}>
        <div className={s.empFullBodyInner}>

          {/* Steps */}
          <p className={s.eyebrow} style={{ color: '#0A9485' }}>Cómo funciona para empresas</p>
          <h2 className={s.secH} style={{ marginBottom: 32 }}>Del perfil a la entrevista, en 3 pasos.</h2>
          <div className={s.empFullStepsGrid}>
            {([
              {
                n: '1', numBg: '#0A9485', icoBg: 'rgba(10,148,133,0.10)', icoColor: '#0A9485',
                Icon: ClipboardList,
                t: 'Recibís el perfil del candidato',
                d: 'Cada persona que usa OportunAI tiene un link único con su perfil digital completo: VideoCV, CV, experiencia, habilidades y certificados, todo en un solo lugar.',
                chips: ['Link único', 'Fácil de compartir'],
              },
              {
                n: '2', numBg: '#5B3FE0', icoBg: 'rgba(91,63,224,0.10)', icoColor: '#5B3FE0',
                Icon: Video,
                t: 'Mirás el VideoCV antes de llamar',
                d: 'En 90 segundos evaluás actitud, comunicación y personalidad del candidato. Antes de invertir tiempo en una entrevista, ya sabés cómo es en persona.',
                chips: ['90 segundos', 'Actitud real'],
              },
              {
                n: '3', numBg: '#F97316', icoBg: 'rgba(249,115,22,0.10)', icoColor: '#F97316',
                Icon: Handshake,
                t: 'Contactás directamente',
                d: 'Descargás el CV, revisás los certificados y te contactás con el candidato que más te convence. Sin intermediarios, sin plataformas de por medio.',
                chips: ['CV en PDF/Word', 'Contacto directo'],
              },
            ] as const).map(step => (
              <div key={step.n} style={{ background: '#fff', border: '1.5px solid rgba(0,0,0,0.07)', borderRadius: 22, padding: '32px 26px', display: 'flex', flexDirection: 'column', gap: 14, boxShadow: '0 2px 16px rgba(0,0,0,0.05)' }}>
                <div style={{ width: 28, height: 28, borderRadius: '50%', background: step.numBg, color: '#fff', fontSize: 12, fontWeight: 700, display: 'flex', alignItems: 'center', justifyContent: 'center', fontFamily: "'Poppins', sans-serif", flexShrink: 0 }}>{step.n}</div>
                <div style={{ width: 56, height: 56, borderRadius: 15, background: step.icoBg, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                  <step.Icon size={28} strokeWidth={1.75} color={step.icoColor} />
                </div>
                <div style={{ fontSize: 16, fontWeight: 700, color: '#0f172a', lineHeight: 1.2 }}>{step.t}</div>
                <p style={{ fontSize: 13.5, color: '#64748b', lineHeight: 1.65, margin: 0 }}>{step.d}</p>
                <div style={{ display: 'flex', gap: 7, flexWrap: 'wrap', marginTop: 4 }}>
                  {step.chips.map(c => (
                    <span key={c} style={{ fontSize: 11, fontWeight: 600, color: step.icoColor, background: step.icoBg, borderRadius: 20, padding: '3px 10px' }}>{c}</span>
                  ))}
                </div>
              </div>
            ))}
          </div>

          {/* Qué ves de cada candidato */}
          <p className={s.eyebrow} style={{ marginBottom: 14 }}>Incluido en cada perfil</p>
          <h3 style={{ fontFamily: "'Poppins', sans-serif", fontSize: 22, fontWeight: 700, color: '#0f172a', margin: '0 0 20px', letterSpacing: '-0.02em' }}>Todo lo que necesitás para decidir, en un solo link.</h3>
          <div className={s.empFullFeatGrid}>
            {([
              { Icon: Video,      color: '#5B3FE0', bg: 'rgba(91,63,224,0.09)',  t: 'VideoCV de 90 seg',   d: 'El candidato en video, contando su experiencia y actitud. Lo que un papel no puede mostrar.' },
              { Icon: FileText,   color: '#0A9485', bg: 'rgba(10,148,133,0.09)', t: 'CV descargable',       d: 'CV profesional optimizado para ATS, listo para bajar en PDF o Word.' },
              { Icon: User,       color: '#F97316', bg: 'rgba(249,115,22,0.09)', t: 'Perfil completo',      d: 'Experiencia, habilidades, educación y datos de contacto en un solo link.' },
              { Icon: BadgeCheck, color: '#22C55E', bg: 'rgba(34,197,94,0.09)',  t: 'Certificados',         d: 'Certificados digitales de cursos completados, verificables en el perfil público.' },
            ] as const).map(f => (
              <div key={f.t} style={{ background: '#fff', border: '1.5px solid rgba(0,0,0,0.07)', borderRadius: 16, padding: '22px 20px', display: 'flex', flexDirection: 'column', gap: 10 }}>
                <div style={{ width: 46, height: 46, borderRadius: 13, background: f.bg, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                  <f.Icon size={23} strokeWidth={1.75} color={f.color} />
                </div>
                <div style={{ fontSize: 14, fontWeight: 700, color: '#0f172a' }}>{f.t}</div>
                <p style={{ fontSize: 12.5, color: '#64748b', lineHeight: 1.6, margin: 0 }}>{f.d}</p>
              </div>
            ))}
          </div>

        </div>
      </div>

      {/* POR QUÉ OPORTUNAI */}
      <section className={`${s.sec} sr-up`} style={{ background: '#fff', borderTop: '1px solid rgba(0,0,0,0.07)' }}>
        <div className={s.secHead}>
          <div>
            <p className={s.eyebrow}>Confianza · Trayectoria · Propósito</p>
            <h2 className={s.secH}>¿Por qué confiar en OportunAI?</h2>
            <p style={{ fontSize: 15, color: '#64748b', lineHeight: 1.6, maxWidth: 480, margin: '8px 0 0' }}>
              No somos una startup nueva. Somos un equipo argentino con 10 años trabajando en selección y tecnología.
            </p>
          </div>
        </div>

        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(260px, 1fr))', gap: 16, marginTop: 8 }}>
          {([
            { Icon: Heart,     color: '#14C7A8', bg: 'linear-gradient(135deg,#0A9485,#14C7A8)', t: 'ONG CAII — 10 años de trayectoria', d: 'La ONG CAII trabaja desde 2015 en Argentina acompañando a personas en situación de vulnerabilidad hacia el empleo formal. OportunAI es nuestra apuesta tecnológica para escalar ese impacto.' },
            { Icon: Video,     color: '#5B3FE0', bg: 'linear-gradient(135deg,#4B33CC,#7048F0)', t: 'Pioneros del VideoCV en Argentina', d: 'Desde 2015 desarrollamos tecnología de VideoCV que hoy usan más de 500 empresas en Argentina para sus procesos de selección.' },
            { Icon: Sparkles,  color: '#F97316', bg: 'linear-gradient(135deg,#EA580C,#F97316)', t: 'IA al servicio de las personas', d: 'Usamos inteligencia artificial para que los candidatos presenten la mejor versión de sí mismos. Vos recibís perfiles más completos y mejor preparados.' },
            { Icon: Users,     color: '#22C55E', bg: 'linear-gradient(135deg,#16a34a,#22C55E)', t: 'Comunidad activa de candidatos', d: 'Miles de personas activas en la plataforma, buscando trabajo en gastronomía, atención al cliente, operaciones y más rubros del mercado argentino.' },
          ] as const).map(item => (
            <div key={item.t} style={{ background: '#f8f8fc', border: '1px solid rgba(0,0,0,0.08)', borderRadius: 18, padding: '28px 24px' }}>
              <div style={{ width: 44, height: 44, borderRadius: 12, background: item.bg, display: 'flex', alignItems: 'center', justifyContent: 'center', marginBottom: 16, boxShadow: '0 4px 16px rgba(0,0,0,0.12)' }}>
                <item.Icon size={22} strokeWidth={1.75} color="#fff" />
              </div>
              <h3 style={{ fontFamily: "'Poppins', sans-serif", fontSize: 15, fontWeight: 700, color: '#0f172a', margin: '0 0 8px', lineHeight: 1.3 }}>{item.t}</h3>
              <p style={{ fontSize: 13, color: '#64748b', lineHeight: 1.65, margin: 0 }}>{item.d}</p>
            </div>
          ))}
        </div>

        {/* Stats */}
        <div style={{ display: 'flex', flexWrap: 'wrap', gap: 14, justifyContent: 'center', marginTop: 36 }}>
          {([
            { n: '+10 años', d: 'de experiencia en RRHH y tecnología' },
            { n: '+500 empresas', d: 'utilizaron nuestra tecnología de VideoCV' },
            { n: '100% Argentina', d: 'equipo local, conocemos el mercado' },
            { n: 'IA + propósito', d: 'tecnología al servicio del impacto social' },
          ] as const).map(stat => (
            <div key={stat.n} style={{ background: '#fff', border: '1.5px solid #e2e8f0', borderRadius: 14, padding: '18px 24px', textAlign: 'center', minWidth: 180 }}>
              <div style={{ fontSize: 22, fontWeight: 800, color: '#5B3FE0', letterSpacing: '-0.02em' }}>{stat.n}</div>
              <div style={{ fontSize: 13, color: '#64748b', marginTop: 4, lineHeight: 1.4 }}>{stat.d}</div>
            </div>
          ))}
        </div>

      </section>

      {/* CTA / CONTACTO */}
      <section id="contacto" className={s.ctaFinal}>
        <p className={s.ctaTag}>Empresas · Reclutadores · RRHH</p>
        <h2 className={s.ctaH}>Empezá a conocer a tus<br/>candidatos hoy.</h2>
        <p style={{ color: 'rgba(255,255,255,0.75)', fontSize: 15, margin: '0 0 36px', maxWidth: 460, textAlign: 'center', lineHeight: 1.6 }}>
          Acceso gratuito. Sin tarjeta de crédito. Contactanos y te sumamos a la plataforma.
        </p>
        <div className={s.ctaBtns}>
          <a
            href={`https://wa.me/?text=${encodeURIComponent('Hola OportunAI! Quiero registrar mi empresa para acceder a perfiles de candidatos con VideoCV.')}`}
            target="_blank"
            rel="noopener noreferrer"
            className={s.ctaBtnP}
            style={{ textDecoration: 'none' }}
          >
            💬 Contactar por WhatsApp
          </a>
          <Link href="/" className={s.ctaBtnS}>
            Ver cómo funciona para candidatos →
          </Link>
        </div>
        <p style={{ color: 'rgba(255,255,255,0.45)', fontSize: 12, marginTop: 20 }}>
          También podés escribirnos a contacto@inclusioncaii.org
        </p>
      </section>

      {/* FOOTER */}
      <footer className={s.foot}>
        <span className={s.footBrand}>OPORTUNAI</span>
        <div className={s.footLinks}>
          <Link href="#" className={s.footLink}>Privacidad</Link>
          <Link href="#" className={s.footLink}>Contacto</Link>
          <Link href="/" className={s.footLink}>Para candidatos</Link>
        </div>
        <span className={s.footCopy}>2026 · OportunAI — impulsado por ONG CAII</span>
      </footer>

    </div>
  );
}
