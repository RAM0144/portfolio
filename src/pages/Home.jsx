import "./Home.css";

function Home() {
  return (
    <div className="container mt-3 p-5 bg-light rounded shadow-sm">
      <div className="row align-items-center">
        {/* Left: text */}
        <div className="col-md-7 text-center text-md-start">
          <h1 className="display-3 text-primary fw-bold">Hello, I'm Ramkumar</h1>
          <p className="lead fs-4 text-dark">A passionate MERN Full Stack Developer</p>
          <hr className="my-4" />
          <h4 className="text-secondary">
            Welcome to my portfolio! I'm excited to showcase my skills,
            projects, and journey in full-stack development.
          </h4>
        </div>

        {/* Right: image */}
        <div className="col-md-5 text-center mt-4 mt-md-0">
          <img
            src="/Ramkumar.jpg"
            alt="Ramkumar, MERN Full Stack Developer"
            className="img-fluid profile-img"
          />
        </div>
      </div>
    </div>
  );
}


export default Home;
