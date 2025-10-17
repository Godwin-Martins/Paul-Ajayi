import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";

const Feedback = () => {
  const [activeTestimonial, setActiveTestimonial] = useState(0);

  const testimonials = [
    {
      id: 1,
      name: "Mrs Marvelous",
      position: "Product Manager, Temlio",
      image: "/image copy.png",
      rating: 5,
      text: "Working with Paul Ajayi was an absolute pleasure. Their attention to detail and user-centered approach resulted in a 40% increase in user engagement for our mobile app.",
      project: "Mobile Banking App Redesign",
    },
    {
      id: 2,
      name: "Mr Seun Famofo",
      position: "CEO, Temlio",
      image: "/image copy.png",
      rating: 5,
      text: "The design system created by Paul Ajayi has streamlined our entire development process. Their ability to understand our brand and translate it into a cohesive visual language is exceptional.",
      project: "Design System Implementation",
    },
    {
      id: 3,
      name: "Mr Gideon",
      position: "Frontend Developer, Temlio",
      image: "/image copy.png",
      rating: 5,
      text: "Our e-commerce platform saw a 25% conversion rate improvement after the redesign. Paul Ajayi perfectly balanced aesthetics with functionality.",
      project: "Comlio Website Redesign",
    },
    {
      id: 4,
      name: "Mr Godwin Martins",
      position: "CEO, AlphaFlix",
      image: "/image copy.png",
      rating: 5,
      text: "The analytics dashboard designed by Paul Ajayi has transformed how we visualize data. The intuitive interface and clear data representation have empowered our team to make informed decisions quickly.",
      project: "Entertainment Website",
    },
  ];

  const stats = [
    { number: "50+", label: "Projects Completed" },
    { number: "98%", label: "Client Satisfaction" },
    { number: "40%", label: "Avg. Improvement" },
    { number: "3", label: "Design Awards" },
  ];

  const clientLogos = ["Temlio", "AlphaFlix", "Comlio", "Itogram", "Freelancers"];

  const nextTestimonial = () => {
    setActiveTestimonial((prev) => (prev + 1) % testimonials.length);
  };

  const prevTestimonial = () => {
    setActiveTestimonial((prev) => (prev - 1 + testimonials.length) % testimonials.length);
  };

  const renderStars = (rating) => {
    return Array.from({ length: 5 }, (_, index) => (
      <span key={index} className="star">
        ★
      </span>
    ));
  };

  // Variants for individual fade-in-up effect
  const fadeInUp = {
    initial: { opacity: 0, y: 30 },
    whileInView: { opacity: 1, y: 0, transition: { duration: 0.6 } },
  };

  // Variants for a staggered container
  const container = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.2,
      },
    },
  };

  return (
    <section id="feedback">
      <div className="container">
        {/* Animated Header */}
        <motion.div
          className="feedback-header"
          initial={{ opacity: 0, y: -30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
        >
          <h2 className="section-title">Client Feedback</h2>
          <p>Don't just take my word for it. Here's what clients say about working with me.</p>
        </motion.div>

        {/* Animated Stats */}
        <motion.div
          className="stats-grid"
          variants={container}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
        >
          {stats.map((stat, index) => (
            <motion.div
              key={index}
              className="stat-card"
              variants={fadeInUp} 
            >
              <div className="stat-number">{stat.number}</div>
              <div className="stat-label">{stat.label}</div>
            </motion.div>
          ))}
        </motion.div>

        {/* Testimonials Carousel */}
        <div className="testimonials-carousel relative">
          <AnimatePresence mode="wait">
            <motion.div
              key={testimonials[activeTestimonial].id}
              initial={{ opacity: 0, x: 100 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -100 }}
              transition={{ duration: 0.5 }}
              className="testimonial-card"
            >
              <div className="quote-icon">"</div>
              <div className="testimonial-content">
                <div className="stars">{renderStars(testimonials[activeTestimonial].rating)}</div>
                <p className="testimonial-text">"{testimonials[activeTestimonial].text}"</p>
                <div className="testimonial-author">
                  <img src={testimonials[activeTestimonial].image} alt={testimonials[activeTestimonial].name} />
                  <span className="name">{testimonials[activeTestimonial].name}</span>
                  <span className="position">{testimonials[activeTestimonial].position}</span>
                  <span className="project">{testimonials[activeTestimonial].project}</span>
                </div>
              </div>
            </motion.div>
          </AnimatePresence>
          <button onClick={prevTestimonial} className="carousel-nav-btn prev-btn">&larr;</button>
          <button onClick={nextTestimonial} className="carousel-nav-btn next-btn">&rarr;</button>
        </div>

        {/* Animated Client Logos */}
        <motion.div
          className="client-logos"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
        >
          <h3>Trusted by leading companies</h3>
          <motion.div
            className="client-logo-grid"
            variants={container}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
          >
            {clientLogos.map((company, index) => (
              <motion.div
                key={index}
                className="client-logo"
                variants={fadeInUp} 
              >
                {company}
              </motion.div>
            ))}
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
};

export default Feedback;