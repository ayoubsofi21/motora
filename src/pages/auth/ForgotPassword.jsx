import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import { ArrowLeft, Mail, MailCheck } from 'lucide-react'
import AuthLayout from './AuthLayout'
import Button from '../../components/ui/Button'
import { Input } from '../../components/ui/Field'
import { useToast } from '../../context/ToastContext'
import { useDocumentTitle } from '../../hooks/useDocumentTitle'
import { requestPasswordReset } from '../../services/api'
import { rules, validate } from '../../lib/validation'

export default function ForgotPassword() {
  useDocumentTitle('Reset password')
  const toast = useToast()
  const [email, setEmail] = useState('')
  const [error, setError] = useState('')
  const [busy, setBusy] = useState(false)
  const [sent, setSent] = useState(false)
  const [cooldown, setCooldown] = useState(0)

  useEffect(() => {
    if (!cooldown) return
    const t = setTimeout(() => setCooldown((c) => c - 1), 1000)
    return () => clearTimeout(t)
  }, [cooldown])

  const send = async (e) => {
    e?.preventDefault()
    const errs = validate({ email }, { email: [rules.required('Email'), rules.email()] })
    if (errs.email) return setError(errs.email)
    setBusy(true)
    await requestPasswordReset(email)
    setBusy(false)
    setSent(true)
    setCooldown(30)
    if (sent) toast('Reset link sent again')
  }

  const back = <Link to="/login" className="inline-flex items-center gap-1.5 text-ink link-u"><ArrowLeft className="size-4" /> Back to sign in</Link>

  if (sent)
    return (
      <AuthLayout title="Check your inbox" footer={back}>
        <div className="border-y border-line py-8">
          <MailCheck className="size-7 text-accent" strokeWidth={1.25} />
          <p className="mt-5 text-[15px] leading-relaxed text-ink-2">If an account exists for <span className="font-semibold">{email}</span>, you'll receive a link to reset your password within a few minutes.</p>
          <Button variant="outline" className="mt-6 w-full" onClick={send} disabled={cooldown > 0} loading={busy}>{cooldown > 0 ? `Resend in ${cooldown}s` : 'Resend email'}</Button>
          <button onClick={() => { setSent(false); setCooldown(0) }} className="mt-4 block text-[13px] text-muted link-u">Use a different email</button>
        </div>
      </AuthLayout>
    )

  return (
    <AuthLayout title="Forgot your password?" subtitle="Enter the email you signed up with and we'll send you a reset link." footer={back}>
      <form onSubmit={send} noValidate className="space-y-4">
        <Input label="Email" type="email" icon={Mail} value={email} onChange={(e) => { setEmail(e.target.value); setError('') }} error={error} autoComplete="email" placeholder="you@email.com" />
        <Button type="submit" size="lg" className="w-full" loading={busy}>Send reset link</Button>
      </form>
    </AuthLayout>
  )
}
