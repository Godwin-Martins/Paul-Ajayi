import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
// Import a menu icon from react-icons (assuming you have them installed, e.g., react-icons/fa)
import { FaBars, FaTimes } from 'react-icons/fa';

const Navbar = () => {
  const [scrolled, setScrolled] = useState(false);
  // New state to control the mobile menu
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Function to toggle the menu state
  const toggleMenu = () => {
    setIsMenuOpen(!isMenuOpen);
  };

  // Function to close the menu (and also acts as a click handler for links)
  const closeMenu = () => {
    setIsMenuOpen(false);
  };

  // Variants for the mobile menu animation
  const menuVariants = {
    hidden: { opacity: 0, x: '100%' },
    visible: { opacity: 1, x: 0, transition: { type: 'tween', duration: 0.3 } },
    exit: { opacity: 0, x: '100%', transition: { type: 'tween', duration: 0.3 } },
  };

  return (
    <>
      <motion.nav
        initial={{ y: -100, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.6, ease: 'easeOut' }}
        className={`navbar ${scrolled ? 'scrolled' : ''}`}
      >
        <div className="container nav-content">
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.8 }}
            className="logo"
          >
            Paul Ajayi
          </motion.div>

          {/* Regular Desktop Links */}
          <ul className="nav-links desktop-nav">
            {['home', 'about', 'projects', 'email', 'contact'].map((section, index) => (
              <motion.li
                key={section}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.3 + index * 0.2 }}
              >
                <a href={`#${section}`}>{section.charAt(0).toUpperCase() + section.slice(1)}</a>
              </motion.li>
            ))}
          </ul>

          {/* Hamburger Button for Mobile */}
          <button className="menu-toggle-btn" onClick={toggleMenu} aria-label="Toggle navigation menu">
            {isMenuOpen ? <FaTimes /> : <FaBars />}
          </button>

        </div>
      </motion.nav>

      {/* Mobile Menu Modal/Overlay */}
      <AnimatePresence>
        {isMenuOpen && (
          <motion.div
            className="mobile-menu-overlay"
            variants={menuVariants}
            initial="hidden"
            animate="visible"
            exit="exit"
          >
            <ul className="mobile-nav-links">
              {['home', 'about', 'projects', 'email', 'contact'].map((section, index) => (
                <motion.li
                  key={section}
                  initial={{ opacity: 0, x: -50 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: 0.1 + index * 0.1 }}
                >
                  <a href={`#${section}`} onClick={closeMenu}>
                    {section.charAt(0).toUpperCase() + section.slice(1)}
                  </a>
                </motion.li>
              ))}
            </ul>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
};

export default Navbar;