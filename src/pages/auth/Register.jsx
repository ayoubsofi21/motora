import { useState } from 'react'
import { Link } from 'react-router-dom'
import { CircleAlert, Lock, Mail, User } from 'lucide-react'
import AuthLayout from './AuthLayout'
import Button from '../../components/ui/Button'
import { Checkbox, Input } from '../../components/ui/Field'
import { useAuth } from '../../context/AuthContext'
import { useToast } from '../../context/ToastContext'
import { useDocumentTitle } from '../../hooks/useDocumentTitle'
import { passwordStrength, rules, validate } from '../../lib/validation'
import { cn } from '../../lib/cn'

const LEVELS = ['Too weak', 'Weak', 'Fair', 'Good', 'Strong']
const COLORS = ['bg-line', 'bg-live', 'bg-warn', 'bg-accent-deep', 'bg-success']

export default function Register() {
  useDocumentTitle('Create account')
  const { register } = useAuth()
  const toast = useToast()
  const [v, setV] = useState({ name: '', email: '', password: '', confirm: '', terms: false })
  const [errors, setErrors] = useState({})
  const [formError, setFormError] = useState('')
  const [busy, setBusy] = useState(false)
  const set = (k) => (e) => { setV({ ...v, [k]: e.target.value }); setErrors({ ...errors, [k]: '' }); setFormError('') }
  const strength = passwordStrength(v.password)

  const submit = async (e) => {
    e.preventDefault()
    const errs = validate(v, {
      name: [rules.required('Full name'), rules.minLength(2, 'Name')],
      email: [rules.required('Email'), rules.email()],
      password: [rules.required('Password'), rules.password()],
      confirm: [rules.required('Please confirm your password'), rules.match('password', 'Passwords do not match')],
      terms: [(x) => (x ? '' : 'You must accept the terms to continue')],
    })
    setErrors(errs)
    if (Object.keys(errs).length) return
    setBusy(true)
    try {
      await register({ name: v.name.trim(), email: v.email.trim(), password: v.password })
      toast(`Welcome to Motora, ${v.name.split(' ')[0]}!`)
    } catch (err) {
      setFormError(err.message)
      setBusy(false)
    }
  }

  return (
    <AuthLayout title="Create your account" subtitle="Save cars, place bids and list your own vehicle in minutes." footer={<>Already have an account? <Link to="/login" className="text-ink link-u">Sign in</Link></>}>
      {formError && <div role="alert" className="mb-6 flex items-center gap-2.5 border-l-2 border-live bg-live/8 px-4 py-3 text-sm text-live"><CircleAlert className="size-4 shrink-0" /> {formError}</div>}
      <form onSubmit={submit} noValidate className="space-y-4">
        <Input label="Full name" icon={User} value={v.name} onChange={set('name')} error={errors.name} autoComplete="name" placeholder="Jordan Kim" />
        <Input label="Email" type="email" icon={Mail} value={v.email} onChange={set('email')} error={errors.email} autoComplete="email" placeholder="you@email.com" />
        <div>
          <Input label="Password" type="password" icon={Lock} value={v.password} onChange={set('password')} error={errors.password} autoComplete="new-password" placeholder="At least 8 characters" />
          {v.password && (
            <div className="mt-2 flex items-center gap-3">
              <div className="flex flex-1 gap-1">{[1, 2, 3, 4].map((i) => <span key={i} className={cn('h-1 flex-1 rounded-full transition-colors', i <= strength ? COLORS[strength] : 'bg-line')} />)}</div>
              <span className="text-[12px] font-medium text-muted">{LEVELS[strength]}</span>
            </div>
          )}
        </div>
        <Input label="Confirm password" type="password" icon={Lock} value={v.confirm} onChange={set('confirm')} error={errors.confirm} autoComplete="new-password" />
        <div>
          <Checkbox checked={v.terms} onChange={(x) => { setV({ ...v, terms: x }); setErrors({ ...errors, terms: '' }) }} label={<>I agree to the <Link to="/about" className="font-semibold underline">Terms</Link> and <Link to="/about" className="font-semibold underline">Privacy Policy</Link></>} />
          {errors.terms && <p className="mt-1.5 text-[12.5px] font-medium text-live">{errors.terms}</p>}
        </div>
        <Button type="submit" size="lg" className="w-full" loading={busy}>Create account</Button>
      </form>
    </AuthLayout>
  )
}
