import { useState } from 'react'
import { useSearchParams } from 'react-router-dom'
import { CircleCheck } from 'lucide-react'
import Button from '../components/ui/Button'
import { Input, Select, Textarea } from '../components/ui/Field'
import { useAuth } from '../context/AuthContext'
import { useToast } from '../context/ToastContext'
import { useDocumentTitle } from '../hooks/useDocumentTitle'
import { submitContact } from '../services/api'
import { rules, validate } from '../lib/validation'
import { img, SCENES } from '../data/images'

const TOPICS = [
  { value: 'buying', label: 'Buying a car' },
  { value: 'selling', label: 'Selling my car' },
  { value: 'auction', label: 'Consigning to auction' },
  { value: 'dealer', label: 'Dealer partnerships' },
  { value: 'support', label: 'Account & support' },
  { value: 'careers', label: 'Careers' },
]

