import { motion } from 'framer-motion';

const Projects = () => {
  const projects = [
    {
      id: 1,
      title: "E-Commerce Redesign",
      description: "Complete UI/UX overhaul for a fashion e-commerce platform",
      image: "https://img.freepik.com/free-vector/gradient-ui-ux-background_23-2149052117.jpg",
      tags: ["UI Design", "Prototype"],
      designLink: "YOUR_E-COMMERCE_DESIGN_LINK", // Replace with your design link
      prototypeLink: "https://www.figma.com/proto/GFVFfRypgIjqd07IBMAwsz/Untitled?page-id=0%3A1&node-id=1-541&viewport=-2445%2C-752%2C0.42&t=hYsmwfDggtIN4sKv-1&scaling=scale-down&content-scaling=fixed" // Replace with your prototype link
    },
    {
      id: 2,
      title: "Mobile Banking App",
      description: "User-centered design for a modern banking application",
      image: "https://img.freepik.com/free-vector/gradient-ui-ux-background_23-2149052117.jpg",
      tags: ["UI Design", "Prototype"],
      designLink: "YOUR_MOBILE_BANKING_DESIGN_LINK",
      prototypeLink: "YOUR_MOBILE_BANKING_PROTOTYPE_LINK"
    },
    {
      id: 3,
      title: "SaaS Dashboard",
      description: "Analytics dashboard for a B2B SaaS platform",
      image: "https://img.freepik.com/free-vector/gradient-ui-ux-background_23-2149052117.jpg",
      tags: ["UI Design", "Prototype"],
      designLink: "YOUR_SAAS_DASHBOARD_DESIGN_LINK",
      prototypeLink: "YOUR_SAAS_DASHBOARD_PROTOTYPE_LINK"
    }
  ];

  // Define the common animation variants for the cards
  const cardVariants = {
    hidden: { opacity: 0, y: 50 },
    visible: { opacity: 1, y: 0 }
  };

  return (
    <section id="projects">
      <div className="container">
        {/* Animate the title on scroll */}
        <motion.h2
          className="section-title"
          initial={{ opacity: 0, y: -30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
        >
          My Projects
        </motion.h2>

        {/* Use a parent motion.div to manage the staggered animation */}
        <motion.div
          className="projects-grid"
          initial="hidden"
          whileInView="visible"
          variants={{
            visible: {
              transition: {
                staggerChildren: 0.2
              }
            }
          }}
          viewport={{ once: true }}
        >
          {projects.map(project => (
            <motion.div
              key={project.id}
              className="project-card"
              variants={cardVariants}
              transition={{ duration: 0.5 }}
            >
              <motion.img
                src={project.image}
                alt={project.title}
                className="project-image"
                initial={{ scale: 0.95, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
                transition={{ duration: 0.5 }}
              />
              <div className="project-content">
                <motion.h3
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.2 }}
                >
                  {project.title}
                </motion.h3>
                <motion.p
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  transition={{ delay: 0.3 }}
                >
                  {project.description}
                </motion.p>
                <motion.div
                  className="project-tags"
                  initial="hidden"
                  animate="visible"
                  variants={{
                    hidden: { opacity: 0 },
                    visible: {
                      opacity: 1,
                      transition: {
                        staggerChildren: 0.1
                      }
                    }
                  }}
                >
                  {project.tags.map(tag => {
                    if (tag.includes('Design') || tag.includes('UI')) {
                      return (
                        <a href={project.designLink} key={tag} className="project-tag-link" target="_blank" rel="noopener noreferrer">
                          <motion.span
                            className="project-tag"
                            initial={{ opacity: 0, y: 10 }}
                            animate={{ opacity: 1, y: 0 }}
                          >
                            {tag}
                          </motion.span>
                        </a>
                      );
                    } else if (tag.includes('Prototype')) {
                      return (
                        <a href={project.prototypeLink} key={tag} className="project-tag-link" target="_blank" rel="noopener noreferrer">
                          <motion.span
                            className="project-tag"
                            initial={{ opacity: 0, y: 10 }}
                            animate={{ opacity: 1, y: 0 }}
                          >
                            {tag}
                          </motion.span>
                        </a>
                      );
                    } else {
                      return (
                        <motion.span
                          key={tag}
                          className="project-tag"
                          initial={{ opacity: 0, y: 10 }}
                          animate={{ opacity: 1, y: 0 }}
                        >
                          {tag}
                        </motion.span>
                      );
                    }
                  })}
                </motion.div>
              </div>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
};

export default Projects;