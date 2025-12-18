# CoHost Ticketing - Next.js Ticketing Platform

A modern, full-featured ticketing website built with Next.js 14, React, TypeScript, and Stripe integration. Users can browse events, view event details, and purchase tickets securely through Stripe Checkout.

## ✨ Features

- 🎫 **Event Listings** - Browse available events with beautiful card layouts
- 📋 **Event Details** - View comprehensive event information with images and venue details
- 🎟️ **Multiple Ticket Types** - Support for different ticket tiers (General Admission, VIP, etc.)
- 💳 **Stripe Integration** - Secure payment processing with Stripe Checkout
- 📱 **Responsive Design** - Mobile-friendly interface built with Tailwind CSS
- ⚡ **Next.js 14** - Modern React framework with App Router
- 🔒 **Secure Payments** - PCI-compliant payment processing

## 🚀 Getting Started

### Prerequisites

- Node.js 18+ and npm/yarn
- Stripe account (free test account works)

### Installation

1. **Clone the repository**
   ```bash
   git clone <your-repo-url>
   cd ticketing-nextjs
   ```

2. **Install dependencies**
   ```bash
   npm install
   # or
   yarn install
   ```

3. **Set up environment variables**
   
   Create a `.env.local` file in the root directory:
   ```bash
   cp .env.example .env.local
   ```

   Add your Stripe keys (get them from [Stripe Dashboard](https://dashboard.stripe.com/apikeys)):
   ```env
   STRIPE_SECRET_KEY=sk_test_your_secret_key_here
   NEXT_PUBLIC_STRIPE_PUBLISHABLE_KEY=pk_test_your_publishable_key_here
   NEXT_PUBLIC_APP_URL=http://localhost:3000
   ```

4. **Run the development server**
   ```bash
   npm run dev
   # or
   yarn dev
   ```

5. **Open your browser**
   
   Navigate to [http://localhost:3000](http://localhost:3000)

## 🧪 Testing Payments

Use Stripe's test card numbers:

- **Success:** `4242 4242 4242 4242`
- **Requires authentication:** `4000 0027 6000 3184`
- **Declined:** `4000 0000 0000 0002`

Use any future expiration date, any 3-digit CVC, and any ZIP code.

## 📁 Project Structure

```
ticketing-nextjs/
├── app/                        # Next.js App Router
│   ├── api/
│   │   └── checkout/          # Stripe checkout API route
│   ├── checkout/
│   │   ├── success/           # Success page
│   │   └── cancel/            # Cancel page
│   ├── events/
│   │   └── [id]/              # Dynamic event detail pages
│   ├── layout.tsx             # Root layout
│   ├── page.tsx               # Homepage (events listing)
│   └── globals.css            # Global styles
├── components/                 # React components
│   ├── EventCard.tsx          # Event card component
│   ├── Navigation.tsx         # Navigation bar
│   └── TicketSelector.tsx     # Ticket selection component
├── lib/                       # Utility functions
│   ├── data.ts                # Mock event data
│   └── stripe.ts              # Stripe client setup
├── types/                     # TypeScript type definitions
│   └── index.ts               # Shared types
└── public/                    # Static assets
```

## 🎨 Key Components

### Event Listing (Homepage)
- Displays all available events in a responsive grid
- Shows event images, titles, dates, venues, and starting prices
- Click any event to view full details

### Event Detail Page
- Full event information with hero image
- Detailed description and venue information
- Ticket selection with multiple pricing tiers
- Quantity selectors for each ticket type

### Stripe Checkout
- Secure payment processing
- Automatic redirect to success/cancel pages
- Email confirmation (configured in Stripe Dashboard)

## 🔧 Customization

### Adding New Events

Edit `lib/data.ts` to add or modify events:

```typescript
{
  id: 'unique-id',
  title: 'Event Name',
  description: 'Short description',
  longDescription: 'Detailed description',
  date: '2024-07-15',
  time: '7:00 PM',
  venue: 'Venue Name',
  address: 'Full Address',
  image: 'https://image-url.com/image.jpg',
  category: 'Category',
  tickets: [
    {
      id: 'ticket-id',
      name: 'Ticket Name',
      description: 'Ticket description',
      price: 49.99,
      currency: 'usd',
      available: 100,
      maxPerOrder: 10,
    }
  ]
}
```

### Styling

The project uses Tailwind CSS. Modify `tailwind.config.js` to customize colors and theme:

```javascript
theme: {
  extend: {
    colors: {
      primary: '#6366f1',    // Change primary color
      secondary: '#8b5cf6',  // Change secondary color
    },
  },
}
```

## 🔌 Integration with @cohostvip/cohost-node

The project includes `@cohostvip/cohost-node` as a dependency. To integrate it:

1. Import and initialize the client:
   ```typescript
   import { CohostClient } from '@cohostvip/cohost-node'
   ```

2. Replace mock data in `lib/data.ts` with actual API calls
3. Add authentication flows as needed
4. Implement user session management

## 📦 Building for Production

```bash
npm run build
npm run start
```

## 🚀 Deployment

Deploy easily to Vercel, Netlify, or any platform supporting Next.js:

[![Deploy with Vercel](https://vercel.com/button)](https://vercel.com/new)

Remember to add your environment variables in your deployment platform's settings.

## 🛠️ Technologies Used

- **Next.js 14** - React framework with App Router
- **React 18** - UI library
- **TypeScript** - Type safety
- **Tailwind CSS** - Utility-first CSS
- **Stripe** - Payment processing
- **@cohostvip/cohost-node** - CoHost platform integration

## 📄 License

MIT License - feel free to use this project for your own purposes.

## 🤝 Contributing

Contributions are welcome! Please feel free to submit a Pull Request.

## 📧 Support

For issues and questions, please open an issue on GitHub.

---

Built with ❤️ using Next.js and Stripe

