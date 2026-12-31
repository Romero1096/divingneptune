import { useState, useEffect } from 'react';
import { Link } from 'react-router';
import { Menu, X, Phone } from 'lucide-react';

export default function Header() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 40);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { label: 'Services', href: '/services' },
    { label: 'Projects', href: '/gallery' },
    { label: 'Service Areas', href: '/#service-areas' },
    { label: 'About', href: '/about' },
  ];

  return (
    <header
      className="fixed top-0 left-0 right-0 z-50 transition-all duration-300"
      style={{
        background: scrolled ? 'hsl(var(--background))' : 'rgba(26,30,36,0.85)',
        borderBottom: scrolled ? '1px solid hsl(var(--border))' : '1px solid transparent',
        backdropFilter: 'blur(8px)',
      }}
    >
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        <div className="flex items-center justify-between h-20 md:h-24">
          {/* Logo removed by request; empty spacer keeps the menu where it was */}
          <div aria-hidden="true" />

          {/* Desktop Nav */}
          <nav aria-label="Main navigation" className="hidden md:flex items-center gap-8">
            {navLinks.map((link) => (
              <Link
                key={link.href}
                to={link.href}
                className="text-sm font-semibold tracking-wide transition-colors duration-200"
                style={{ color: 'hsl(var(--muted-foreground))' }}
onMouseEnter={(e: React.MouseEvent<HTMLAnchorElement>) => (e.currentTarget.style.color = 'hsl(var(--foreground))')}
                    onMouseLeave={(e: React.MouseEvent<HTMLAnchorElement>) => (e.currentTarget.style.color = 'hsl(var(--muted-foreground))')}
              >
                {link.label}
              </Link>
            ))}
          </nav>

          {/* Phone + Mobile Toggle */}
          <div className="flex items-center gap-4">
            <a
              href="tel:+18323818150"
              className="hidden lg:flex items-center gap-2 text-sm font-semibold transition-colors duration-200"
              style={{ color: 'hsl(var(--muted-foreground))' }}
              onMouseEnter={(e) => (e.currentTarget.style.color = 'hsl(var(--primary))')}
              onMouseLeave={(e) => (e.currentTarget.style.color = 'hsl(var(--muted-foreground))')}
            >
              <Phone size={14} />
              832-381-8150
            </a>
            <button
              className="md:hidden p-2 rounded"
              style={{ color: 'hsl(var(--foreground))' }}
              onClick={() => setMenuOpen(!menuOpen)}
              aria-label="Toggle menu"
            >
              {menuOpen ? <X size={22} /> : <Menu size={22} />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Menu */}
      {menuOpen && (
        <div
          className="md:hidden border-t px-6 py-6 flex flex-col gap-5"
          style={{ background: 'hsl(var(--background))', borderColor: 'hsl(var(--border))' }}
        >
          {navLinks.map((link) => (
            <Link
              key={link.href}
              to={link.href}
              className="text-base font-semibold"
              style={{ color: 'hsl(var(--foreground))' }}
              onClick={() => setMenuOpen(false)}
            >
              {link.label}
            </Link>
          ))}
        </div>
      )}
    </header>
  );
}
