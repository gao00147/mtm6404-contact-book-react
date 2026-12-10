import { useState, useEffect } from 'react'
import { Link, useParams, useNavigate } from 'react-router-dom'
import { collection, doc, getDoc, addDoc, updateDoc } from 'firebase/firestore'
import db from '../db'

const emptyContact = {
  firstName: '',
  lastName: '',
  email: '',
  phone: '',
  company: '',
  notes: ''
}

function ContactForm() {
  const { id } = useParams()
  const navigate = useNavigate()
  const isEdit = Boolean(id)

  const [form, setForm] = useState(emptyContact)
  const [loading, setLoading] = useState(isEdit)
  const [saving, setSaving] = useState(false)
  const [error, setError] = useState('')
  const [notFound, setNotFound] = useState(false)

  // when editing, load the existing contact into the form
  useEffect(() => {
    if (!isEdit) {
      setForm(emptyContact)
      return
    }

    const fetchContact = async () => {
      const snapshot = await getDoc(doc(db, 'contacts', id))
      if (snapshot.exists()) {
        setForm({ ...emptyContact, ...snapshot.data() })
      } else {
        setNotFound(true)
      }
      setLoading(false)
    }

    fetchContact()
  }, [id, isEdit])

  const handleChange = e => {
    setForm({ ...form, [e.target.name]: e.target.value })
  }

  const handleSubmit = async e => {
    e.preventDefault()

    const contact = {
      firstName: String(form.firstName).trim(),
      lastName: String(form.lastName).trim(),
      email: String(form.email).trim(),
      phone: String(form.phone).trim(),
      company: String(form.company).trim(),
      notes: String(form.notes).trim()
    }

    if (!contact.firstName || !contact.lastName || !contact.email) {
      setError('First name, last name and email are required.')
      return
    }

    setError('')
    setSaving(true)

    if (isEdit) {
      await updateDoc(doc(db, 'contacts', id), contact)
      navigate(`/contacts/${id}`)
    } else {
      const docRef = await addDoc(collection(db, 'contacts'), contact)
      navigate(`/contacts/${docRef.id}`)
    }
  }

  if (loading) return <p className="status">Loading contact...</p>

  if (notFound) {
    return (
      <div className="card empty">
        <p>This contact could not be found.</p>
        <Link to="/" className="btn">Back to contacts</Link>
      </div>
    )
  }

  return (
    <section>
      <Link to={isEdit ? `/contacts/${id}` : '/'} className="back">&larr; Cancel</Link>

      <form className="card form" onSubmit={handleSubmit}>
        <h1>{isEdit ? 'Edit Contact' : 'New Contact'}</h1>

        {error && <p className="error">{error}</p>}

        <div className="form-row">
          <label>
            First name *
            <input name="firstName" value={form.firstName} onChange={handleChange} required />
          </label>
          <label>
            Last name *
            <input name="lastName" value={form.lastName} onChange={handleChange} required />
          </label>
        </div>

        <label>
          Email *
          <input type="email" name="email" value={form.email} onChange={handleChange} required />
        </label>

        <div className="form-row">
          <label>
            Phone
            <input type="tel" name="phone" value={form.phone} onChange={handleChange} />
          </label>
          <label>
            Company
            <input name="company" value={form.company} onChange={handleChange} />
          </label>
        </div>

        <label>
          Notes
          <textarea name="notes" rows="3" value={form.notes} onChange={handleChange} />
        </label>

        <div className="actions">
          <button type="submit" className="btn btn-primary" disabled={saving}>
            {saving ? 'Saving...' : isEdit ? 'Save Changes' : 'Add Contact'}
          </button>
          <Link to={isEdit ? `/contacts/${id}` : '/'} className="btn">Cancel</Link>
        </div>
      </form>
    </section>
  )
}

export default ContactForm
