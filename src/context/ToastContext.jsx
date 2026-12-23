import { createContext, useCallback, useContext, useState } from 'react'
import { CircleCheck, CircleAlert, Info, X } from 'lucide-react'

const ToastContext = createContext(null)
const ICONS = { success: CircleCheck, error: CircleAlert, info: Info }

