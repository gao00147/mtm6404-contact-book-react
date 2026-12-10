import { useState, useEffect } from 'react'
import { Link } from 'react-router-dom'
import { collection, getDocs } from 'firebase/firestore'
import db from '../db'
import Avatar from '../components/Avatar'

function ContactList() {
  const [contacts, setContacts] = useState([])
  const [search, setSearch] = useState('')
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    const fetchContacts = async () => {
      const snapshot = await getDocs(collection(db, 'contacts'))
      const data = snapshot.docs.map(doc => ({ id: doc.id, ...doc.data() }))

      // sort alphabetically by last name, then first name
      data.sort((a, b) => {
        const byLast = (a.lastName || '').localeCompare(b.lastName || '')
        return byLast !== 0 ? byLast : (a.firstName || '').localeCompare(b.firstName || '')
      })

      setContacts(data)
      setLoading(false)
    }

    fetchContacts()
  }, [])

  const term = search.trim().toLowerCase()
  const filtered = contacts.filter(contact => {
    const fullName = `${contact.firstName} ${contact.lastName}`.toLowerCase()
    return fullName.includes(term)
  })

  return (
    <section>
      <div className="page-title">
        <h1>Contacts</h1>
        <span className="count">{contacts.length} total</span>
      </div>

      <input
        type="search"
        className="search"
        placeholder="Search by first or last name"
        value={search}
        onChange={e => setSearch(e.target.value)}
      />

      {loading && <p className="status">Loading contacts...</p>}

      {!loading && filtered.length === 0 && (
        <div className="card empty">
          <p>{contacts.length === 0 ? 'No contacts yet.' : `No contacts match "${search}".`}</p>
          <Link to="/contacts/new" className="btn btn-primary">Add a contact</Link>
        </div>
      )}

      {filtered.length > 0 && (
        <ul className="contact-list card">
          {filtered.map((contact, index) => {
            const letter = (contact.lastName || '#')[0].toUpperCase()
            const prev = filtered[index - 1]
            const showLetter = !prev || (prev.lastName || '#')[0].toUpperCase() !== letter

            return (
              <li key={contact.id}>
                {showLetter && <h2 className="letter">{letter}</h2>}
                <Link to={`/contacts/${contact.id}`} className="contact-row">
                  <Avatar firstName={contact.firstName} lastName={contact.lastName} />
                  <span className="contact-name">
                    {contact.firstName} <strong>{contact.lastName}</strong>
                  </span>
                  <span className="contact-email">{contact.email}</span>
                </Link>
              </li>
            )
          })}
        </ul>
      )}
    </section>
  )
}

export default ContactList
