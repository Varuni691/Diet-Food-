
import './Home.css'

function Home() {
  return (
    <div className="home-page">

      <section className="hero-section">
        <div className="container">
          <div className="row align-items-center">

            <div className="col-md-6">
              <h1>
                Eat Healthy, <span>Live Healthy!</span>
              </h1>

              <p>
                Discover delicious and nutritious meals
                delivered fresh to your doorstep.
              </p>

              <a href="/products" className="btn btn-success btn-lg">
                Explore Foods
              </a>
            </div>

            <div className="col-md-6">
              <img
                src="https://images.unsplash.com/photo-1512621776951-a57141f2eefd?w=800"
                alt="Healthy food"
                className="img-fluid rounded-4"
              />
            </div>

          </div>
        </div>
      </section>

      <section className="container text-center py-5">
        <h2>Why Choose DietFood?</h2>
        <p>Healthy food choices for a healthier lifestyle.</p>

        <div className="row mt-4">
          <div className="col-md-4">
            <h4>🥗 Fresh Food</h4>
            <p>Fresh and nutritious ingredients.</p>
          </div>

          <div className="col-md-4">
            <h4>💪 Protein Rich</h4>
            <p>Healthy meals with balanced nutrition.</p>
          </div>

          <div className="col-md-4">
            <h4>🚚 Fast Delivery</h4>
            <p>Fresh food delivered to your home.</p>
          </div>
        </div>
      </section>

    </div>
  )
}

export default Home
