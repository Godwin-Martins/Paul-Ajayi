import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { FaLinkedinIn, FaInstagram, FaWhatsapp } from 'react-icons/fa';

const Footer = () => {
  const currentYear = new Date().getFullYear();
  const [email, setEmail] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitStatus, setSubmitStatus] = useState(null);
  const [isModalOpen, setIsModalOpen] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setIsSubmitting(true);
    setSubmitStatus(null);

    const formspreeUrl = "https://formspree.io/f/xwprkjdk";

    try {
      const response = await fetch(formspreeUrl, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json'
        },
        body: JSON.stringify({ email })
      });

      if (response.ok) {
        setSubmitStatus('success');
        setEmail('');
      } else {
        setSubmitStatus('error');
      }
    } catch (error) {
      setSubmitStatus('error');
    } finally {
      setIsSubmitting(false);
      setIsModalOpen(true);
    }
  };

  const closeModal = () => {
    setIsModalOpen(false);
    setSubmitStatus(null);
  };

  // Animation variants for a staggered reveal
  const containerVariants = {
    hidden: { opacity: 0, y: 30 },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        duration: 0.6,
        staggerChildren: 0.1,
      },
    },
  };

  // Animation variants for individual footer links/items
  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: { opacity: 1, y: 0 },
  };

  // Animation for the social icons with a hover effect
  const iconVariants = {
    hidden: { opacity: 0, scale: 0.8 },
    visible: { opacity: 1, scale: 1 },
    hover: { scale: 1.2, rotate: 10 },
  };

  return (
    <motion.footer
      className="footer-section"
      variants={containerVariants}
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, amount: 0.2 }}
    >
      <div className="container">
        <div className="footer-grid">
          {/* Brand Section */}
          <motion.div className="footer-brand" variants={itemVariants}>
            <h3>
              Paul Ajayi
            </h3>
            <p>
              Creating beautiful, user-centered designs that make a difference. 
              Let's build something amazing together.
            </p>
            <motion.div className="social-icons">
              <motion.a 
                href="https://www.linkedin.com/in/ajayi-paul-915779154?utm_source=share&utm_campaign=share_via&utm_content=profile&utm_medium=ios_app" 
                className="social-icon-link"
                target="_blank"
                variants={iconVariants}
                whileHover="hover"
              >
                <FaLinkedinIn />
              </motion.a>
              <motion.a 
                href="https://wa.me/+2348103964305" 
                className="social-icon-link"
                target="_blank"
                variants={iconVariants}
                whileHover="hover"
              >
                <FaWhatsapp />
              </motion.a>
              {/* <motion.a 
                href="#" 
                className="social-icon-link"
                variants={iconVariants}
                whileHover="hover"
              >
                <FaTwitter />
              </motion.a> */}
              <motion.a 
                href="https://www.instagram.com/bluebirdgs9?igsh=MWFlN2c3OWRmbDZnZg%3D%3D&utm_source=qr" 
                className="social-icon-link"
                target="_blank"
                variants={iconVariants}
                whileHover="hover"
              >
                <FaInstagram />
              </motion.a>
            </motion.div>
          </motion.div>

          {/* Quick Links */}
          <motion.div className="footer-links" variants={itemVariants}>
            <h4> Quick Links </h4>
            <ul>
              <motion.li variants={itemVariants}><a href="#home">Home</a></motion.li>
              <motion.li variants={itemVariants}><a href="#about">About</a></motion.li>
              <motion.li variants={itemVariants}><a href="#projects">Projects</a></motion.li>
              <motion.li variants={itemVariants}><a href="#email">Email Me</a></motion.li>
              <motion.li variants={itemVariants}><a href="#contact">Contact</a></motion.li>
            </ul>
          </motion.div>

          {/* Services */}
          <motion.div className="footer-links" variants={itemVariants}>
            <h4>Services</h4>
            <ul>
              <motion.li variants={itemVariants}><a href="#">Product Design</a></motion.li>
              <motion.li variants={itemVariants}><a href="#">Web Development</a></motion.li>
              <motion.li variants={itemVariants}><a href="#">Brand Identity</a></motion.li>
              <motion.li variants={itemVariants}><a href="#">User Research</a></motion.li>
            </ul>
          </motion.div>

          {/* Newsletter Section */}
          <motion.div className="newsletter-form-container" variants={itemVariants}>
            <h4>Stay Updated</h4>
            <p>
              Subscribe to my newsletter for the latest design trends and project updates.
            </p>
            <motion.form 
              className="newsletter-form" 
              variants={itemVariants}
              onSubmit={handleSubmit}
            >
              <input 
                type="email" 
                name="email"
                placeholder="Enter your email"
                className="newsletter-input"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                required
              />
              <motion.button 
                type="submit" 
                className="newsletter-button"
                disabled={isSubmitting || !email}
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
              >
                <span className="subscribe-text">
                {isSubmitting ? 'Joining...' : 'Join'}
                </span>
              </motion.button>
            </motion.form>
          </motion.div>
        </div>

        {/* Copyright Section */}
        <motion.div 
          className="copyright-section"
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          transition={{ delay: 0.5, duration: 0.8 }}
          viewport={{ once: true, amount: 0.2 }}
        >
          <p>
            &copy; {currentYear} Paul Ajayi. All Rights Reserved.
          </p>
        </motion.div>
      </div>

      {/* Modal Pop-up */}
      <AnimatePresence>
        {isModalOpen && (
          <motion.div
            className="modal-backdrop"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={closeModal}
          >
            <motion.div
              className="modal-content"
              initial={{ scale: 0.9, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.9, opacity: 0 }}
              onClick={(e) => e.stopPropagation()}
            >
              {submitStatus === 'success' ? (
                <div className="modal-success">
                  <h3>Success! 🎉</h3>
                  <p>Thanks for joining! You've been added to the newsletter.</p>
                </div>
              ) : (
                <div className="modal-error">
                  <h3>Oops! 😟</h3>
                  <p>Failed to join. Please try again later.</p>
                </div>
              )}
              <button className="modal-close-btn" onClick={closeModal}>
                Close
              </button>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.footer>
  );
};

export default Footer;