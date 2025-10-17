import { motion } from 'framer-motion';
import { FaFacebook, FaTwitter, FaInstagram, FaLinkedin, FaPhone, FaWhatsapp } from 'react-icons/fa';

const Contact = () => {
  // Animation variants for a staggered, fade-in effect
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.2,
      },
    },
  };

  // Animation variants for individual children to fade in and slide up
  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: { opacity: 1, y: 0 },
  };

  // Animation for the main image with a cool bounce/scale effect
  const photoVariants = {
    hidden: { opacity: 0, scale: 0.8 },
    visible: { opacity: 1, scale: 1, transition: { type: "spring", stiffness: 100, damping: 10, delay: 0.2 } },
  };

  return (
    <section id="contact">
      <div className="container">
        {/* Animate the main title on scroll */}
        <motion.h2 
          className="section-title"
          initial={{ opacity: 0, y: -30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
        >
          Get In Touch
        </motion.h2>

        {/* Animate the grid container as a whole */}
        <motion.div 
          className="contact-grid"
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.3 }}
        >
          {/* Animate the photo container */}
          <motion.div 
            className="contact-photo-container"
            variants={photoVariants}
          >
            <div className="contact-photo">
              <img src="/animie.jpg" alt="Paul Ajayi's profile" />
            </div>
          </motion.div>
          
          {/* Animate the contact details container */}
          <motion.div 
            className="contact-details"
            variants={containerVariants} // This will trigger a nested stagger
          >
            {/* Animate the contact info section */}
            <motion.div className="contact-info" variants={itemVariants}>
              <h3>
                Contact Information
              </h3>
              <div className="contact-info-list">
                <motion.div className="contact-info-item" variants={itemVariants}>
                  <span className="contact-icon-wrapper">
                    <FaLinkedin />
                  </span>
                  <span>ajayi-paul</span>
                </motion.div>
                {/* <motion.div className="contact-info-item" variants={itemVariants}>
                  <span className="contact-icon-wrapper">
                    <FaTwitter />
                  </span>
                  <span>@PaulAjayi_</span>
                </motion.div> */}
                <motion.div className="contact-info-item" variants={itemVariants}>
                  <span className="contact-icon-wrapper">
                    <FaInstagram />
                  </span>
                  <span>bluebirdgs9</span>
                </motion.div>
                <motion.div className="contact-info-item" variants={itemVariants}>
                  <span className="contact-icon-wrapper">
                    <FaPhone />
                  </span>
                  <span>+2348103964305</span>
                </motion.div>
              </div>
            </motion.div>
            {/* Animate the social media section */}
            <motion.div className="contact-socials" variants={itemVariants}>
              <h3>Connect with Me</h3>
              <div className="social-icons">
                {/* Animate each social icon link on hover */}
                <motion.a href="https://www.linkedin.com/in/ajayi-paul-915779154?utm_source=share&utm_campaign=share_via&utm_content=profile&utm_medium=ios_app" className="social-icon-link" whileHover={{ scale: 1.2, rotate: 10 }} target="_blank">
                  <FaLinkedin />
                </motion.a>
                <motion.a href="https://www.instagram.com/bluebirdgs9?igsh=MWFlN2c3OWRmbDZnZg%3D%3D&utm_source=qr" className="social-icon-link" whileHover={{ scale: 1.2, rotate: 10 }} target="_blank">
                  <FaInstagram />
                </motion.a>
                {/* <motion.a href="#" className="social-icon-link" whileHover={{ scale: 1.2, rotate: 10 }}>
                  <FaTwitter />
                </motion.a> */}
                <motion.a href="https://wa.me/+2348103964305" className="social-icon-link" whileHover={{ scale: 1.2, rotate: 10 }} target="_blank">
                  <FaWhatsapp/>
                </motion.a>
              </div>
            </motion.div>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
};

export default Contact;