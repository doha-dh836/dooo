# 🚀 Quick Start Guide

## Get Your Tracking Website Running in 30 Seconds

### Step 1: Navigate to the Project
```bash
cd tracking-website
```

### Step 2: Start the Development Server
```bash
npm run dev
```

### Step 3: Open in Browser
Open [http://localhost:3000](http://localhost:3000)

That's it! 🎉

---

## What You'll See

### The Dashboard
- **Left Side**: Form to add new tracking items
- **Right Side**: List of all your tracked packages
- **Top**: Search bar and status filter

### Try It Out

1. **Add Your First Package**
   - Enter a tracking number (e.g., "1Z999AA10123456784")
   - Select a carrier (e.g., "UPS")
   - Add a description (e.g., "New laptop")
   - Click "Add Tracking"

2. **Update Status**
   - Click the down arrow on your package card
   - Click a status button to update (e.g., "In Transit")

3. **Search**
   - Type in the search bar to filter packages
   - Try searching by tracking number, carrier, or description

4. **Filter by Status**
   - Use the dropdown to show only specific statuses
   - Try "In Transit" to see only packages on the way

---

## Available Commands

```bash
# Development server (with hot reload)
npm run dev

# Build for production
npm run build

# Start production server
npm start

# Run linter
npm run lint
```

---

## Project Structure at a Glance

```
tracking-website/
├── app/                    # Next.js app directory
│   ├── page.tsx           # Main dashboard (you are here)
│   └── layout.tsx         # Root layout
├── components/            # React components
│   ├── Header.tsx         # Search & filter header
│   ├── TrackingForm.tsx   # Add new tracking form
│   ├── TrackingList.tsx   # List of tracking items
│   └── TrackingCard.tsx   # Individual tracking card
├── lib/                   # Utilities
│   ├── storage.ts         # Local storage functions
│   └── utils.ts           # Helper functions
└── types/                 # TypeScript types
    └── tracking.ts        # Type definitions
```

---

## Tips for Best Experience

✅ **Use Chrome, Firefox, or Safari** for best compatibility  
✅ **Enable JavaScript** (required for the app to work)  
✅ **Don't clear browser data** if you want to keep your tracking items  
✅ **Bookmark the page** for quick access  

---

## Troubleshooting

### Port 3000 Already in Use?
```bash
# Use a different port
npm run dev -- -p 3001
```

### Build Errors?
```bash
# Clean install
rm -rf node_modules .next
npm install
npm run build
```

### Data Not Saving?
- Check if browser allows local storage
- Try a different browser
- Check browser console for errors (F12)

---

## Next Steps

📖 Read [README.md](./README.md) for full documentation  
✨ Read [FEATURES.md](./FEATURES.md) for detailed feature list  
🎨 Customize the design in `app/globals.css` and components  
🔧 Add new features by extending the components  

---

**Happy Tracking! 📦**
