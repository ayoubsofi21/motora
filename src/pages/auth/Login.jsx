import { useState } from 'react'
import { Link } from 'react-router-dom'
import { CircleAlert, Lock, Mail, Sparkles } from 'lucide-react'
import AuthLayout from './AuthLayout'
import Button from '../../components/ui/Button'
import { Checkbox, Input } from '../../components/ui/Field'
import { useAuth } from '../../context/AuthContext'
import { useToast } from '../../context/ToastContext'
import { useDocumentTitle } from '../../hooks/useDocumentTitle'
import { rules, validate } from '../../lib/validation'

export default function Login() {
  useDocumentTitle('Sign in')
  const { login } = useAuth()
  const toast = useToast()
  const [v, setV] = useState({ email: '', password: '' })
  const [remember, setRemember] = useState(true)
  const [errors, setErrors] = useState({})
  const [formError, setFormError] = useState('')
  const [busy, setBusy] = useState(false)
  const set = (k) => (e) => { setV({ ...v, [k]: e.target.value }); setErrors({ ...errors, [k]: '' }); setFormError('') }

  const submit = async (e) => {
    e.preventDefault()
    const errs = validate(v, { email: [rules.required('Email'), rules.email()], password: [rules.required('Password')] })
    setErrors(errs)
    if (Object.keys(errs).length) return
    setBusy(true)
    try {
      await login(v)
      toast('Welcome back!')
    } catch (err) {
      setFormError(err.message)
      setBusy(false)
    }
  }

  return (
    <AuthLayout title="Welcome back" subtitle="Sign in to bid, save cars and manage your listings." footer={<>New to Motora? <Link to="/register" className="text-ink link-u">Create an account</Link></>}>
      <button type="button" onClick={() => { setV({ email: 'demo@motora.com', password: 'Demo1234' }); setErrors({}); setFormError('') }} className="mb-8 flex w-full items-center gap-4 border-y border-line py-4 text-left transition hover:bg-paper/60">
        <Sparkles className="size-5 shrink-0 text-accent" strokeWidth={1.25} />
        <span className="text-sm"><span className="font-display text-[22px] leading-none">Use the demo account</span><span className="block text-[12.5px] text-ink-2">demo@motora.com · Demo1234</span></span>
      </button>
      {formError && <div role="alert" className="mb-6 flex items-center gap-2.5 border-l-2 border-live bg-live/8 px-4 py-3 text-sm text-live"><CircleAlert className="size-4 shrink-0" /> {formError}</div>}
      <form onSubmit={submit} noValidate className="space-y-4">
        <Input label="Email" type="email" icon={Mail} value={v.email} onChange={set('email')} error={errors.email} autoComplete="email" placeholder="you@email.com" />
        <Input label="Password" type="password" icon={Lock} value={v.password} onChange={set('password')} error={errors.password} autoComplete="current-password" placeholder="••••••••" />
        <div className="flex items-center justify-between">
          <Checkbox label="Remember me" checked={remember} onChange={setRemember} />
          <Link to="/forgot-password" className="text-[13px] link-u">Forgot password?</Link>
        </div>
        <Button type="submit" size="lg" className="w-full" loading={busy}>Sign in</Button>
      </form>
    </AuthLayout>
  )
}
