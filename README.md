# Restaurant Logger 🍽️

A Letterboxd-inspired web application for rating, logging, and reviewing restaurants.

## Features

- 🔍 **Search Restaurants** - Find restaurants using Google Places API
- ⭐ **Rate & Review** - Rate restaurants (1-5 stars) and write detailed reviews
- 📅 **Log Visits** - Keep a diary of restaurant visits with dates and notes
- 📋 **Create Lists** - Organize restaurants into custom lists (e.g., "Favorite Pizza Places")
- 👥 **Social Features** - Follow other users and see their restaurant activity
- 🏠 **Activity Feed** - Discover new restaurants through your social feed

## Tech Stack

- **Framework**: Next.js 14+ (App Router)
- **Language**: TypeScript
- **Styling**: Tailwind CSS + shadcn/ui
- **Database**: PostgreSQL with Prisma ORM
- **Authentication**: NextAuth.js v5 (Google & GitHub OAuth)
- **External API**: Google Places API

## Getting Started

### Prerequisites

- Node.js 18+ 
- npm or pnpm
- PostgreSQL database (Supabase or Neon recommended)

### Installation

1. Clone the repository:
```bash
git clone <your-repo-url>
cd restaurant-logger
```

2. Install dependencies:
```bash
npm install
```

3. Set up environment variables:
```bash
cp .env.example .env.local
```

Update `.env.local` with your credentials:
- `DATABASE_URL` - PostgreSQL connection string
- `NEXTAUTH_SECRET` - Generate with `openssl rand -base64 32`
- `GOOGLE_CLIENT_ID` & `GOOGLE_CLIENT_SECRET` - From Google Cloud Console
- `GITHUB_CLIENT_ID` & `GITHUB_CLIENT_SECRET` - From GitHub OAuth App
- `GOOGLE_PLACES_API_KEY` - From Google Cloud Console

4. Set up the database:
```bash
# Generate Prisma Client
npm run db:generate

# Push schema to database
npm run db:push
```

5. Run the development server:
```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

## Project Structure

```
restaurant-logger/
├── app/                    # Next.js App Router
│   ├── (auth)/            # Authentication routes
│   ├── (main)/            # Main application routes
│   ├── api/               # API routes
│   ├── actions/           # Server actions
│   ├── components/        # React components
│   ├── lib/               # Utility functions
│   └── types/             # TypeScript types
├── prisma/                # Prisma schema and migrations
└── public/                # Static assets
```

## Development

- `npm run dev` - Start development server
- `npm run build` - Build for production
- `npm run start` - Start production server
- `npm run lint` - Run ESLint
- `npm run db:studio` - Open Prisma Studio

## Database

This project uses Prisma as the ORM. To modify the database schema:

1. Edit `prisma/schema.prisma`
2. Run `npm run db:migrate` to create a migration
3. Run `npm run db:generate` to regenerate Prisma Client

## License

MIT
