import React, { useEffect, useState } from 'react';
import { NavLink } from 'react-router-dom';
import { AnimatePresence, motion } from 'framer-motion';
import { FaBars, FaTimes } from 'react-icons/fa';
import SiteText from '../../../AppData/SiteText';
import ContactData from '../../../AppData/ContactData';
import { motion as motionTokens } from '../../../styles/styles';

const NAV_ITEMS = SiteText.nav.links;

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  // Add a shadow once the page scrolls
  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  // Close on Escape and lock background scroll while the drawer is open
  useEffect(() => {
    if (!isOpen) return undefined;
    const onKey = (event) => {
      if (event.key === 'Escape') setIsOpen(false);
    };
    document.addEventListener('keydown', onKey);
    const previous = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    return () => {
      document.removeEventListener('keydown', onKey);
      document.body.style.overflow = previous;
    };
  }, [isOpen]);

  const closeMenu = () => setIsOpen(false);

  return (
    <>
      <header className={`nav${scrolled ? ' nav--scrolled' : ''}`}>
        <div className='nav__inner'>
          <NavLink to='/' className='nav__logo' aria-label='Ancy Friz – početna' onClick={closeMenu}>
            <img src='/logo.svg' alt='Ancy Friz logo' width={72} height={72} />
          </NavLink>

          <nav aria-label={SiteText.nav.menu} className='nav__desktop'>
            <ul className='nav__links'>
              {NAV_ITEMS.map((item) => (
                <li key={item.to}>
                  <NavLink to={item.to} className='nav__link' end={item.to === '/'}>
                    {item.label}
                  </NavLink>
                </li>
              ))}
            </ul>
          </nav>

          <div className='nav__actions'>
            <a className='btn-hp btn-hp--primary nav__cta' href={ContactData.contactPage}>
              {SiteText.nav.book}
            </a>
            <button
              type='button'
              className='nav__toggle'
              onClick={() => setIsOpen((open) => !open)}
              aria-label={isOpen ? SiteText.nav.close : SiteText.nav.open}
              aria-expanded={isOpen}
              aria-controls='mobile-drawer'
            >
              {isOpen ? <FaTimes size={22} aria-hidden='true' /> : <FaBars size={22} aria-hidden='true' />}
            </button>
          </div>
        </div>
      </header>

      <div className='nav-spacer' aria-hidden='true' />

      <AnimatePresence>
        {isOpen && (
          <>
            <motion.div
              className='nav__backdrop'
              onClick={closeMenu}
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: motionTokens.duration.fast }}
              aria-hidden='true'
            />
            <motion.div
              id='mobile-drawer'
              className='nav__drawer'
              role='dialog'
              aria-modal='true'
              aria-label={SiteText.nav.menu}
              initial={{ x: '100%' }}
              animate={{ x: 0 }}
              exit={{ x: '100%' }}
              transition={{ duration: motionTokens.duration.base, ease: motionTokens.ease }}
            >
              <ul className='nav__drawer-list'>
                {NAV_ITEMS.map((item) => (
                  <li key={item.to}>
                    <NavLink
                      to={item.to}
                      className='nav__drawer-link'
                      end={item.to === '/'}
                      onClick={closeMenu}
                    >
                      {item.label}
                    </NavLink>
                  </li>
                ))}
              </ul>
              <div className='nav__drawer-foot'>
                <a className='btn-hp btn-hp--primary' href={ContactData.contactPage} onClick={closeMenu}>
                  {SiteText.nav.book}
                </a>
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </>
  );
};

export default Navbar;
