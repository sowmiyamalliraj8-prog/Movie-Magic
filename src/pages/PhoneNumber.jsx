import { useState } from 'react'
import './PhoneNumber.css'

function PhoneNumber({ movie, onContinue, onBack }) {
  const [phone, setPhone] = useState('')

  const handleSubmit = (e) => {
    e.preventDefault()

    if (!/^[6-9]\d{9}$/.test(phone)) {
      alert('Please enter a valid 10-digit phone number')
      return
    }

    onContinue(phone)
  }

  return (
    <div className="phone-page">
      <div className="phone-card">
        <h1>MovieMagic</h1>

        <h2>Booking Confirmation</h2>

        <p>Selected Movie: {movie.name}</p>

        <form onSubmit={handleSubmit}>
          <label>Enter Your Phone Number</label>

          <input
            type="tel"
            placeholder="10 digit mobile number"
            maxLength="10"
            value={phone}
            onChange={(e) =>
              setPhone(e.target.value.replace(/\D/g, ''))
            }
            required
          />

          <button type="submit">
            Continue to Seat Booking
          </button>
        </form>

        <button className="back-btn" onClick={onBack}>
          Back to Movies
        </button>
      </div>
    </div>
  )
}

export default PhoneNumber