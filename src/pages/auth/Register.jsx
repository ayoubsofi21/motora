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

