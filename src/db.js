import { initializeApp } from 'firebase/app'
import { getFirestore } from 'firebase/firestore'

const firebaseConfig = {
  apiKey: 'AIzaSyCi4Ev2o8jI54o1TbThfnJBqqAlpIKzu08',
  authDomain: 'mtm6404-contact-book-3b5f3.firebaseapp.com',
  projectId: 'mtm6404-contact-book-3b5f3',
  storageBucket: 'mtm6404-contact-book-3b5f3.firebasestorage.app',
  messagingSenderId: '608428042081',
  appId: '1:608428042081:web:4c35c040325c5f61e4c720'
}

const app = initializeApp(firebaseConfig)
const db = getFirestore(app)

export default db
