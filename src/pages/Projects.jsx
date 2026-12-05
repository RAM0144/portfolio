function Projects() {
  return (
    <>
      <p className="eyebrow">03 / Work</p>
      <h2 className="section-heading">Featured projects</h2>
      <div className="projects-grid">
      <div className="surface project-card">
        <div className="project-body">
          <div className="project-mark" aria-hidden="true">01 / NEXT.JS</div>
          <h3>Job Board App</h3>
          <p className="project-description">
            A full-stack Job Board platform built with Next.js, NextAuth, Prisma, PostgreSQL, and Tailwind CSS.
            The platform allows job seekers to browse and apply for jobs while enabling administrators to manage job postings, applications, and hiring workflows.
            </p>
          <div className="button-row project-actions">
          <a href="https://github.com/RAM0144/nextjs-job-board" className="button button-secondary" target="_blank" rel="noopener noreferrer">
            Source code
          </a>
          
          <a href="https://nextjs-job-board-mu.vercel.app/" className="button button-primary" target="_blank" rel="noopener noreferrer">
            Live Demo
          </a>
          </div>
        </div>
      </div>

      <div className="surface project-card">
        <div className="project-body">
          <div className="project-mark" aria-hidden="true">02 / MERN</div>
          <h3>E-commerce App</h3>
          <p className="project-description">
            A full-stack e-commerce platform built with the MERN stack, featuring new product creation,
            JWT-based authentication, role-based access control, cart management, and seamless order placement.
          </p>
          <div className="button-row project-actions">
          <a href="https://github.com/RAM0144/E-Commerce-App-FE" className="button button-secondary" target="_blank" rel="noopener noreferrer">
            Frontend
          </a>
          <a href="https://github.com/RAM0144/E-Commerce-App-BE" className="button button-secondary" target="_blank" rel="noopener noreferrer">
            Backend
          </a>
          <a href="https://resplendent-pixie-34c0be.netlify.app/login" className="button button-primary" target="_blank" rel="noopener noreferrer">
            Live Demo
          </a>
          </div>
        </div>
      </div>

      <div className="surface project-card">
        <div className="project-body">
          <div className="project-mark" aria-hidden="true">03 / MERN</div>
          <h3>Blog Application</h3>
          <p className="project-description">
            A full-stack Blog Application built using the MERN stack (MongoDB, Express, React, and Node.js).
            It allows users to create, edit, and delete blog posts. Secure authentication is implemented using JWT,
            along with protected routes for login and registration. Complete CRUD functionality is supported.
          </p>
          <div className="button-row project-actions">
          <a href="https://github.com/RAM0144/blog-application-fe" className="button button-secondary">
             Frontend
          </a>
          <a href="https://github.com/RAM0144/blog-application-be" className="button button-secondary">
             Backend
          </a>
          <a href="https://wonderful-zuccutto-fc1fe4.netlify.app" className="button button-primary">
            Live Demo
          </a>
          </div>
        </div>
      </div>
      </div>
    </>
  );
}

export default Projects;