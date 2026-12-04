function Projects() {
  return (
    <div className="container">
      <div className="card">
        <div className="card-body">
          <h5 className="card-title">Job Board App</h5>
          <p className="card-text">
            A full-stack Job Board platform built with Next.js, NextAuth, Prisma, PostgreSQL, and Tailwind CSS.
            The platform allows job seekers to browse and apply for jobs while enabling administrators to manage job postings, applications, and hiring workflows.
            </p>
          <a href="https://github.com/RAM0144/nextjs-job-board" className="btn btn-outline-primary me-2" target="_blank" rel="noopener noreferrer">
            Source code
          </a>
          
          <a href="https://nextjs-job-board-mu.vercel.app/" className="btn btn-outline-success" target="_blank" rel="noopener noreferrer">
            Live Demo
          </a>
        </div>
      </div>

      <div className="card mt-4">
        <div className="card-body">
          <h5 className="card-title">E-commerce App</h5>
          <p className="card-text">
            A full-stack e-commerce platform built with the MERN stack, featuring new product creation,
            JWT-based authentication, role-based access control, cart management, and seamless order placement.
          </p>
          <a href="https://github.com/RAM0144/E-Commerce-App-FE" className="btn btn-outline-primary me-2" target="_blank" rel="noopener noreferrer">
            Frontend
          </a>
          <a href="https://github.com/RAM0144/E-Commerce-App-BE" className="btn btn-outline-secondary me-2" target="_blank" rel="noopener noreferrer">
            Backend
          </a>
          <a href="https://resplendent-pixie-34c0be.netlify.app/login" className="btn btn-outline-success" target="_blank" rel="noopener noreferrer">
            Live Demo
          </a>
        </div>
      </div>

      <div className="card mt-4">
        <div className="card-body">
          <h5 className="card-title">Blog Application</h5>
          <p className="card-text">
            A full-stack Blog Application built using the MERN stack (MongoDB, Express, React, and Node.js).
            It allows users to create, edit, and delete blog posts. Secure authentication is implemented using JWT,
            along with protected routes for login and registration. Complete CRUD functionality is supported.
          </p>
          <a href="https://github.com/RAM0144/blog-application-fe" className="btn btn-outline-primary me-2">
             Frontend
          </a>
          <a href="https://github.com/RAM0144/blog-application-be" className="btn btn-outline-secondary me-2">
             Backend
          </a>
          <a href="https://wonderful-zuccutto-fc1fe4.netlify.app" className="btn btn-outline-success me-2">
            Live Demo
          </a>
        </div>
      </div>
    </div>
  );
}

export default Projects;