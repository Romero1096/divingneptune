import { useRef } from 'react';
import { Link } from 'react-router';
import { Helmet } from '@dr.pogodin/react-helmet';
import { motion } from 'motion/react';
import { ArrowRight, ChevronRight } from 'lucide-react';
import { home } from 'virtual:content';

const fadeUp = {
  hidden: { opacity: 0, y: 32 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.55, ease: 'easeOut' as const } }
};

const stagger = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.12 } }
};

export default function HomePage() {
  const servicesRef = useRef<HTMLElement>(null);

  const serviceImages = [
  '/images/dock-building.jpg',
  '/images/wharf-repair.jpg',
  '/images/underwater-inspection.jpg',
  '/images/salvage.jpg'];


  const jsonLd = {
    '@context': 'https://schema.org',
    '@type': 'LocalBusiness',
    name: 'Neptune Marine Construction',
    description: 'Marine construction specialists serving Greater Dallas-Fort Worth from Granbury, TX.',
    address: {
      '@type': 'PostalAddress',
      addressLocality: 'Granbury',
      addressRegion: 'TX',
      postalCode: '76048',
      addressCountry: 'US'
    },
    telephone: '+18175550000',
    areaServed: 'Greater Dallas-Fort Worth, TX',
    url: 'https://divingneptune.com'
  };

  return (
    <>
      <Helmet>
        <title>Neptune Marine Construction — Dock Building & Marine Services | Granbury TX</title>
        <meta name="description" content="Neptune Marine Construction — dock building, wharf repair, underwater inspection, and salvage work serving the Greater Dallas-Fort Worth area from Granbury, TX." />
        <link rel="canonical" href="https://divingneptune.com/" />
        <meta property="og:title" content="Neptune Marine Construction — Built Tough, Built Right" />
        <meta property="og:description" content="Marine construction specialists serving Greater DFW from Granbury, TX." />
        <meta property="og:type" content="website" />
        <meta property="og:url" content="https://divingneptune.com/" />
        <meta name="twitter:card" content="summary_large_image" />
        <script type="application/ld+json">{JSON.stringify(jsonLd).replace(/</g, '\\u003c')}</script>
      </Helmet>

      <main>
        {/* HERO */}
        <section className="relative flex flex-col md:flex-row md:items-end md:min-h-screen pt-20" style={{ background: 'hsl(var(--background))' }}>
          <div className="relative md:absolute md:inset-0 overflow-hidden">
            <img
              src="/images/hero.jpg"
              alt="Marine construction underwater work"
              className="block w-full h-auto md:h-full object-contain"
              loading="eager"
              fetchPriority="high"
              width={1920}
              height={1080} />
            
            <div className="hidden md:block absolute inset-0 pointer-events-none" style={{ background: 'linear-gradient(to top, rgba(26,30,36,0.97) 0%, rgba(26,30,36,0.6) 50%, rgba(26,30,36,0.4) 100%)' }} />
          </div>
          <div className="relative z-10 max-w-7xl mx-auto px-6 lg:px-8 pt-6 md:pt-0 pb-14 md:pb-28 w-full">
            <motion.div initial="hidden" animate="visible" variants={stagger} className="max-w-4xl">
              <motion.p variants={fadeUp} className="text-lg font-bold tracking-widest uppercase mb-6" style={{ color: "#ffffff" }}>
                Granbury, TX — Serving Greater Dallas–Fort Worth
              </motion.p>
              <motion.h1 variants={fadeUp} className="font-heading text-5xl md:text-6xl lg:text-7xl font-extrabold leading-none mb-4" style={{ color: 'hsl(var(--foreground))' }}>
            {home.hero.headline.split(/(\s{2,})/).map((part, i) => i % 2 === 0 ? part : (
                  <span key={i}><br className="md:hidden" /><span className="hidden md:inline">{part}</span></span>))}
              </motion.h1>
              <motion.h2 variants={fadeUp} className="font-heading text-5xl md:text-6xl lg:text-7xl font-extrabold leading-none mb-8" style={{ color: 'hsl(var(--primary))' }}>
                {home.hero.headlineAccent}
              </motion.h2>
              <motion.p variants={fadeUp} className="text-base md:text-lg max-w-2xl mb-10 leading-relaxed" style={{ color: 'hsl(var(--muted-foreground))' }}>
                {home.hero.subheadline}
              </motion.p>
              <motion.div variants={fadeUp} className="flex flex-wrap gap-4">
                <Link
                  to="/contact"
                  className="inline-flex items-center gap-2 px-7 py-4 text-sm font-bold tracking-wide rounded transition-all duration-200"
                  style={{ background: 'hsl(var(--primary))', color: 'hsl(var(--primary-foreground))' }}
                  onMouseEnter={(e: React.MouseEvent<HTMLAnchorElement>) => {(e.currentTarget as HTMLAnchorElement).style.background = 'hsl(var(--primary) / 0.85)';(e.currentTarget as HTMLAnchorElement).style.transform = 'translateY(-2px)';}}
                  onMouseLeave={(e: React.MouseEvent<HTMLAnchorElement>) => {(e.currentTarget as HTMLAnchorElement).style.background = 'hsl(var(--primary))';(e.currentTarget as HTMLAnchorElement).style.transform = 'translateY(0)';}}>
                  
                  {home.hero.ctaPrimary}
                  <ArrowRight size={16} />
                </Link>
                <a
                  href="#services"
                  className="inline-flex items-center gap-2 px-7 py-4 text-sm font-bold tracking-wide rounded border transition-all duration-200"
                  style={{ borderColor: 'hsl(var(--border))', color: 'hsl(var(--foreground))', background: 'transparent' }}
                  onMouseEnter={(e: React.MouseEvent<HTMLAnchorElement>) => {(e.currentTarget as HTMLAnchorElement).style.borderColor = 'hsl(var(--foreground))';}}
                  onMouseLeave={(e: React.MouseEvent<HTMLAnchorElement>) => {(e.currentTarget as HTMLAnchorElement).style.borderColor = 'hsl(var(--border))';}}>
                  
                  {home.hero.ctaSecondary}
                </a>
              </motion.div>
            </motion.div>
          </div>
        </section>

        {/* STATS */}
        <section style={{ background: 'hsl(var(--muted))', borderTop: '1px solid hsl(var(--border))', borderBottom: '1px solid hsl(var(--border))' }}>
          <div className="max-w-7xl mx-auto px-6 lg:px-8 py-10">
            <motion.div initial="hidden" whileInView="visible" viewport={{ once: true }} variants={stagger} className="grid grid-cols-1 sm:grid-cols-3 gap-8">
              {home.stats.map((stat) =>
              <motion.div key={stat.id} variants={fadeUp} className="flex flex-col">
                  <span className="font-heading text-5xl font-extrabold leading-none mb-1" style={{ color: 'hsl(var(--primary))' }}>{stat.value}</span>
                  <span className="text-sm font-semibold tracking-wide uppercase" style={{ color: 'hsl(var(--muted-foreground))' }}>{stat.label}</span>
                </motion.div>
              )}
            </motion.div>
          </div>
        </section>

        {/* SERVICES */}
        <section id="services" ref={servicesRef} className="py-24" style={{ background: 'hsl(var(--background))' }}>
          <div className="max-w-7xl mx-auto px-6 lg:px-8">
            <motion.div initial="hidden" whileInView="visible" viewport={{ once: true }} variants={stagger} className="mb-14">
              <motion.p variants={fadeUp} className="text-xs font-bold tracking-widest uppercase mb-3" style={{ color: 'hsl(var(--primary))' }}>What We Do</motion.p>
              <motion.h2 variants={fadeUp} className="font-heading text-4xl md:text-5xl font-extrabold leading-tight" style={{ color: 'hsl(var(--foreground))' }}>Core Services</motion.h2>
            </motion.div>
            <motion.div initial="hidden" whileInView="visible" viewport={{ once: true }} variants={stagger} className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {home.services.map((service, i) =>
              <motion.div key={service.id} variants={fadeUp} className="group relative flex flex-col overflow-hidden rounded-md ring-1 ring-white/10 shadow-2xl shadow-black/40 md:block md:aspect-[4/3]" style={{ background: 'hsl(var(--muted))' }}>
                  <div className="relative aspect-[4/3] overflow-hidden md:absolute md:inset-0 md:aspect-auto">
                    <img src={serviceImages[i]} alt={service.name} className="absolute inset-0 w-full h-full object-cover transition-transform duration-700 group-hover:scale-105" loading="lazy" width={800} height={600} />
                    <div className="hidden md:block absolute inset-0 pointer-events-none" style={{ background: 'linear-gradient(to top, rgba(26,30,36,0.96) 0%, rgba(26,30,36,0.65) 30%, rgba(26,30,36,0) 65%)' }} />
                  </div>
                  <div className="p-6 md:absolute md:inset-0 md:flex md:flex-col md:justify-end md:p-8 md:pointer-events-none">
                    <h3 className="font-heading text-3xl font-extrabold leading-tight mb-2" style={{ color: 'hsl(var(--foreground))' }}>{service.name}</h3>
                    <p className="text-sm leading-relaxed md:mb-4" style={{ color: "#f5f5f5" }}>{service.description}</p>
                    <Link to={'/services#' + service.slug} className="hidden md:inline-flex self-start items-center gap-1 text-xs font-bold tracking-widest uppercase md:pointer-events-auto opacity-0 group-hover:opacity-100 transition-all duration-300 translate-y-2 group-hover:translate-y-0" style={{ color: 'hsl(var(--primary))' }}>
                      Learn More <ChevronRight size={14} />
                    </Link>
                  </div>
                </motion.div>
              )}
            </motion.div>
          </div>
        </section>

        {/* SERVICE AREAS */}
        <section id="service-areas" className="py-24" style={{ background: 'hsl(var(--muted))', borderTop: '1px solid hsl(var(--border))' }}>
          <div className="max-w-7xl mx-auto px-6 lg:px-8">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
              <motion.div initial="hidden" whileInView="visible" viewport={{ once: true }} variants={stagger}>
                <motion.p variants={fadeUp} className="text-xs font-bold tracking-widest uppercase mb-3" style={{ color: 'hsl(var(--primary))' }}>Where We Work</motion.p>
                <motion.h2 variants={fadeUp} className="font-heading text-4xl md:text-5xl font-extrabold leading-tight mb-6" style={{ color: 'hsl(var(--foreground))' }}>{home.serviceAreas.heading}</motion.h2>
                <motion.p variants={fadeUp} className="text-base leading-relaxed mb-10" style={{ color: 'hsl(var(--muted-foreground))' }}>{home.serviceAreas.subheading}</motion.p>
                <motion.div variants={fadeUp}>
                  <Link to="/contact" className="inline-flex items-center gap-2 px-6 py-3.5 text-sm font-bold tracking-wide rounded transition-all duration-200" style={{ background: 'hsl(var(--primary))', color: 'hsl(var(--primary-foreground))' }} onMouseEnter={(e: React.MouseEvent<HTMLAnchorElement>) => {(e.currentTarget as HTMLAnchorElement).style.background = 'hsl(var(--primary) / 0.85)';}} onMouseLeave={(e: React.MouseEvent<HTMLAnchorElement>) => {(e.currentTarget as HTMLAnchorElement).style.background = 'hsl(var(--primary))';}}>
                    Check Your Area <ArrowRight size={15} />
                  </Link>
                </motion.div>
              </motion.div>
              <motion.div initial="hidden" whileInView="visible" viewport={{ once: true }} variants={stagger} className="flex flex-col gap-0">
                {home.serviceAreas.lakes.map((lake, i) =>
                <motion.div key={lake.id} variants={fadeUp} className="flex items-center justify-between py-5" style={{ borderBottom: i < home.serviceAreas.lakes.length - 1 ? '1px solid hsl(var(--border))' : 'none' }}>
                    <span className="font-heading text-2xl font-bold" style={{ color: 'hsl(var(--foreground))' }}>{lake.name}</span>
                    <ChevronRight size={18} style={{ color: 'hsl(var(--primary))' }} />
                  </motion.div>
                )}
              </motion.div>
            </div>
          </div>
        </section>

        {/* CTA */}
        <section className="relative pb-16 md:py-40 overflow-hidden" style={{ background: 'hsl(var(--background))' }}>
          <div className="relative md:absolute md:inset-0">
            <img src="/images/cta.jpg" alt="" aria-hidden="true" className="block w-full aspect-[4/3] object-cover object-[45%_center] md:aspect-auto md:h-full md:object-center" loading="lazy" width={1600} height={700} />
            <div className="hidden md:block absolute inset-0 pointer-events-none" style={{ background: 'linear-gradient(to right, rgba(26,30,36,0.93) 0%, rgba(26,30,36,0.75) 40%, rgba(26,30,36,0.35) 70%, rgba(26,30,36,0.35) 100%)' }} />
            <div className="md:hidden absolute inset-x-0 bottom-0 h-16 pointer-events-none" style={{ background: 'linear-gradient(to top, hsl(var(--background)), transparent)' }} />
          </div>
          <div className="relative z-10 max-w-7xl mx-auto px-6 lg:px-8 pt-6 md:pt-0">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
              <motion.div initial="hidden" whileInView="visible" viewport={{ once: true }} variants={stagger}>
                <motion.h2 variants={fadeUp} className="font-heading text-4xl md:text-5xl font-extrabold leading-tight mb-5" style={{ color: 'hsl(var(--foreground))' }}>{home.cta.heading}</motion.h2>
                <motion.p variants={fadeUp} className="text-base leading-relaxed" style={{ color: 'hsl(var(--muted-foreground))' }}>{home.cta.subheading}</motion.p>
              </motion.div>
              <motion.div initial="hidden" whileInView="visible" viewport={{ once: true }} variants={fadeUp} className="flex lg:justify-end">
                <Link to="/contact" className="inline-flex items-center gap-3 px-8 py-5 text-base font-bold tracking-wide rounded transition-all duration-200" style={{ background: 'hsl(var(--primary))', color: 'hsl(var(--primary-foreground))' }} onMouseEnter={(e: React.MouseEvent<HTMLAnchorElement>) => {(e.currentTarget as HTMLAnchorElement).style.background = 'hsl(var(--primary) / 0.85)';(e.currentTarget as HTMLAnchorElement).style.transform = 'translateY(-2px)';}} onMouseLeave={(e: React.MouseEvent<HTMLAnchorElement>) => {(e.currentTarget as HTMLAnchorElement).style.background = 'hsl(var(--primary))';(e.currentTarget as HTMLAnchorElement).style.transform = 'translateY(0)';}}>
                  {home.cta.buttonLabel}
                  <ArrowRight size={18} />
                </Link>
              </motion.div>
            </div>
          </div>
        </section>
      </main>
    </>);

}