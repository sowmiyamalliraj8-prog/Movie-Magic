
import './PaymentSuccess.css'

function PaymentSuccess({ booking, onContinue }) {
  return (
    <div className="success-page">
      <div className="success-card">

        <div className="success-icon">✓</div>

        <h1>Payment Successful!</h1>

        <p>Your movie ticket has been booked successfully.</p>

        <div className="success-details">
          <h2>Booking Details</h2>

          <p>Movie: {booking.movie}</p>
          <p>Date: {booking.date}</p>
          <p>Show Time: {booking.time}</p>
          <p>Seats: {booking.seats.join(', ')}</p>
          <h3>Amount Paid: ₹{booking.total}</h3>
        </div>

        <button onClick={onContinue}>
          View My Bookings
        </button>

      </div>
    </div>
  )
}

export default PaymentSuccess
