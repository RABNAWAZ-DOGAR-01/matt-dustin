import { useEffect, useState } from 'react';
import arrowRight from '../assets/images/arrow-right.svg';
import { navLinks } from '../data/navLinks';
import { heroContent } from '../data/heroContent';
import { useStickyHeader } from '../hooks/useStickyHeader';
import { useScrollSpy } from '../hooks/useScrollSpy';

const SECTION_IDS = navLinks.map((link) => link.href.replace('#', ''));

function Navbar() {
  const scrolled = useStickyHeader();
  const activeId = useScrollSpy(SECTION_IDS);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    document.body.classList.toggle('menu-open', menuOpen);
    return () => document.body.classList.remove('menu-open');
  }, [menuOpen]);

  const closeMenu = () => setMenuOpen(false);

  return (
    <header
      className={`site-header${scrolled ? ' scrolled' : ''}`}
      id="siteHeader"
    >
      <div className="container header-inner">
        <a href="#home" className="logo" aria-label="Matt Dustin home">
          <span className="logo-text">
            MATT DUSTIN
            <span>Writer &amp; Fitness Coach</span>
          </span>
        </a>

        <nav
          className={`main-nav${menuOpen ? ' open' : ''}`}
          id="mainNav"
          aria-label="Primary"
        >
          <ul>
            {navLinks.map((link) => (
              <li key={link.label}>
                <a
                  href={link.href}
                  className={
                    activeId === link.href.replace('#', '')
                      ? 'active-link'
                      : undefined
                  }
                  onClick={closeMenu}
                >
                  {link.label}
                </a>
              </li>
            ))}
          </ul>
        </nav>

        <a href="#contact" className="btn btn-primary header-cta">
          <span>{heroContent.ctaText}</span>
          <span className="btn-arrow">
            <img src={arrowRight} alt="" />
          </span>
        </a>

        <button
          className={`nav-toggle${menuOpen ? ' open' : ''}`}
          id="navToggle"
          aria-label="Open menu"
          aria-expanded={menuOpen}
          aria-controls="mainNav"
          onClick={() => setMenuOpen((open) => !open)}
        >
          <span></span>
          <span></span>
          <span></span>
        </button>
      </div>
    </header>
  );
}

export default Navbar;
