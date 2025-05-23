'use client'

import React, { useState } from 'react'


type Props = {
    id: string
}

const SyncWithStripeButton = (props: Props) => {
  const productId = props.id

  const [loading, setLoading] = useState(false)
  const [result, setResult] = useState<string | null>(null)

  const handleSync = async () => {
    setLoading(true)
    setResult(null)
    try {
      // Вызов кастомного endpoint для синхронизации
      const res = await fetch(`/api/sync-stripe-product?id=${productId}`, {
        method: 'POST',
      })
      const data = await res.json()
      setResult(data.message || 'Синхронизация завершена')
    } catch (e) {
      setResult('Ошибка синхронизации')
    }
    setLoading(false)
  }

  if (!productId) return null

  return (
    <div style={{ marginBottom: 16 }}>
      <button type="button" onClick={handleSync} disabled={loading}>
        {loading ? 'Синхронизация...' : 'Синхронизировать с Stripe'}
      </button>
      {result && <div>{result}</div>}
    </div>
  )
}

export default SyncWithStripeButton
