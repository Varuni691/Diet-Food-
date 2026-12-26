
import './About.css'

function About() {
  return (
    <div className="about-page">
      <div className="container text-center">

        <h1>About DietFood</h1>

        <p className="about-intro">
          Welcome to DietFood – your destination for healthy,
          fresh and delicious meals.
        </p>

        <div className="row align-items-center mt-5">

          <div className="col-md-6">
            <img
              src="https://images.unsplash.com/photo-1490645935967-10de6ba17061?w=800"
              alt="Healthy meal"
              className="img-fluid rounded-4"
            />
          </div>

          <div className="col-md-6 text-start mt-4 mt-md-0">
            <h2>Our Mission</h2>
            <p>
              Our mission is to make healthy eating simple,
              affordable and accessible to everyone.
            </p>

            <h2>Our Vision</h2>
            <p>
              We aim to encourage healthy lifestyles by
              providing nutritious and tasty food options.
            </p>
          </div>

        </div>

      </div>
    </div>
  )
}

export default About
