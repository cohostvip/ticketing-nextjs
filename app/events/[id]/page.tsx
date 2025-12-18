import Image from 'next/image'
import { notFound } from 'next/navigation'
import { getEventById } from '@/lib/data'
import TicketSelector from '@/components/TicketSelector'

interface PageProps {
  params: {
    id: string
  }
}

export default function EventPage({ params }: PageProps) {
  const event = getEventById(params.id)

  if (!event) {
    notFound()
  }

  const eventDate = new Date(event.date)
  const formattedDate = eventDate.toLocaleDateString('en-US', {
    weekday: 'long',
    year: 'numeric',
    month: 'long',
    day: 'numeric'
  })

  return (
    <div className="bg-gray-50 min-h-screen">
      {/* Hero Image */}
      <div className="relative h-96 w-full">
        <Image
          src={event.image}
          alt={event.title}
          fill
          className="object-cover"
          priority
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/70 to-transparent" />
        <div className="absolute bottom-0 left-0 right-0 p-8">
          <div className="max-w-7xl mx-auto">
            <span className="inline-block bg-white px-3 py-1 rounded-full text-sm font-semibold text-gray-700 mb-3">
              {event.category}
            </span>
            <h1 className="text-4xl md:text-5xl font-bold text-white mb-2">
              {event.title}
            </h1>
          </div>
        </div>
      </div>

      {/* Event Details */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Left Column - Event Info */}
          <div className="lg:col-span-2">
            <div className="bg-white rounded-lg shadow-md p-6 mb-6">
              <h2 className="text-2xl font-bold text-gray-900 mb-4">
                About This Event
              </h2>
              <p className="text-gray-700 leading-relaxed mb-6">
                {event.longDescription}
              </p>

              <div className="border-t pt-6 space-y-4">
                <h3 className="text-xl font-bold text-gray-900 mb-4">
                  Event Details
                </h3>
                
                <div className="flex items-start">
                  <span className="text-2xl mr-3">📅</span>
                  <div>
                    <p className="font-semibold text-gray-900">Date & Time</p>
                    <p className="text-gray-600">{formattedDate}</p>
                    <p className="text-gray-600">{event.time}</p>
                  </div>
                </div>

                <div className="flex items-start">
                  <span className="text-2xl mr-3">📍</span>
                  <div>
                    <p className="font-semibold text-gray-900">Location</p>
                    <p className="text-gray-600">{event.venue}</p>
                    <p className="text-gray-600">{event.address}</p>
                  </div>
                </div>
              </div>
            </div>

            {/* Additional Info */}
            <div className="bg-blue-50 rounded-lg p-6 border border-blue-200">
              <h3 className="font-bold text-blue-900 mb-2">📋 Important Information</h3>
              <ul className="text-blue-800 text-sm space-y-1">
                <li>• Tickets are non-refundable</li>
                <li>• Please arrive 30 minutes before the event starts</li>
                <li>• Valid ID required for entry</li>
                <li>• You will receive tickets via email after purchase</li>
              </ul>
            </div>
          </div>

          {/* Right Column - Ticket Selection */}
          <div className="lg:col-span-1">
            <div className="bg-white rounded-lg shadow-md p-6 sticky top-20">
              <h2 className="text-2xl font-bold text-gray-900 mb-6">
                Select Tickets
              </h2>
              <TicketSelector event={event} />
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

