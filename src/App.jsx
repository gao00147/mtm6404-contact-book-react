import { Routes, Route, Link } from 'react-router-dom'
import ContactList from './pages/ContactList'
import ContactDetails from './pages/ContactDetails'
import ContactForm from './pages/ContactForm'
import NotFound from './pages/NotFound'

function App() {
  return (
    <div className="app">
      <header className="app-header">
        <Link to="/" className="brand">
          <span className="brand-mark">CB</span>
          <span>Contact Book</span>
        </Link>
        <Link to="/contacts/new" className="btn btn-primary">+ New Contact</Link>
      </header>

      <main className="app-main">
        <Routes>
          <Route path="/" element={<ContactList />} />
          <Route path="/contacts/new" element={<ContactForm />} />
          <Route path="/contacts/:id" element={<ContactDetails />} />
          <Route path="/contacts/:id/edit" element={<ContactForm />} />
          <Route path="*" element={<NotFound />} />
        </Routes>
      </main>
    </div>
  )
}

export default App
