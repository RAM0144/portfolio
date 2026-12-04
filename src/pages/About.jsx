function About() {
  return (
    
    <div className="container mt-2 p-4 border rounded shadow-sm bg-light">
      <h2 className="mb-3 text-primary">About Me</h2>
      <p>
        Full Stack Developer with hands-on experience building scalable web applications using React.js, Next.js, Node.js, Express.js,
        MongoDB, PostgreSQL, and Prisma ORM. Currently working as a Full Stack Developer Intern, developing web applications, REST
        APIs, and improving application performance. Experienced in authentication systems, role-based access control, database
        management, and cloud deployment using Vercel and Supabase. Passionate about building user-focused products and continuously
        learning modern web technologies.
      </p>
      <h4 className="text-secondary">Skills</h4>

      <h5 className="text-success">Frontend</h5>
      <ul>
        <li>HTML5, CSS3, JavaScript (ES6+)</li>
        <li>React.js, Next.js, Redux</li>
        <li>Bootstrap, Tailwind CSS</li>
      </ul>

      <h5 className="text-success">Backend</h5>
      <ul>
        <li>Node.js, Express.js</li>
        <li>REST API Development</li>
        <li>JWT Authentication, NextAuth.js</li>
      </ul>

      <h5 className="text-success">Databases</h5>
      <ul>
        <li>MongoDB</li>
        <li>MySQL</li>
        <li>PostgreSQL (Supabase)</li>
        <li>Prisma ORM</li>
      </ul>

      <h4 className="text-secondary">Tools & Platforms</h4>
      <ul>
        <li>Git & GitHub</li>
        <li>Postman</li>
        <li>VS Code</li>
        <li>Vercel</li>
        <li>Netlify</li>
        <li>Render</li>
        <li>Supabase</li>
      </ul>
    </div>
  );
}

export default About;
