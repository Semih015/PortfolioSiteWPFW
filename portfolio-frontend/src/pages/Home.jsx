
import { Link } from 'react-router-dom'

function Home() {
  const skills = [
    'HTML & CSS',
    'JavaScript',
    'C# (Beginner)',
    'Git & GitHub',
    'React',
    'ASP.NET Core',
  ]

  return (
    <div className="home-page">
      <section className="home-intro">
        <p className="home-label">Mijn portfolio</p>
        <h1>Hallo, ik ben Semih!</h1>
        <h2>Student en beginnend developer</h2>

        <p>
          Ik ben een student en developer die geïnteresseerd is
          in webdevelopment, software en technologie.
          Op deze website laat ik zien waar ik aan heb gewerkt
          en wat ik leer.
        </p>

        <div className="home-links">
          <Link to="/projects" className="home-button">
            Bekijk mijn projecten
          </Link>

          <Link to="/blog" className="home-button secondary">
            Naar mijn blog
          </Link>
        </div>
      </section>

      <section className="home-section">
        <h2>Mijn skills</h2>
        <p>
          Dit zijn een aantal programmeertalen en technieken
          waarmee ik werk.
        </p>

        <div className="skills-list">
          {skills.map((skill) => (
            <span key={skill}>{skill}</span>
          ))}
        </div>
      </section>

      <section className="home-section about-section">
        <h2>Over mij</h2>
        <p>
          Ik ben een student die zich bezighoudt met
          webdevelopment en softwareontwikkeling.
          Ik vind het leuk om nieuwe technieken te leren
          en mijn vaardigheden verder te ontwikkelen.
        </p>
        <p>
          Mijn hobby's zijn voetballen, gamen en gymmen.
          Op deze portfolio website kun je mijn projecten
          en blogposts bekijken.
        </p>
      </section>
    </div>
  )
}

export default Home
