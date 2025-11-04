# TrackIt - Package Tracking Website

A modern, responsive package tracking website built with Next.js, TypeScript, and Tailwind CSS.

## Features

✨ **Core Functionality**
- Add new tracking items with tracking number, carrier, description, and notes
- Update tracking status (Pending, In Transit, Out for Delivery, Delivered, Exception)
- Delete tracking items
- Search across tracking numbers, carriers, and descriptions
- Filter by status
- Local storage persistence (data survives page refresh)

🎨 **Modern UI/UX**
- Clean, gradient-based design
- Responsive layout for mobile, tablet, and desktop
- Smooth animations and transitions
- Status badges with color coding
- Expandable tracking cards for detailed information

## Tech Stack

- **Framework:** Next.js 16 (App Router)
- **Language:** TypeScript
- **Styling:** Tailwind CSS
- **Storage:** Browser Local Storage

## Getting Started

### Prerequisites

- Node.js 18+ installed
- npm or yarn package manager

### Installation

1. Navigate to the project directory:
```bash
cd tracking-website
```

2. Install dependencies (already done):
```bash
npm install
```

3. Run the development server:
```bash
npm run dev
```

4. Open [http://localhost:3000](http://localhost:3000) in your browser

### Build for Production

```bash
npm run build
npm start
```

## Project Structure

```
tracking-website/
├── app/
│   ├── layout.tsx          # Root layout with metadata
│   ├── page.tsx            # Main dashboard page
│   └── globals.css         # Global styles
├── components/
│   ├── Header.tsx          # Header with search and filter
│   ├── TrackingForm.tsx    # Form to add new tracking items
│   ├── TrackingList.tsx    # List container for tracking items
│   └── TrackingCard.tsx    # Individual tracking item card
├── lib/
│   ├── storage.ts          # Local storage utilities
│   └── utils.ts            # Helper functions
└── types/
    └── tracking.ts         # TypeScript type definitions
```

## Usage

### Adding a Tracking Item

1. Fill in the form on the left side:
   - **Tracking Number** (required): Enter the tracking number
   - **Carrier** (required): Select from UPS, FedEx, USPS, DHL, Amazon, or Other
   - **Description** (required): Brief description of the package
   - **Estimated Delivery** (optional): Expected delivery date
   - **Notes** (optional): Additional information

2. Click "Add Tracking" button

### Managing Tracking Items

- **Search**: Use the search bar to find items by tracking number, carrier, or description
- **Filter**: Use the dropdown to filter by status
- **Expand**: Click the down arrow to see full details and update status
- **Update Status**: Click on status buttons to change the tracking status
- **Delete**: Click the trash icon to remove an item

### Status Types

- 🔵 **Pending**: Package not yet shipped
- 🔵 **In Transit**: Package is on its way
- 🟣 **Out for Delivery**: Package is out for delivery today
- 🟢 **Delivered**: Package has been delivered
- 🔴 **Exception**: Issue with delivery

## Data Persistence

All tracking data is stored in your browser's local storage. Data persists across page refreshes but is specific to your browser and device.

## Browser Compatibility

- Chrome/Edge (latest)
- Firefox (latest)
- Safari (latest)
- Mobile browsers

## License

MIT License - feel free to use this project for personal or commercial purposes.

## Future Enhancements

Potential features for future versions:
- Backend API integration for real carrier tracking
- User authentication and cloud sync
- Email/SMS notifications
- Export data to CSV/PDF
- Dark mode
- Multiple user profiles
- Analytics and statistics dashboard
