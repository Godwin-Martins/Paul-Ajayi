import { motion } from 'framer-motion';

const About = () => {
  return (
    <section id="about">
      <div className="container about-grid">
        <motion.div
          className="about-text"
          initial={{ opacity: 0, x: -50 }}
          whileInView={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
        >
          <motion.h2
            className="section-title"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.2 }}
          >
            About Me
          </motion.h2>

          <motion.h3
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.4 }}
          >
            Passionate Designer with a Vision
          </motion.h3>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.6 }}
          >
            With over 5 years of experience in Product design, I specialize in creating intuitive 
            and engaging digital experiences that users love. My approach combines user-centered 
            design principles with cutting-edge technology.
          </motion.p>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.8 }}
          >
            I believe that great design is not just about aesthetics, but about solving problems 
            and creating meaningful connections between users and products.
          </motion.p>

          <motion.div
            className="about-skills"
            initial="hidden"
            animate="visible"
            variants={{
              hidden: { opacity: 0 },
              visible: {
                opacity: 1,
                transition: {
                  staggerChildren: 0.2,
                },
              },
            }}
          >
            {['UI Design', 'UX Research', 'Prototyping', 'User Testing'].map((skill) => (
              <motion.span
                key={skill}
                className="skill-tag"
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
              >
                {skill}
              </motion.span>
            ))}
          </motion.div>
        </motion.div>

        <motion.div
          className="about-photo-container"
          initial={{ opacity: 0, x: 50 }}
          whileInView={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
        >
          <img src="/animie.jpg" alt="Paul Ajayi" className="about-photo" />
        </motion.div>
      </div>
    </section>
  );
};

export default About;
