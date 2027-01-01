import { Link } from 'react-router-dom'
export function NotFound() {
  return (
    <div className="text-center py-24">
      <h2 className="mb-5">Data unavailable</h2>
      <Link className="primary" to="/">
        Back to India
      </Link>
    </div>
  )
}
