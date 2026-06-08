import { useEffect, useMemo, useState } from 'react'
import { Footer } from './components/Footer/Footer'
import { Header } from './components/Header/Header'
import { LoginModal } from './components/LoginModal/LoginModal'
import { PaymentModal } from './components/PaymentModal/PaymentModal'
import { plans, sports, timeSlots, tournaments } from './data/siteData'
import { AdminPage } from './pages/AdminPage/AdminPage'
import { HomePage } from './pages/HomePage/HomePage'
import { GlobalStyle } from './styles/GlobalStyle'
import { isSlotUnavailable, suggestAvailableSlots, toDateValue } from './utils/booking'

const today = toDateValue()
const adminAccount = {
  email: 'admin@darumjeito.com',
  password: 'admin123',
}

const initialBookings = [
  {
    id: 'seed-1',
    teamName: 'South Side Strikers',
    email: 'captain@southside.example',
    phone: '+91 90000 11111',
    sport: 'football',
    sportLabel: 'Football',
    planId: 'monthly',
    planTitle: 'Monthly Team Plan',
    date: today,
    time: '19:00',
    status: 'confirmed',
  },
  {
    id: 'seed-2',
    teamName: 'Boundary Crew',
    email: 'hello@boundary.example',
    phone: '+91 90000 22222',
    sport: 'cricket',
    sportLabel: 'Cricket',
    planId: 'yearly',
    planTitle: 'Yearly Weekly Plan',
    date: today,
    time: '20:30',
    status: 'confirmed',
  },
]

function getRouteFromLocation() {
  return window.location.pathname === '/admin' ? 'admin' : 'home'
}

function createBookingId() {
  return typeof crypto !== 'undefined' && crypto.randomUUID ? crypto.randomUUID() : `booking-${Date.now()}`
}

function App() {
  const [route, setRoute] = useState(getRouteFromLocation)
  const [account, setAccount] = useState(null)
  const [authForm, setAuthForm] = useState({
    name: '',
    email: '',
    phone: '',
  })
  const [loginOpen, setLoginOpen] = useState(false)
  const [pendingTournamentId, setPendingTournamentId] = useState(null)
  const [paymentTournamentId, setPaymentTournamentId] = useState(null)
  const [paymentProcessing, setPaymentProcessing] = useState(false)
  const [paymentSuccess, setPaymentSuccess] = useState(false)
  const [booking, setBooking] = useState({
    sport: 'football',
    planId: 'monthly',
    date: today,
    time: '17:30',
  })
  const [bookings, setBookings] = useState(initialBookings)
  const [notice, setNotice] = useState(null)
  const [adminNotice, setAdminNotice] = useState(null)
  const [adminLoggedIn, setAdminLoggedIn] = useState(false)
  const [adminCredentials, setAdminCredentials] = useState({
    email: '',
    password: '',
  })
  const [adminError, setAdminError] = useState('')
  const [tournamentRegistrations, setTournamentRegistrations] = useState([])
  const [tournamentNotice, setTournamentNotice] = useState(null)

  useEffect(() => {
    function syncRoute() {
      setRoute(getRouteFromLocation())
    }

    window.addEventListener('popstate', syncRoute)
    return () => window.removeEventListener('popstate', syncRoute)
  }, [])

  const unavailable = useMemo(
    () =>
      isSlotUnavailable({
        bookings,
        date: booking.date,
        time: booking.time,
        sport: booking.sport,
      }),
    [booking.date, booking.sport, booking.time, bookings],
  )

  const slotAvailability = useMemo(
    () =>
      Object.fromEntries(
        timeSlots.map((time) => [
          time,
          isSlotUnavailable({
            bookings,
            date: booking.date,
            time,
            sport: booking.sport,
          }),
        ]),
      ),
    [booking.date, booking.sport, bookings],
  )

  const suggestions = useMemo(
    () =>
      suggestAvailableSlots({
        bookings,
        date: booking.date,
        preferredTime: booking.time,
        sport: booking.sport,
        timeSlots,
      }),
    [booking.date, booking.sport, booking.time, bookings],
  )

  const selectedPlan = plans.find((plan) => plan.id === booking.planId) ?? plans[0]
  const selectedSport = sports.find((sport) => sport.id === booking.sport) ?? sports[0]
  const selectedPaymentTournament = tournaments.find((item) => item.id === paymentTournamentId) ?? null

  function handleNavigate(path, hash) {
    const nextUrl = hash ? `${path}#${hash}` : path
    window.history.pushState({}, '', nextUrl)
    setRoute(path === '/admin' ? 'admin' : 'home')

    window.setTimeout(() => {
      if (hash) {
        document.getElementById(hash)?.scrollIntoView({ behavior: 'smooth', block: 'start' })
        return
      }
      window.scrollTo({ top: 0, behavior: 'smooth' })
    }, 30)
  }

  function handleAuthChange(event) {
    const { name, value } = event.target
    setAuthForm((current) => ({ ...current, [name]: value }))
  }

  function handleAuthSubmit(event) {
    event.preventDefault()
    setAccount(authForm)
    setLoginOpen(false)
    if (pendingTournamentId) {
      openPaymentModal(pendingTournamentId)
      setPendingTournamentId(null)
      return
    }
    setNotice({
      type: 'success',
      message: `Logged in as ${authForm.name}. Review the slot and send the booking request.`,
    })
  }

  function handleLoginClose() {
    setLoginOpen(false)
    setPendingTournamentId(null)
  }

  function handleBookingChange(event) {
    const { name, value } = event.target
    setBooking((current) => ({ ...current, [name]: value }))
    setNotice(null)
  }

  function handlePlanSelect(planId) {
    setBooking((current) => ({ ...current, planId }))
  }

  function handleTimeSelect(time) {
    setBooking((current) => ({ ...current, time }))
    setNotice(null)
  }

  function handleBookingSubmit(event) {
    event.preventDefault()

    if (!account) {
      setLoginOpen(true)
      return
    }

    if (unavailable) {
      setNotice({
        type: 'error',
        message: "This slot isn't available. Pick one of the suggested slots before submitting.",
      })
      return
    }

    const newBooking = {
      id: createBookingId(),
      teamName: account.name,
      email: account.email,
      phone: account.phone,
      sport: selectedSport.id,
      sportLabel: selectedSport.label,
      planId: selectedPlan.id,
      planTitle: selectedPlan.title,
      date: booking.date,
      time: booking.time,
      status: 'pending',
    }

    setBookings((current) => [newBooking, ...current])
    setNotice({
      type: 'success',
      message: `Booking request sent. Confirmation mail simulated to ${account.email}.`,
    })
  }

  function handleConfirm(id) {
    const target = bookings.find((item) => item.id === id)
    if (!target) return

    const conflicts = isSlotUnavailable({
      bookings: bookings.filter((item) => item.id !== id),
      date: target.date,
      time: target.time,
      sport: target.sport,
    })

    if (conflicts) {
      setAdminNotice({
        type: 'error',
        message: "This request conflicts with a confirmed booking. Release it or ask the team to choose another slot.",
      })
      return
    }

    setBookings((current) =>
      current.map((item) => (item.id === id ? { ...item, status: 'confirmed' } : item)),
    )
    setAdminNotice({
      type: 'success',
      message: `${target.teamName}'s slot booking is confirmed.`,
    })
  }

  function handleCancel(id) {
    setBookings((current) =>
      current.map((item) => (item.id === id ? { ...item, status: 'cancelled' } : item)),
    )
    setAdminNotice({
      type: 'success',
      message: 'The booking request has been released.',
    })
  }

  function handleAdminChange(event) {
    const { name, value } = event.target
    setAdminCredentials((current) => ({ ...current, [name]: value }))
    setAdminError('')
  }

  function handleAdminLogin(event) {
    event.preventDefault()

    if (
      adminCredentials.email.trim().toLowerCase() !== adminAccount.email ||
      adminCredentials.password !== adminAccount.password
    ) {
      setAdminError('Invalid admin email or password.')
      return
    }

    setAdminLoggedIn(true)
    setAdminError('')
    setAdminNotice({
      type: 'success',
      message: 'Admin logged in. Booking controls are now available.',
    })
  }

  function handleAdminLogout() {
    setAdminLoggedIn(false)
    setAdminCredentials({ email: '', password: '' })
    setAdminNotice(null)
  }

  function registerTournament(tournamentId, playerAccount = account) {
    const tournament = tournaments.find((item) => item.id === tournamentId)
    if (!tournament || !playerAccount) return

    const alreadyRegistered = tournamentRegistrations.some(
      (entry) => entry.tournamentId === tournamentId && entry.email === playerAccount.email,
    )

    if (alreadyRegistered) {
      setTournamentNotice({
        type: 'error',
        message: `${playerAccount.name} is already listed for ${tournament.title}.`,
      })
      return
    }

    const newEntry = {
      id: createBookingId(),
      tournamentId,
      tournamentTitle: tournament.title,
      teamName: playerAccount.name,
      email: playerAccount.email,
      phone: playerAccount.phone,
      advance: tournament.advance,
      status: 'advance paid',
    }

    setTournamentRegistrations((current) => [newEntry, ...current])
    setTournamentNotice({
      type: 'success',
      message: `${playerAccount.name} joined ${tournament.title}. Advance payment of ${tournament.advance} is recorded.`,
    })
  }

  function openPaymentModal(tournamentId) {
    setPaymentTournamentId(tournamentId)
    setPaymentProcessing(false)
    setPaymentSuccess(false)
    setTournamentNotice(null)
  }

  function handleJoinTournament(tournamentId) {
    if (!account) {
      setPendingTournamentId(tournamentId)
      setLoginOpen(true)
      return
    }

    openPaymentModal(tournamentId)
  }

  function handlePaymentClose() {
    if (paymentProcessing) return
    setPaymentTournamentId(null)
    setPaymentProcessing(false)
    setPaymentSuccess(false)
  }

  function handlePaymentConfirm() {
    if (!paymentTournamentId || !account || paymentProcessing) return

    setPaymentProcessing(true)
    window.setTimeout(() => {
      registerTournament(paymentTournamentId)
      setPaymentProcessing(false)
      setPaymentSuccess(true)
    }, 900)
  }

  return (
    <>
      <GlobalStyle />
      <Header account={account} onLoginClick={() => setLoginOpen(true)} onNavigate={handleNavigate} />

      {route === 'admin' ? (
        <AdminPage
          adminCredentials={adminCredentials}
          adminError={adminError}
          adminLoggedIn={adminLoggedIn}
          bookings={bookings}
          notice={adminNotice}
          tournamentRegistrations={tournamentRegistrations}
          onAdminChange={handleAdminChange}
          onAdminLogin={handleAdminLogin}
          onAdminLogout={handleAdminLogout}
          onConfirm={handleConfirm}
          onCancel={handleCancel}
        />
      ) : (
        <HomePage
          account={account}
          booking={booking}
          minDate={today}
          slotAvailability={slotAvailability}
          unavailable={unavailable}
          suggestions={suggestions}
          notice={notice}
          tournamentNotice={tournamentNotice}
          tournamentRegistrations={tournamentRegistrations}
          onBookingChange={handleBookingChange}
          onBookingSubmit={handleBookingSubmit}
          onJoinTournament={handleJoinTournament}
          onPlanSelect={handlePlanSelect}
          onTimeSelect={handleTimeSelect}
        />
      )}

      <Footer />
      <LoginModal
        isOpen={loginOpen}
        form={authForm}
        onChange={handleAuthChange}
        onClose={handleLoginClose}
        onSubmit={handleAuthSubmit}
      />
      <PaymentModal
        isOpen={Boolean(paymentTournamentId)}
        isProcessing={paymentProcessing}
        isSuccess={paymentSuccess}
        tournament={selectedPaymentTournament}
        onClose={handlePaymentClose}
        onConfirm={handlePaymentConfirm}
      />
    </>
  )
}

export default App
