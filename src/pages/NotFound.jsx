import { Link } from 'react-router-dom'

function NotFound() {
  return (
    <div className="card empty">
      <h2>Page not found</h2>
      <p>The page you are looking for does not exist.</p>
      <Link to="/" className="btn">Back to contacts</Link>
    </div>
  )
}

export default NotFound
