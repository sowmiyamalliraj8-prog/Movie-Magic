
import { useState } from 'react'
import './Payment.css'

function Payment({ booking, onPaymentSuccess, onBack }) {
  const [method, setMethod] = useState('UPI')

  const handlePayment = () => {
    onPaymentSuccess()
  }

  return (
    <div className="payment-page">
      <div className="payment-card">
        <h1>💳 Payment</h1>
        <p>Complete your movie ticket booking</p>

        <div className="payment-summary">
          <h2>Booking Summary</h2>
          <p>Movie: {booking.movie}</p>
          <p>Date: {booking.date}</p>
          <p>Show Time: {booking.time}</p>
          <p>Seats: {booking.seats.join(', ')}</p>
          <h2>Total: ₹{booking.total}</h2>
        </div>

        <h3>Select Payment Method</h3>

        <label>
          <input
            type="radio"
            value="UPI"
            checked={method === 'UPI'}
            onChange={e => setMethod(e.target.value)}
          />
          UPI Payment
        </label>

        <label>
          <input
            type="radio"
            value="Card"
            checked={method === 'Card'}
            onChange={e => setMethod(e.target.value)}
          />
          Credit / Debit Card
        </label>

        <label>
          <input
            type="radio"
            value="Cash"
            checked={method === 'Cash'}
            onChange={e => setMethod(e.target.value)}
          />
          Cash at Counter
        </label>

        <button onClick={handlePayment}>
          Pay ₹{booking.total}
        </button>

        <button className="payment-back" onClick={onBack}>
          Back
        </button>

        <p className="demo-note">
          Demo Payment Only – No real money will be deducted.
        </p>
      </div>
    </div>
  )
}

export default Payment
