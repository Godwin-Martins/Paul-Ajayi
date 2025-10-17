import { useState } from 'react';
import { motion } from 'framer-motion';
import { FaMailBulk, FaPhone } from 'react-icons/fa';

const Email = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    subject: '',
    message: ''
  });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitStatus, setSubmitStatus] = useState(null);

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setIsSubmitting(true);
    
    const formspreeUrl = "https://formspree.io/f/xwprkjdk";

    try {
      const response = await fetch(formspreeUrl, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json'
        },
        body: JSON.stringify(formData)
      });
      
      if (response.ok) {
        setSubmitStatus('success');
        setFormData({ name: '', email: '', subject: '', message: '' }); 
      } else {
        setSubmitStatus('error');
      }
    } catch (error) {
      setSubmitStatus('error');
    } finally {
      setIsSubmitting(false);
      
      // Clear the status message after 10 seconds
      setTimeout(() => setSubmitStatus(null), 10000);
    }
  };

  const isFormValid = formData.name && formData.email && formData.subject && formData.message;

  // Animation variants
  const fadeIn = {
    initial: { opacity: 0, y: 30 },
    whileInView: { opacity: 1, y: 0, transition: { duration: 0.6 } },
  };

  const formVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1,
      },
    },
  };

  return (
    <section id="email">
      <div className="container contact-grid">
        {/* Contact Information */}
        <motion.div
          className="contact-info-container"
          variants={formVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
        >
          <motion.h2 variants={fadeIn}>
            Let's Work Together
          </motion.h2>
          <motion.p variants={fadeIn}>
            Have a project in mind? I'd love to hear about it. Send me a message and I'll get back to you within 24 hours.
          </motion.p>
          
          <motion.div 
            className="contact-details-list"
            variants={formVariants}
          >
            <motion.h3 variants={fadeIn}>
              Why work with me?
            </motion.h3>
            <motion.ul variants={formVariants}>
              {[
                '✓ 5+ years of UI/UX design experience',
                '✓ Client-focused approach',
                '✓ Quick response time',
                '✓ Competitive pricing',
                '✓ Post-project support'
              ].map((item, index) => (
                <motion.li key={index} variants={fadeIn}>
                  {item}
                </motion.li>
              ))}
            </motion.ul>
          </motion.div>

          {/* Quick Contact */}
          <motion.div 
            className="contact-info-card"
            variants={fadeIn}
          >
            <h4>
              Prefer direct contact?
            </h4>
            <div className="contact-info-list">
              <div className="contact-info-item">
                <span className="contact-icon-wrapper">
                  <FaMailBulk />
                </span>
                <span>ajayipaulolu@gmail.com</span>
              </div>
              <div className="contact-info-item">
                <span className="contact-icon-wrapper">
                  <FaPhone />
                </span>
                <span>+2348103964305</span>
              </div>
            </div>
          </motion.div>
        </motion.div>

        {/* Contact Form */}
        <motion.div 
          className="contact-form-card"
          initial={{ opacity: 0, scale: 0.9 }}
          whileInView={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.5, delay: 0.3 }}
          viewport={{ once: true }}
        >
          <motion.h3
            initial={{ opacity: 0, y: -20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.5 }}
            viewport={{ once: true }}
          >
            Send Message
          </motion.h3>
          <motion.form 
            onSubmit={handleSubmit}
            variants={formVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
          >
            <div className="form-row">
              <motion.div className="form-group" variants={fadeIn}>
                <label>Name * </label>
                <motion.input 
                  type="text" 
                  name="name" 
                  value={formData.name} 
                  onChange={handleChange} 
                  required 
                  whileHover={{ scale: 1.02 }}
                  whileFocus={{ scale: 1.02, boxShadow: "0 0 0 2px rgba(9, 132, 227, 0.4)" }}
                  transition={{ duration: 0.2 }}
                />
              </motion.div>
              <motion.div className="form-group" variants={fadeIn}>
                <label> Email * </label>
                <motion.input 
                  type="email" 
                  name="email" 
                  value={formData.email} 
                  onChange={handleChange} 
                  required 
                  whileHover={{ scale: 1.02 }}
                  whileFocus={{ scale: 1.02, boxShadow: "0 0 0 2px rgba(9, 132, 227, 0.4)" }}
                  transition={{ duration: 0.2 }}
                />
              </motion.div>
            </div>
            <motion.div className="form-group" variants={fadeIn}>
              <label> Subject * </label>
              <motion.input 
                type="text" 
                name="subject" 
                value={formData.subject} 
                onChange={handleChange} 
                required 
                whileHover={{ scale: 1.02 }}
                whileFocus={{ scale: 1.02, boxShadow: "0 0 0 2px rgba(9, 132, 227, 0.4)" }}
                transition={{ duration: 0.2 }}
              />
            </motion.div>
            <motion.div className="form-group" variants={fadeIn}>
              <label> Message * </label>
              <motion.textarea 
                name="message" 
                value={formData.message} 
                onChange={handleChange} 
                required 
                whileHover={{ scale: 1.02 }}
                whileFocus={{ scale: 1.02, boxShadow: "0 0 0 2px rgba(9, 132, 227, 0.4)" }}
                transition={{ duration: 0.2 }}
              />
            </motion.div>
            <motion.button 
              type="submit" 
              className="btn" 
              disabled={isSubmitting || !isFormValid}
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              transition={{ duration: 0.2 }}
            >
              {isSubmitting ? 'Sending...' : 'Send Message'}
            </motion.button>
            {submitStatus && (
              <motion.p
                className={`submit-message ${submitStatus}`}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5 }}
              >
                {submitStatus === 'success' ? 'Message sent successfully!' : 'Failed to send message. Please try again.'}
              </motion.p>
            )}
          </motion.form>
        </motion.div>
      </div>
    </section>
  );
};

export default Email;