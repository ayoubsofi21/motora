import { useEffect } from 'react'

export function useDocumentTitle(title) {
  useEffect(() => {
    document.title = title ? `${title} · Motora` : 'Motora — Car Marketplace & Live Auctions'
  }, [title])
}
