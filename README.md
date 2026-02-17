# AQUARIUM e.V. Website

Event calendar and information website for Aquarium e.V. cultural venue in Leipzig.

## Setup

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000)

## Updating Events

Events are managed via Google Sheets:

- Event data is pulled from a shared Google Sheet
- Changes to the sheet appear on the website automatically
- Make sure poster images in Google Drive are set to "Anyone with the link can view"

## Deployment

Add these environment variables in your hosting platform's settings:

- `GOOGLE_SHEET_ID` → Your sheet ID
- `GOOGLE_SHEET_GID` → Your GID

```bash
npm run build
```

Deploy to Vercel or any Next.js hosting platform.

## Tech Stack

- Next.js 16.1
- TypeScript
- Tailwind CSS
- Three.js (animated background with custom vertex shader)
- Framer Motion (animations)
- AI (utilized for code assistance)

## Project Structure

```
app/                          # Main application routes and global configurations
├── api/                      # Backend API endpoints
│   └── events/               # Handles event-related data operations
├── datenschutz/              # Privacy Policy page
├── impressum/                # Imprint (Legal Notice) page
├── test/                     # Development/testing routes or examples
├── globals.css               # Global stylesheets
├── layout.tsx                # Defines the main application layout
└── page.tsx                  # The main entry page for the application

components/                   # Reusable UI components
├── NewWavesBG.tsx            # Animated background component
├── WaveBackground.tsx        # Base component for wave animations
└── ui/                       # Specific UI elements (tables, modals, links)

lib/                          # Utility functions and type definitions
├── types.ts                  # Shared TypeScript type definitions
└── utils.ts                  # General utility functions
```

## Contact

For questions about the website, contact: kontakt@aquarium.is
