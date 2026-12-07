import { useState, useEffect } from 'react'
import { Link, useParams, useNavigate } from 'react-router-dom'
import { doc, getDoc, deleteDoc } from 'firebase/firestore'
import db from '../db'
import Avatar from '../components/Avatar'

function ContactDetails() {
  const { id } = useParams()
  const navigate = useNavigate()
  const [contact, setContact] = useState(null)
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    const fetchContact = async () => {
      const snapshot = await getDoc(doc(db, 'contacts', id))
      if (snapshot.exists()) {
        setContact({ id: snapshot.id, ...snapshot.data() })
      }
      setLoading(false)
    }

    fetchContact()
  }, [id])

  const handleDelete = async () => {
    const ok = window.confirm(`Delete ${contact.firstName} ${contact.lastName}?`)
    if (!ok) return

    await deleteDoc(doc(db, 'contacts', id))
    navigate('/')
  }

  if (loading) return <p className="status">Loading contact...</p>

  if (!contact) {
    return (
      <div className="card empty">
        <p>This contact could not be found.</p>
        <Link to="/" className="btn">Back to contacts</Link>
      </div>
    )
  }

  return (
    <section>
      <Link to="/" className="back">&larr; All contacts</Link>

      <article className="card details">
        <div className="details-head">
          <Avatar firstName={contact.firstName} lastName={contact.lastName} size="large" />
          <div>
            <h1>{contact.firstName} {contact.lastName}</h1>
            {contact.company && <p className="muted">{contact.company}</p>}
          </div>
        </div>

        <dl className="details-info">
          <div>
            <dt>Email</dt>
            <dd><a href={`mailto:${contact.email}`}>{contact.email}</a></dd>
          </div>
          {contact.phone && (
            <div>
              <dt>Phone</dt>
              <dd><a href={`tel:${contact.phone}`}>{contact.phone}</a></dd>
            </div>
          )}
          {contact.company && (
            <div>
              <dt>Company</dt>
              <dd>{contact.company}</dd>
            </div>
          )}
          {contact.notes && (
            <div>
              <dt>Notes</dt>
              <dd>{contact.notes}</dd>
            </div>
          )}
        </dl>

        <div className="actions">
          <Link to={`/contacts/${id}/edit`} className="btn btn-primary">Edit</Link>
          <button type="button" className="btn btn-danger" onClick={handleDelete}>Delete</button>
        </div>
      </article>
    </section>
  )
}

export default ContactDetails
