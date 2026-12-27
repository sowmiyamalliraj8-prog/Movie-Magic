
import './MyBookings.css'

function MyBookings({ bookings, onCancel, onBack }) {
  return (
    <div className="my-bookings-page">

      <h1>🎟️ My Bookings</h1>

      <p className="booking-subtitle">
        Your movie tickets and booking details
      </p>

      {bookings.length === 0 ? (

        <div className="empty-bookings">
          <h2>No Bookings Available</h2>
          <p>Book your favourite movie and enjoy the show!</p>

          <button onClick={onBack}>
            Explore Movies
          </button>
        </div>

      ) : (

        <div className="booking-list">

          {bookings.map((booking) => (

            <div className="booking-card" key={booking._id}>

              <h2>🎬 {booking.movie}</h2>

              <div className="booking-info">

                <p>
                  <strong>Booking ID:</strong> {booking._id}
                </p>

                <p>
                  <strong>Theatre:</strong> {booking.theatre}
                </p>

                <p>
                  <strong>Date:</strong> {booking.date}
                </p>

                <p>
                  <strong>Show Time:</strong> {booking.time}
                </p>

                <p>
                  <strong>Seats:</strong> {booking.seats.join(', ')}
                </p>

                <p>
                  <strong>Total Amount:</strong> ₹{booking.totalAmount}
                </p>

              </div>

              <div className="booking-status">
                Confirmed
              </div>

              <button
                className="cancel-booking-btn"
                onClick={() => onCancel(booking._id)}
              >
                Cancel Booking
              </button>

            </div>

          ))}

        </div>

      )}

      <button className="back-home-btn" onClick={onBack}>
        Back to Home
      </button>

    </div>
  )
}

export default MyBookings
