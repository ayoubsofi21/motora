import Button from '../components/ui/Button'
import { useDocumentTitle } from '../hooks/useDocumentTitle'

export default function NotFound() {
  useDocumentTitle('Page not found')
  return (
    <div className="container-x grid grid-cols-1 gap-10 pt-16 lg:grid-cols-12 lg:items-end">
      <p className="display text-[160px] text-line sm:text-[260px] lg:col-span-7">404</p>
      <div className="pb-8 lg:col-span-5">
        <h1 className="display text-[56px]">Wrong turn.</h1>
        <p className="mt-4 max-w-sm text-[15px] text-muted">This page doesn't exist or has moved. Let's get you back on the road.</p>
        <div className="mt-8 flex flex-wrap gap-3">
          <Button to="/">Back home</Button>
          <Button to="/cars" variant="outline">Browse the collection</Button>
        </div>
      </div>
    </div>
  )
}
