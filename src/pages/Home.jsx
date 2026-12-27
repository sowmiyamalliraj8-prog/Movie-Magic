
import './Home.css'

function Home({ movies, onBook, onMyBookings }) {
  return (
    <div className="home-page">

      <nav className="navbar">
        <h1>🎬 MovieMagic</h1>

        <div className="nav-links">
          <a href="#home">Home</a>
          <a href="#movies">Movies</a>
          <a href="#contact">Contact</a>

          <button
            className="nav-bookings-btn"
            onClick={onMyBookings}
          >
            My Bookings
          </button>
        </div>
      </nav>

      <section className="hero" id="home">
        <h1>Lights. Camera. Booking!</h1>

        <p>Book your favourite Tamil movie tickets online.</p>

        <a href="#movies" className="hero-btn">
          Explore Movies
        </a>
      </section>

      <section className="movies-section" id="movies">
        <h2>🎥 Recent Tamil Movies</h2>

        <div className="movie-container">

          {movies.map((movie) => (
            <div className="movie-card" key={movie.name}>

              <img
                src={movie.image}
                alt={movie.name}
                className="movie-poster"
                onError={(e) => {
                  e.target.src =
                    `https://placehold.co/300x450/222/fff?text=${encodeURIComponent(movie.name)}`
                }}
              />

              <h3>{movie.name}</h3>

              <p>Ticket Price: ₹{movie.price}</p>

              <button onClick={() => onBook(movie)}>
                Book Ticket
              </button>

            </div>
          ))}

        </div>
      </section>

      <footer id="contact">
        <p>© 2026 MovieMagic | Tamil Movie Ticket Booking</p>
      </footer>

    </div>
  )
}

export default Home
