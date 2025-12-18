import Image from 'next/image'
import Link from 'next/link'
import { Event } from '@/types'

interface EventCardProps {
  event: Event
}

export default function EventCard({ event }: EventCardProps) {
  const minPrice = Math.min(...event.tickets.map(t => t.price))
  const eventDate = new Date(event.date)
  const formattedDate = eventDate.toLocaleDateString('en-US', {
    weekday: 'short',
    year: 'numeric',
    month: 'short',
    day: 'numeric'
  })

  return (
    <Link href={`/events/${event.id}`}>
      <div className="bg-white rounded-lg shadow-md overflow-hidden hover:shadow-xl transition-shadow duration-300 cursor-pointer h-full flex flex-col">
        <div className="relative h-48 w-full">
          <Image
            src={event.image}
            alt={event.title}
            fill
            className="object-cover"
          />
          <div className="absolute top-3 right-3 bg-white px-3 py-1 rounded-full text-sm font-semibold text-gray-700">
            {event.category}
          </div>
        </div>
        
        <div className="p-5 flex flex-col flex-grow">
          <h3 className="text-xl font-bold text-gray-900 mb-2 line-clamp-2">
            {event.title}
          </h3>
          
          <p className="text-gray-600 text-sm mb-4 line-clamp-2 flex-grow">
            {event.description}
          </p>
          
          <div className="space-y-2 text-sm text-gray-700">
            <div className="flex items-center">
              <span className="mr-2">📅</span>
              <span>{formattedDate} at {event.time}</span>
            </div>
            <div className="flex items-center">
              <span className="mr-2">📍</span>
              <span className="line-clamp-1">{event.venue}</span>
            </div>
          </div>

          <div className="mt-4 pt-4 border-t border-gray-200 flex justify-between items-center">
            <div>
              <span className="text-sm text-gray-500">From</span>
              <p className="text-2xl font-bold text-primary">
                ${minPrice.toFixed(2)}
              </p>
            </div>
            <button className="bg-primary text-white px-6 py-2 rounded-lg hover:bg-secondary transition-colors font-medium">
              View Details
            </button>
          </div>
        </div>
      </div>
    </Link>
  )
}

