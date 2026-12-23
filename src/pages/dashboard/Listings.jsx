import { useState } from 'react'
import { Link } from 'react-router-dom'
import { CarFront, Eye, Pause, Play, Plus, Trash2, BadgeCheck } from 'lucide-react'
import Button from '../../components/ui/Button'
import Modal from '../../components/ui/Modal'
import { Badge, EmptyState } from '../../components/ui/Feedback'
import { DashHeader } from '../../components/dashboard/DashboardLayout'
import { useAuth } from '../../context/AuthContext'
import { useToast } from '../../context/ToastContext'
import { useDocumentTitle } from '../../hooks/useDocumentTitle'
import { deleteListing, getUserListings, updateListingStatus } from '../../services/api'
import { carTitle, formatDate, formatMileage, formatPrice } from '../../lib/format'

const TONE = { active: 'success', paused: 'warn', sold: 'dark' }

