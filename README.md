# Lorem Picsum Gallery

A beautiful, responsive photo gallery app built with **Next.js 14 App Router** and **TypeScript**. This app showcases images from the [Lorem Picsum API](https://picsum.photos/) with infinite scroll functionality.

## Features

- 📸 **Responsive Photo Grid** - Adapts seamlessly from mobile to desktop
- ♾️ **Infinite Scroll** - Automatically loads more photos as you scroll
- 🖼️ **Detail Pages** - Click any photo to view full details
- ⚡ **Server-Side API Routes** - Avoids CORS issues by fetching from the server
- 🎨 **Tailwind CSS** - Modern, responsive styling
- 🔄 **Loading & Error States** - Proper handling of all states
- 🌐 **Next.js Routing** - Clean URL structure with `/photos` and `/photos/[id]`

## Tech Stack

- **Next.js 14** (App Router)
- **TypeScript**
- **Tailwind CSS v4**
- **React 19**
- **Lorem Picsum API**

## Project Structure

```
ia05-photo-gallery/
├── app/
│   ├── api/
│   │   └── photos/
│   │       ├── route.ts           # GET /api/photos (list)
│   │       └── [id]/route.ts      # GET /api/photos/:id (single photo)
│   ├── photos/
│   │   ├── page.tsx               # Photo gallery with infinite scroll
│   │   └── [id]/page.tsx          # Photo detail page
│   ├── layout.tsx
│   ├── page.tsx
│   └── globals.css
├── src/
│   ├── components/
│   │   ├── photos/
│   │   │   ├── PhotoCard.tsx      # Individual photo card
│   │   │   └── PhotoGrid.tsx      # Responsive grid layout
│   │   └── ui/
│   │       ├── Spinner.tsx        # Loading spinner
│   │       ├── ErrorMessage.tsx   # Error display
│   │       └── EndOfList.tsx      # End of list indicator
│   ├── lib/
│   │   └── picsum.ts              # Helper functions for API calls
│   └── types/
│       └── picsum.ts              # TypeScript interfaces
└── ...config files
```

## Getting Started

### Prerequisites

- Node.js 18+ installed
- npm, yarn, pnpm, or bun package manager

### Installation

1. Clone the repository:

   ```bash
   git clone <repository-url>
   cd ia05-photo-gallery
   ```

2. Install dependencies:

   ```bash
   npm install
   # or
   yarn install
   # or
   pnpm install
   ```

3. Run the development server:

   ```bash
   npm run dev
   # or
   yarn dev
   # or
   pnpm dev
   ```

4. Open your browser and navigate to:
   - **Main Gallery**: [http://localhost:3000/photos](http://localhost:3000/photos)
   - Home Page: [http://localhost:3000](http://localhost:3000)

### Build for Production

```bash
npm run build
npm start
```

## Usage

### Photo Gallery (`/photos`)

- Displays a responsive grid of photos
- Automatically loads more photos as you scroll down
- Shows loading spinner while fetching
- Displays error messages with retry option
- Indicates when you've reached the end of the gallery

### Photo Detail (`/photos/[id]`)

- Shows full-size image
- Displays photo metadata:
  - Author name
  - Original dimensions
  - Placeholder description
- Provides download link for full-size image
- Back button to return to gallery

## API Routes

### GET `/api/photos`

Fetches a list of photos from Lorem Picsum.

**Query Parameters:**

- `page` (default: 1) - Page number
- `limit` (default: 20) - Number of photos per page

**Response:**

```json
{
  "photos": [
    {
      "id": "0",
      "author": "Alejandro Escamilla",
      "width": 5000,
      "height": 3333,
      "url": "https://unsplash.com/...",
      "download_url": "https://picsum.photos/..."
    }
  ]
}
```

### GET `/api/photos/[id]`

Fetches details for a single photo.

**Response:**

```json
{
  "photo": {
    "id": "0",
    "author": "Alejandro Escamilla",
    "width": 5000,
    "height": 3333,
    "url": "https://unsplash.com/...",
    "download_url": "https://picsum.photos/..."
  }
}
```

## Deployment

### Deploy to Vercel

The easiest way to deploy this Next.js app is using [Vercel](https://vercel.com):

1. Push your code to GitHub
2. Import your repository on [Vercel](https://vercel.com/new)
3. Vercel will automatically detect Next.js and configure the build settings
4. Click "Deploy"

Your app will be live in minutes!

### Deploy to Other Platforms

This app can be deployed to any platform that supports Next.js:

- **Netlify**
- **AWS Amplify**
- **Railway**
- **Render**

Refer to the [Next.js deployment documentation](https://nextjs.org/docs/app/building-your-application/deploying) for platform-specific instructions.

## Key Features Explained

### Infinite Scroll

The gallery uses the **Intersection Observer API** to detect when the user scrolls near the bottom of the page. When triggered, it automatically fetches the next page of photos.

### Server-Side Fetching

To avoid CORS issues with the Lorem Picsum API, all external API calls are made through Next.js API routes (server-side). Client components then fetch from these internal API routes.

### Responsive Design

The photo grid uses Tailwind CSS responsive classes:

- **Mobile**: 1 column
- **Small (sm)**: 2 columns
- **Medium (md)**: 3 columns
- **Large (lg)**: 4 columns

### Image Optimization

Next.js `Image` component is used throughout for automatic:

- Image optimization
- Lazy loading
- Responsive sizing
- Format optimization (WebP when supported)

## Learn More

- [Next.js Documentation](https://nextjs.org/docs)
- [Lorem Picsum API](https://picsum.photos/)
- [Tailwind CSS](https://tailwindcss.com/)
- [TypeScript](https://www.typescriptlang.org/)

## License

This project is open source and available under the [MIT License](LICENSE).
