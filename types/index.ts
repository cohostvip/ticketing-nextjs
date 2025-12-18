export interface Ticket {
  id: string;
  name: string;
  description: string;
  price: number;
  currency: string;
  available: number;
  maxPerOrder: number;
}

export interface Event {
  id: string;
  title: string;
  description: string;
  longDescription: string;
  date: string;
  time: string;
  venue: string;
  address: string;
  image: string;
  category: string;
  tickets: Ticket[];
}

export interface CheckoutData {
  eventId: string;
  eventTitle: string;
  ticketId: string;
  ticketName: string;
  quantity: number;
  price: number;
}

