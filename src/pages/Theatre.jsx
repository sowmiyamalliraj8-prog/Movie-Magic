
import './Theatre.css'

function Theatre({ movie, onSelect, onBack }) {
  const theatres = [
    {
      id: 1,
      name: 'PVR Cinemas',
      location: 'Erode',
      price: 200,
      showTimes: ['10:00 AM', '2:00 PM', '6:00 PM', '9:30 PM']
    },
    {
      id: 2,
      name: 'Sri Sakthi Cinemas',
      location: 'Erode',
      price: 180,
      showTimes: ['11:00 AM', '3:00 PM', '7:00 PM', '10:00 PM']
    },
    {
      id: 3,
      name: 'CSM Cinemas',
      location: 'Erode',
      price: 150,
      showTimes: ['9:30 AM', '1:30 PM', '5:30 PM', '9:00 PM']
    }
  ]

  return (
    <div className="theatre-page">
      <h1>Select Theatre</h1>

      <h3>Movie: {movie.name}</h3>

      <div className="theatre-list">
        {theatres.map(theatre => (
          <div className="theatre-card" key={theatre.id}>
            <h2>{theatre.name}</h2>

            <p>Location: {theatre.location}</p>

            <p>Ticket Price: ₹{theatre.price}</p>

            <h4>Available Shows</h4>

            <div className="show-times">
              {theatre.showTimes.map(time => (
                <button
                  key={time}
                  onClick={() => onSelect(theatre, time)}
                >
                  {time}
                </button>
              ))}
            </div>
          </div>
        ))}
      </div>

      <button className="theatre-back" onClick={onBack}>
        Back
      </button>
    </div>
  )
}

export default Theatre
