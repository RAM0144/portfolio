function About() {
  return (
    <div className="container mt-2 p-4 border rounded shadow-sm bg-light">
      <h2 className="mb-3 text-primary">About Me</h2>
      <p> I am a <strong>MERN stack developer</strong> with hands-on experience in building
        dynamic, responsive, and secure full-stack web applications. I'm deeply passionate about
        coding, solving real-world problems, and continuously improving my skills.</p>
      <h4 className="text-secondary">Skills:</h4>
      <ul>
        <li>HTML, CSS, Bootstrap</li>
        <li>JavaScript</li>
        <li>React.js</li>
        <li>Node.js & Express.js</li>
        <li>MongoDB & Mongoose</li>
        <li>Authentication: JWT</li>
        <li>State Management: Redux</li>
      </ul>
      <h4 className="text-secondary">Tools:</h4>
      <ul>
        <li>GitHub</li>
        <li>Postman</li>
        <li>Visual Studio Code</li>
      </ul>
    </div>
  );
}

export default About;
