
import { useState, useEffect } from 'react'
import './Booking.css'

function Booking({ movie, theatre, showTime, onConfirm, onBack }) {

  const [date, setDate] = useState('')
  const [time, setTime] = useState(showTime || '10:00 AM')

  const [seats, setSeats] = useState([])
  const [bookedSeats, setBookedSeats] = useState([])

  const [loadingSeats, setLoadingSeats] = useState(false)

  const total = seats.length * movie.price

  // Fetch booked seats from MongoDB
  useEffect(() => {

    if (!date || !time || !theatre?.name) {
      setBookedSeats([])
      setSeats([])
      return
    }

    let isActive = true

    const fetchBookedSeats = async () => {

      try {

        setLoadingSeats(true)
        setBookedSeats([])
        setSeats([])

        const searchDetails = {
          movie: movie.name,
          theatre: theatre.name,
          date: date,
          time: time
        }

        // Debug details
        console.log('Seat Search:', searchDetails)

        const params = new URLSearchParams(searchDetails)

        const url = `https://movie-magic-backend.onrender.com/api/bookings/seats?${params}`

        console.log('Seat API URL:', url)

        const response = await fetch(url)

        if (!response.ok) {
          throw new Error('Unable to fetch seats')
        }

        const data = await response.json()

        console.log('MongoDB Booked Seats:', data.bookedSeats)

        if (isActive) {
          setBookedSeats(data.bookedSeats || [])
        }

      } catch (error) {

        console.error('Seat Fetch Error:', error)

        if (isActive) {
          setBookedSeats([])
          alert('Unable to load seat availability!')
        }

      } finally {

        if (isActive) {
          setLoadingSeats(false)
        }

      }
    }

    fetchBookedSeats()

    return () => {
      isActive = false
    }

  }, [movie.name, theatre.name, date, time])


  // Select or deselect seats
  const toggleSeat = (seat) => {

    if (bookedSeats.includes(seat)) {
      return
    }

    setSeats(prev =>
      prev.includes(seat)
        ? prev.filter(s => s !== seat)
        : [...prev, seat]
    )

  }


  // Confirm booking
  const confirmBooking = () => {

    if (!date || seats.length === 0) {
      alert('Please select date and seats!')
      return
    }

    const booking = {
      movie: movie.name,
      date,
      time,
      seats,
      total
    }

    onConfirm(booking)

  }


  return (

    <div className="booking-page">

      <h1>🎟 Movie Ticket Booking</h1>

      <div className="booking-movie">

        <img src={movie.image} alt={movie.name} />

        <div>
          <h2>{movie.name}</h2>
          <p>Ticket Price: ₹{movie.price}</p>
          <p>Theatre: {theatre.name}</p>
        </div>

      </div>


      <div className="booking-details">

        <label>Select Date</label>

        <input
          type="date"
          min={new Date().toISOString().split('T')[0]}
          value={date}
          onChange={e => setDate(e.target.value)}
        />


        <label>Select Show Time</label>

        <select
          value={time}
          onChange={e => setTime(e.target.value)}
        >
          <option value="10:00 AM">10:00 AM</option>
          <option value="1:00 PM">1:00 PM</option>
          <option value="4:00 PM">4:00 PM</option>
          <option value="7:00 PM">7:00 PM</option>
          <option value="9:30 PM">9:30 PM</option>
        </select>

      </div>


      <h2>Select Your Seats</h2>

      <div className="screen">
        SCREEN
      </div>


      {loadingSeats && (
        <p>Loading seat availability...</p>
      )}


      {!loadingSeats && date && (
        <p>
          Booked Seats: {bookedSeats.join(', ') || 'No seats booked'}
        </p>
      )}


      <div className="seat-container">

        {Array.from({ length: 30 }, (_, i) => i + 1).map(seat => (

          <button
            key={seat}
            disabled={
              !date ||
              loadingSeats ||
              bookedSeats.includes(seat)
            }
            className={`seat ${
              bookedSeats.includes(seat)
                ? 'booked'
                : seats.includes(seat)
                ? 'selected'
                : ''
            }`}
            onClick={() => toggleSeat(seat)}
          >
            {seat}
          </button>

        ))}

      </div>


      <div className="seat-legend">
        <span>⬜ Available</span>
        <span>🟩 Selected</span>
        <span>🟥 Booked</span>
      </div>


      <h3>
        Selected Seats: {seats.join(', ') || 'None'}
      </h3>

      <h2>Total Amount: ₹{total}</h2>


      <button
        className="confirm-btn"
        onClick={confirmBooking}
        disabled={loadingSeats || !date || seats.length === 0}
      >
        Confirm Booking
      </button>


      <button
        className="back-btn"
        onClick={onBack}
      >
        Back
      </button>

    </div>

  )

}

export default Booking
