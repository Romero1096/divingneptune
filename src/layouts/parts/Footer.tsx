import { Link } from 'react-router';


export default function Footer() {
  const services = [
  { label: 'Dock Building', href: '/services#dock-building' },
  { label: 'Wharf Repair', href: '/services#wharf-repair' },
  { label: 'Underwater Inspection', href: '/services#underwater-inspection' },
  { label: 'Salvage Work', href: '/services#salvage' }];


  const serviceAreas = [
  'Lake Granbury',
  'Lake Weatherford',
  'Lake Bridgeport',
  'Eagle Mountain Lake',
  'Lake Worth',
  'Joe Pool Lake',
  'Lewisville Lake'];


  return (
    <footer style={{ background: 'hsl(var(--background))', borderTop: '1px solid hsl(var(--border))' }}>
      <div className="max-w-7xl mx-auto px-6 lg:px-8 py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12">
          {/* Brand */}
          <div className="lg:col-span-1">
            <Link to="/" className="inline-block mb-5">
              <img
                src="/images/logo.jpg"
                alt="Neptune Marine Construction"
                className="block h-auto max-h-14 w-auto max-w-[240px] object-contain" />
              
            </Link>
            <p className="text-sm leading-relaxed mb-6" style={{ color: "#f5f5f5" }}>
              Marine construction specialists serving the Greater Dallas–Fort Worth area from our base in Granbury, TX.
            </p>
            <div className="flex flex-col gap-3"><a href="tel:+18175550000" className="flex items-center gap-2 text-sm font-semibold transition-colors duration-200" style={{ color: 'hsl(var(--primary))' }}><svg xmlns="http://www.w3.org/2000/svg" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" className="lucide lucide-phone"><path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z" /></svg>832-381-8150</a><a href="mailto:info@neptunemarine.com" className="flex items-center gap-2 text-sm transition-colors duration-200" style={{ color: 'rgb(245, 245, 245)' }}><svg xmlns="http://www.w3.org/2000/svg" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" className="lucide lucide-mail"><rect width="20" height="16" x="2" y="4" rx="2" /><path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7" /></svg>info@neptunemarine.com</a><span className="flex items-start gap-2 text-sm" style={{ color: 'rgb(245, 245, 245)' }}><svg xmlns="http://www.w3.org/2000/svg" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" className="lucide lucide-map-pin mt-0.5 shrink-0"><path d="M20 10c0 4.993-5.539 10.193-7.399 11.799a1 1 0 0 1-1.202 0C9.539 20.193 4 14.993 4 10a8 8 0 0 1 16 0" /><circle cx="12" cy="10" r="3" /></svg>Granbury, TX 76048</span>




















            </div>
          </div>

          {/* Services */}
          <div>
            <h3
              className="text-xs font-bold tracking-widest uppercase mb-5"
              style={{ color: 'hsl(var(--primary))' }}>
              
              Services
            </h3>
            <ul className="flex flex-col gap-3">
              {services.map((s) =>
              <li key={s.href}>
                  <Link
                  to={s.href}
                  className="text-sm transition-colors duration-200"
                  style={{ color: 'hsl(var(--muted-foreground))' }}
                  onMouseEnter={(e: React.MouseEvent<HTMLAnchorElement>) => e.currentTarget.style.color = 'hsl(var(--foreground))'}
                  onMouseLeave={(e: React.MouseEvent<HTMLAnchorElement>) => e.currentTarget.style.color = 'hsl(var(--muted-foreground))'}>
                  
                    {s.label}
                  </Link>
                </li>
              )}
            </ul>
          </div>

          {/* Service Areas */}
          <div>
            <h3
              className="text-xs font-bold tracking-widest uppercase mb-5"
              style={{ color: 'hsl(var(--primary))' }}>
              
              Service Areas
            </h3>
            <ul className="flex flex-col gap-3">
              {serviceAreas.map((area) =>
              <li key={area} className="text-sm" style={{ color: 'hsl(var(--muted-foreground))' }}>
                  {area}
                </li>
              )}
            </ul>
          </div>

          {/* Quick Links */}
          <div>
            <h3
              className="text-xs font-bold tracking-widest uppercase mb-5"
              style={{ color: 'hsl(var(--primary))' }}>
              
              Company
            </h3>
            <ul className="flex flex-col gap-3">
              {[
              { label: 'About Us', href: '/about' },
              { label: 'Project Gallery', href: '/gallery' },
              { label: 'Contact', href: '/contact' },
              { label: 'Get a Quote', href: '/contact' }].
              map((link) =>
              <li key={link.href}>
                  <Link
                  to={link.href}
                  className="text-sm transition-colors duration-200"
                  style={{ color: 'hsl(var(--muted-foreground))' }}
                  onMouseEnter={(e: React.MouseEvent<HTMLAnchorElement>) => e.currentTarget.style.color = 'hsl(var(--foreground))'}
                  onMouseLeave={(e: React.MouseEvent<HTMLAnchorElement>) => e.currentTarget.style.color = 'hsl(var(--muted-foreground))'}>
                  
                    {link.label}
                  </Link>
                </li>
              )}
            </ul>
          </div>
        </div>

        {/* Bottom bar */}
        <div
          className="mt-14 pt-6 flex flex-col md:flex-row items-center justify-between gap-4 text-xs"
          style={{ borderTop: '1px solid hsl(var(--border))', color: 'hsl(var(--muted-foreground))' }}>
          
          <span>© {new Date().getFullYear()} Neptune Marine Construction. All rights reserved.</span>
          <span>Granbury, TX — Serving Greater Dallas–Fort Worth</span>
        </div>
      </div>
    </footer>);

}