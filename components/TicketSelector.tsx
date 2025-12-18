'use client'

import { useState } from 'react'
import { Event, Ticket } from '@/types'
import { loadStripe } from '@stripe/stripe-js'

const stripePromise = loadStripe(process.env.NEXT_PUBLIC_STRIPE_PUBLISHABLE_KEY!)

interface TicketSelectorProps {
  event: Event
}

export default function TicketSelector({ event }: TicketSelectorProps) {
  const [quantities, setQuantities] = useState<{ [key: string]: number }>({})
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState<string | null>(null)

  const handleQuantityChange = (ticketId: string, quantity: number) => {
    setQuantities(prev => ({
      ...prev,
      [ticketId]: quantity
    }))
    setError(null)
  }

  const handlePurchase = async (ticket: Ticket) => {
    const quantity = quantities[ticket.id] || 1
    
    if (quantity < 1 || quantity > ticket.maxPerOrder) {
      setError(`Please select between 1 and ${ticket.maxPerOrder} tickets`)
      return
    }

    setLoading(true)
    setError(null)

    try {
      // Create checkout session
      const response = await fetch('/api/checkout', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          eventId: event.id,
          eventTitle: event.title,
          ticketId: ticket.id,
          ticketName: ticket.name,
          quantity,
          price: ticket.price,
        }),
      })

      if (!response.ok) {
        throw new Error('Failed to create checkout session')
      }

      const { sessionId } = await response.json()
      
      // Redirect to Stripe Checkout
      const stripe = await stripePromise
      if (stripe) {
        const { error } = await stripe.redirectToCheckout({ sessionId })
        if (error) {
          throw error
        }
      }
    } catch (err) {
      setError('Something went wrong. Please try again.')
      console.error(err)
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="space-y-4">
      {event.tickets.map((ticket) => (
        <div key={ticket.id} className="border border-gray-200 rounded-lg p-4 hover:border-primary transition-colors">
          <div className="flex justify-between items-start mb-2">
            <div className="flex-1">
              <h3 className="font-bold text-lg text-gray-900">{ticket.name}</h3>
              <p className="text-sm text-gray-600 mt-1">{ticket.description}</p>
            </div>
            <div className="text-right ml-4">
              <p className="text-2xl font-bold text-primary">
                ${ticket.price.toFixed(2)}
              </p>
              <p className="text-xs text-gray-500">per ticket</p>
            </div>
          </div>

          <div className="mt-4 flex items-center justify-between">
            <div className="flex items-center space-x-2">
              <label htmlFor={`qty-${ticket.id}`} className="text-sm text-gray-700">
                Quantity:
              </label>
              <select
                id={`qty-${ticket.id}`}
                value={quantities[ticket.id] || 1}
                onChange={(e) => handleQuantityChange(ticket.id, parseInt(e.target.value))}
                className="border border-gray-300 rounded px-3 py-1 text-sm focus:outline-none focus:ring-2 focus:ring-primary"
                disabled={loading}
              >
                {Array.from({ length: Math.min(ticket.maxPerOrder, 10) }, (_, i) => i + 1).map(num => (
                  <option key={num} value={num}>
                    {num}
                  </option>
                ))}
              </select>
            </div>

            <button
              onClick={() => handlePurchase(ticket)}
              disabled={loading || ticket.available === 0}
              className="bg-primary text-white px-6 py-2 rounded-lg hover:bg-secondary transition-colors font-medium disabled:bg-gray-400 disabled:cursor-not-allowed text-sm"
            >
              {loading ? 'Processing...' : ticket.available === 0 ? 'Sold Out' : 'Purchase'}
            </button>
          </div>

          <p className="text-xs text-gray-500 mt-2">
            {ticket.available > 0 ? `${ticket.available} tickets available` : 'No tickets available'}
            {ticket.maxPerOrder && ` • Max ${ticket.maxPerOrder} per order`}
          </p>
        </div>
      ))}

      {error && (
        <div className="bg-red-50 border border-red-200 text-red-700 px-4 py-3 rounded-lg text-sm">
          {error}
        </div>
      )}

      <div className="mt-6 text-center">
        <p className="text-xs text-gray-500">
          🔒 Secure checkout powered by Stripe
        </p>
      </div>
    </div>
  )
}

