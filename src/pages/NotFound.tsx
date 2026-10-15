import { Link } from 'react-router-dom'
import { Button, Logo } from '../components/ui'

export default function NotFound() {
  return (
    <div className="flex min-h-screen flex-col items-center justify-center px-6 text-center">
      <Logo className="h-10 w-10" />
      <h1 className="mt-6 text-4xl font-extrabold tracking-tight">Page not found</h1>
      <p className="mt-3 max-w-md leading-relaxed text-stone-500">
        That page doesn't exist. Your plan and answers are still safe in this browser.
      </p>
      <div className="mt-8">
        <Link to="/">
          <Button>Back to safety</Button>
        </Link>
      </div>
    </div>
  )
}
