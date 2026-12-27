
import { useState, useEffect } from 'react'
import './App.css'

import Home from './pages/Home'
import PhoneNumber from './pages/PhoneNumber'
import Theatre from './pages/Theatre'
import Booking from './pages/Booking'
import Payment from './pages/Payment'
import PaymentSuccess from './pages/PaymentSuccess'
import MyBookings from './pages/MyBookings'

function App() {
  const [page, setPage] = useState('home')
  const [selectedMovie, setSelectedMovie] = useState(null)
  const [selectedTheatre, setSelectedTheatre] = useState(null)
  const [selectedTime, setSelectedTime] = useState('')
  const [phoneNumber, setPhoneNumber] = useState('')
  const [selectedBooking, setSelectedBooking] = useState(null)
  const [bookings, setBookings] = useState([])

  // Movie Details
  const movies = [
    {
      name: 'Leo',
      price: 180,
      image: 'https://upload.wikimedia.org/wikipedia/en/7/75/Leo_%282023_Indian_film%29.jpg'
    },
    {
      name: 'Jailer',
      price: 160,
      image: 'https://m.media-amazon.com/images/M/MV5BMjE5MzhjYmItMGFjNC00ODIxLWJkNjktYWMxYTU0ZTM3NGYzXkEyXkFqcGc@._V1_.jpg'
    },
    {
      name: 'Jana Nayagan',
      price: 200,
      image: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSrmzZiTpJDwrGBNAcLhl9p87YKKXe6V4kMf08QYpTOdE3BBZelut5vERo&s=10'
    },
    {
      name: 'Karuppu',
      price: 180,
      image: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSPZuCS4v9iG8ft7AzrEKG1wvl7SIUBtMC4Fz39RlQLaQ&s=10'
    }
  ]

  // Select Movie
  const handleBook = (movie) => {
    setSelectedMovie(movie)
    setPage('phone')
  }

  // Phone Number
  const handlePhoneContinue = (phone) => {
    setPhoneNumber(phone)
    setPage('theatre')
  }

  // Select Theatre and Time
  const handleTheatreSelect = (theatre, time) => {
    setSelectedTheatre(theatre)
    setSelectedTime(time)
    setPage('booking')
  }

  // Booking -> Payment
  const handleConfirm = (booking) => {
    const newBooking = {
      ...booking,
      movie: selectedMovie.name,
      theatre: selectedTheatre.name,
      location: selectedTheatre.location,
      phone: phoneNumber,
      ticketPrice: selectedTheatre.price,
      time: booking.time || selectedTime,
      showTime: booking.time || selectedTime
    }

    setSelectedBooking(newBooking)
    setPage('payment')
  }

  // Payment Success
  const handlePaymentSuccess = () => {
    setPage('success')
  }

  // Fetch Bookings from MongoDB
  useEffect(() => {
    if (page !== 'mybookings') return

    const fetchBookings = async () => {
      try {
        const response = await fetch(
          'http://localhost:5000/api/bookings'
        )

        if (!response.ok) {
          throw new Error('Unable to fetch bookings')
        }

        const data = await response.json()
        setBookings(data)

      } catch (error) {
        console.error('Fetch Error:', error)
        alert('Unable to load bookings!')
      }
    }

    fetchBookings()
  }, [page])

  // Save Booking after Payment Success
  const handleContinue = async () => {
    try {
      const bookingData = {
        movie: selectedBooking.movie,
        theatre: selectedBooking.theatre,
        date: selectedBooking.date,
        time: selectedBooking.time || selectedTime,
        seats: selectedBooking.seats,
        totalAmount: selectedBooking.total,
        phoneNumber: selectedBooking.phone
      }

      const response = await fetch(
        'http://localhost:5000/api/bookings',
        {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json'
          },
          body: JSON.stringify(bookingData)
        }
      )

      const data = await response.json()

      if (!response.ok) {
        throw new Error(data.message || 'Booking failed')
      }

      alert('Booking saved successfully!')

      setPage('mybookings')

    } catch (error) {
      console.error('Booking Error:', error)
      alert('Unable to save booking. Please try again!')
    }
  }

  // Cancel Booking
  const handleCancel = async (id) => {
    try {
      const response = await fetch(
        `http://localhost:5000/api/bookings/${id}`,
        {
          method: 'DELETE'
        }
      )

      if (!response.ok) {
        throw new Error('Unable to cancel booking')
      }

      setBookings(prev =>
        prev.filter(booking => booking._id !== id)
      )

      alert('Booking cancelled successfully!')

    } catch (error) {
      console.error('Cancel Error:', error)
      alert('Unable to cancel booking!')
    }
  }

  return (
    <div>

      {/* Home Page */}
      {page === 'home' && (
        <Home
          movies={movies}
          onBook={handleBook}
          onMyBookings={() => setPage('mybookings')}
        />
      )}

      {/* Phone Number Page */}
      {page === 'phone' && selectedMovie && (
        <PhoneNumber
          movie={selectedMovie}
          onContinue={handlePhoneContinue}
          onBack={() => setPage('home')}
        />
      )}

      {/* Theatre Page */}
      {page === 'theatre' && selectedMovie && (
        <Theatre
          movie={selectedMovie}
          onSelect={handleTheatreSelect}
          onBack={() => setPage('phone')}
        />
      )}

      {/* Booking Page */}
      {page === 'booking' && selectedMovie && selectedTheatre && (
        <Booking
          movie={{
            ...selectedMovie,
            price: selectedTheatre.price
          }}
          theatre={selectedTheatre}
          showTime={selectedTime}
          onConfirm={handleConfirm}
          onBack={() => setPage('theatre')}
        />
      )}

      {/* Payment Page */}
      {page === 'payment' && selectedBooking && (
        <Payment
          booking={selectedBooking}
          onPaymentSuccess={handlePaymentSuccess}
          onBack={() => setPage('booking')}
        />
      )}

      {/* Payment Success Page */}
      {page === 'success' && selectedBooking && (
        <PaymentSuccess
          booking={selectedBooking}
          onContinue={handleContinue}
        />
      )}

      {/* My Bookings Page */}
      {page === 'mybookings' && (
        <MyBookings
          bookings={bookings}
          onCancel={handleCancel}
          onBack={() => setPage('home')}
        />
      )}

    </div>
  )
}

export default App
