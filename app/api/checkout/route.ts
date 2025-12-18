import { NextRequest, NextResponse } from 'next/server'
import { stripe } from '@/lib/stripe'
import { CheckoutData } from '@/types'

export async function POST(request: NextRequest) {
  try {
    const body: CheckoutData = await request.json()
    const { eventTitle, ticketName, quantity, price } = body

    // Get the base URL for redirects
    const baseUrl = process.env.NEXT_PUBLIC_APP_URL || 'http://localhost:3000'

    // Create Stripe checkout session
    const session = await stripe.checkout.sessions.create({
      payment_method_types: ['card'],
      line_items: [
        {
          price_data: {
            currency: 'usd',
            product_data: {
              name: `${eventTitle} - ${ticketName}`,
              description: `${quantity} ticket(s) for ${eventTitle}`,
            },
            unit_amount: Math.round(price * 100), // Convert to cents
          },
          quantity,
        },
      ],
      mode: 'payment',
      success_url: `${baseUrl}/checkout/success?session_id={CHECKOUT_SESSION_ID}`,
      cancel_url: `${baseUrl}/checkout/cancel`,
      metadata: {
        eventTitle,
        ticketName,
        quantity: quantity.toString(),
      },
    })

    return NextResponse.json({ sessionId: session.id })
  } catch (error) {
    console.error('Stripe checkout error:', error)
    return NextResponse.json(
      { error: 'Failed to create checkout session' },
      { status: 500 }
    )
  }
}

