import { useState } from 'react'
import { LogOut } from 'lucide-react'
import { useNavigate } from 'react-router-dom'
import Button from '../../components/ui/Button'
import { Avatar } from '../../components/ui/Feedback'
import { Checkbox, Input, Textarea } from '../../components/ui/Field'
import { DashHeader } from '../../components/dashboard/DashboardLayout'
import { initials } from '../../components/layout/Navbar'
import { useAuth } from '../../context/AuthContext'
import { useToast } from '../../context/ToastContext'
import { useDocumentTitle } from '../../hooks/useDocumentTitle'
import { storage } from '../../services/storage'
import { rules, validate } from '../../lib/validation'

export default function Profile() {
  useDocumentTitle('Profile & settings')
  const { user, updateProfile, logout } = useAuth()
  const toast = useToast()
  const navigate = useNavigate()
  const [v, setV] = useState({ name: user.name, email: user.email, phone: user.phone || '', location: user.location || '', bio: user.bio || '' })
  const [errors, setErrors] = useState({})
  const [busy, setBusy] = useState(false)
  const [pw, setPw] = useState({ current: '', next: '' })
  const [pwErrors, setPwErrors] = useState({})
  const [prefs, setPrefs] = useState(() => storage.get('prefs', { outbid: true, priceDrops: true, newsletter: false }))
  const dirty = Object.keys(v).some((k) => v[k] !== (user[k] || ''))
  const set = (k) => (e) => { setV({ ...v, [k]: e.target.value }); setErrors({ ...errors, [k]: '' }) }

  const save = async (e) => {
    e.preventDefault()
    const errs = validate(v, { name: [rules.required('Name'), rules.minLength(2, 'Name')], email: [rules.required('Email'), rules.email()], phone: [rules.phone()], bio: [(x) => (x.length > 280 ? 'Keep your bio under 280 characters' : '')] })
    setErrors(errs)
    if (Object.keys(errs).length) return
    setBusy(true)
    await updateProfile(v)
    setBusy(false)
    toast('Profile updated')
  }

  const changePw = (e) => {
    e.preventDefault()
    const errs = validate(pw, { current: [rules.required('Current password')], next: [rules.required('New password'), rules.password()] })
    setPwErrors(errs)
    if (Object.keys(errs).length) return
    setPw({ current: '', next: '' })
    toast('Password updated')
  }

  const setPref = (k, val) => { const p = { ...prefs, [k]: val }; setPrefs(p); storage.set('prefs', p); toast('Notification preferences saved') }

  return (
    <div>
      <DashHeader title="Profile & settings" description="Manage your personal details, security and notifications." />
      <div className="space-y-16">
        <form onSubmit={save} noValidate className="border-t border-ink/80 pt-6">
          <div className="flex items-center gap-4">
            <Avatar initials={initials(v.name || user.name)} size="lg" />
            <div><p className="font-display text-[30px] leading-none">{v.name || user.name}</p><p className="mt-1 text-sm text-muted">{v.email}</p></div>
          </div>
          <div className="mt-8 grid gap-4 sm:grid-cols-2">
            <Input label="Full name" value={v.name} onChange={set('name')} error={errors.name} autoComplete="name" />
            <Input label="Email" type="email" value={v.email} onChange={set('email')} error={errors.email} autoComplete="email" />
            <Input label="Phone" optional value={v.phone} onChange={set('phone')} error={errors.phone} autoComplete="tel" placeholder="+1 (555) 000-0000" />
            <Input label="City" optional value={v.location} onChange={set('location')} placeholder="San Francisco, CA" />
            <Textarea label="Bio" optional className="sm:col-span-2" value={v.bio} onChange={set('bio')} error={errors.bio} hint={`${v.bio.length}/280 — shown to buyers on your listings`} />
          </div>
          <div className="mt-6 flex justify-end gap-3">
            <Button variant="ghost" disabled={!dirty || busy} onClick={() => { setV({ name: user.name, email: user.email, phone: user.phone || '', location: user.location || '', bio: user.bio || '' }); setErrors({}) }}>Discard</Button>
            <Button type="submit" disabled={!dirty} loading={busy}>Save changes</Button>
          </div>
        </form>

        <div className="grid gap-16 xl:grid-cols-2 xl:gap-10">
          <form onSubmit={changePw} noValidate className="border-t border-ink/80 pt-6">
            <h2 className="font-display text-[30px] leading-none">Password</h2>
            <div className="mt-5 space-y-4">
              <Input label="Current password" type="password" value={pw.current} onChange={(e) => { setPw({ ...pw, current: e.target.value }); setPwErrors({}) }} error={pwErrors.current} autoComplete="current-password" />
              <Input label="New password" type="password" value={pw.next} onChange={(e) => { setPw({ ...pw, next: e.target.value }); setPwErrors({}) }} error={pwErrors.next} hint="8+ characters with an uppercase letter and a number" autoComplete="new-password" />
            </div>
            <Button type="submit" variant="outline" className="mt-6">Update password</Button>
          </form>

          <div className="border-t border-ink/80 pt-6">
            <h2 className="font-display text-[30px] leading-none">Notifications</h2>
            <div className="mt-5 space-y-4">
              <Checkbox checked={prefs.outbid} onChange={(x) => setPref('outbid', x)} label="Outbid alerts" description="Email and push when someone outbids you" />
              <Checkbox checked={prefs.priceDrops} onChange={(x) => setPref('priceDrops', x)} label="Price drops on saved cars" description="Know when a favorite gets cheaper" />
              <Checkbox checked={prefs.newsletter} onChange={(x) => setPref('newsletter', x)} label="Weekly drop newsletter" description="New arrivals and featured auctions every Friday" />
            </div>
            <div className="mt-8 border-t border-line pt-6">
              <Button variant="link" className="text-live" onClick={() => { logout(); toast('Signed out', 'info'); navigate('/') }}><LogOut className="size-4" /> Sign out of Motora</Button>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
