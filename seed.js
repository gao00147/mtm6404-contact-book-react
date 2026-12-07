// Run once with: node seed.js
// Adds starter contacts to the "contacts" collection in Firestore.
import { collection, addDoc } from 'firebase/firestore'
import db from './src/db.js'

const contacts = [
  { firstName: 'Emma', lastName: 'Tremblay', email: 'emma.tremblay@example.com', phone: '613-555-0142', company: 'Maple Studio', notes: 'Met at the Ottawa design meetup.' },
  { firstName: 'Liam', lastName: 'Nguyen', email: 'liam.nguyen@example.com', phone: '613-555-0178', company: 'ByTown Media', notes: '' },
  { firstName: 'Olivia', lastName: 'Martin', email: 'olivia.martin@example.com', phone: '343-555-0119', company: '', notes: 'Prefers email over phone.' },
  { firstName: 'Noah', lastName: 'Roy', email: 'noah.roy@example.com', phone: '613-555-0163', company: 'Rideau Labs', notes: '' },
  { firstName: 'Sophia', lastName: 'Chen', email: 'sophia.chen@example.com', phone: '613-555-0137', company: 'Northern Pixel', notes: 'Front-end developer.' },
  { firstName: 'Lucas', lastName: 'Gagnon', email: 'lucas.gagnon@example.com', phone: '819-555-0104', company: '', notes: '' },
  { firstName: 'Ava', lastName: 'Singh', email: 'ava.singh@example.com', phone: '613-555-0191', company: 'Glebe Creative', notes: '' },
  { firstName: 'Ethan', lastName: 'Brown', email: 'ethan.brown@example.com', phone: '343-555-0155', company: 'Capital Code', notes: 'Project manager.' },
  { firstName: 'Mia', lastName: 'Lee', email: 'mia.lee@example.com', phone: '613-555-0126', company: '', notes: '' },
  { firstName: 'Jack', lastName: 'Wilson', email: 'jack.wilson@example.com', phone: '613-555-0184', company: 'Westboro Web', notes: '' }
]

for (const contact of contacts) {
  const docRef = await addDoc(collection(db, 'contacts'), contact)
  console.log(`Added ${contact.firstName} ${contact.lastName} (${docRef.id})`)
}

process.exit(0)
