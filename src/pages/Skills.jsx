const groups = [
  { title: 'Frontend', items: ['HTML5', 'CSS3', 'JavaScript (ES6+)', 'React.js', 'Next.js', 'Redux', 'Bootstrap', 'Tailwind CSS'] },
  { title: 'Backend', items: ['Node.js', 'Express.js', 'REST APIs', 'JWT Authentication', 'NextAuth.js'] },
  { title: 'Databases', items: ['MongoDB', 'MySQL', 'PostgreSQL (Supabase)', 'Prisma ORM'] },
  { title: 'Tools & Platforms', items: ['Git & GitHub', 'Postman', 'VS Code', 'Vercel', 'Netlify', 'Render', 'Supabase'] },
];
function Skills() {
  return (
    <>
      <p className="eyebrow">02 / Toolkit</p>
      <h2 className="section-heading">Technical skills</h2>
      <div className="skills-grid">
        {groups.map(group => (
          <article key={group.title} className="surface skill-card">
            <h3>{group.title}</h3>
            <ul className="skill-tags">{group.items.map(skill => <li key={skill}>{skill}</li>)}</ul>
          </article>
        ))}
      </div>
    </>
  );
}
export default Skills;
