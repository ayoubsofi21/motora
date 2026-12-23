import { useState } from 'react'
import { Link } from 'react-router-dom'
import { Package } from 'lucide-react'
import Button from '../../components/ui/Button'
import Modal from '../../components/ui/Modal'
import { Badge, EmptyState } from '../../components/ui/Feedback'
import { Tabs } from '../../components/ui/Misc'
import { DashHeader } from '../../components/dashboard/DashboardLayout'
import { useStore } from '../../context/StoreContext'
import { useToast } from '../../context/ToastContext'
import { useDocumentTitle } from '../../hooks/useDocumentTitle'
import { formatDate, formatPrice } from '../../lib/format'

export function OrderStatus({ status }) {
  const tone = { Processing: 'warn', Pending: 'neutral', Confirmed: 'success', Cancelled: 'danger' }[status] || 'neutral'
  return <Badge tone={tone}>{status}</Badge>
}

