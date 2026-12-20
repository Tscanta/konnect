<<<<<<< HEAD
# Konnect

A clean, mobile-first professional networking contact manager built to help you remember the people you meet at hackathons, developer fests, conferences, workshops, college events, and meetups.

## Features

- **Contacts Overview**: Browse all saved connections with avatar initials, role, company, event context, status badge, and follow-up indicator.
- **Search & Status Filtering**: Instantly search contacts by name or company and filter by status (`All`, `To Follow Up`, `Contacted`, `Replied`) with live counts.
- **Add & Edit Contacts**: Clean, validated form capturing full name (required), role/designation, company/organization, LinkedIn URL, event where you met, conversation notes, and optional follow-up date.
- **Contact Details**: View full profile context, open LinkedIn profiles safely in a new tab, update contact status directly, edit details, or delete with confirmation.
- **Follow-ups Tracker**: Automatically shows only contacts with a scheduled follow-up date, sorted earliest-first, clearly distinguishing overdue and upcoming follow-ups with one-click **Mark Contacted**.
- **Browser Persistence**: All contacts and changes are stored in `localStorage` with defensive parsing for missing or corrupted data.
- **Responsive Layout**: Desktop sidebar navigation paired with a compact mobile header and bottom tab bar for phones and tablets.

## Tech Stack

- **React** (JavaScript)
- **Vite**
- **Tailwind CSS v4** (`@tailwindcss/vite`)
- **Lucide React** (icons)
- **Browser `localStorage`** (persistence)
- **Firebase Hosting** (deployment target — configuration ready, not deployed)

## Getting Started

### Prerequisites

- [Node.js](https://nodejs.org/) (v18 or newer recommended)
- npm

### Installation

```bash
npm install
```

### Run Locally

```bash
npm run dev
```

Open the local URL printed by Vite (typically `http://localhost:5173`).

### Build for Production

```bash
npm run build
```

Preview the production build locally:

```bash
npm run preview
```

## Project Structure

```text
konnect/
  public/
    favicon.svg
  src/
    components/
      contacts/
        ContactCard.jsx
        ContactDetails.jsx
        ContactForm.jsx
        ContactList.jsx
      followups/
        FollowUpCard.jsx
        FollowUpList.jsx
      layout/
        MobileNav.jsx
        Navbar.jsx
        Sidebar.jsx
      ui/
        ConfirmDialog.jsx
        EmptyState.jsx
        StatusBadge.jsx
        Toast.jsx
    context/
      ContactsContext.jsx
    hooks/
      useToast.js
    pages/
      ContactsPage.jsx
      FollowUpsPage.jsx
    utils/
      constants.js
      dateUtils.js
      idUtils.js
      storage.js
      validation.js
    App.jsx
    index.css
    main.jsx
  firebase.json
  .firebaserc.example
  index.html
  package.json
  vite.config.js
  README.md
```

## Data Schema

Each contact is stored using the following shared structure:

```json
{
  "id": "unique-id",
  "name": "Rahul Kumar",
  "role": "Software Engineer",
  "company": "Google",
  "linkedin": "https://linkedin.com/in/example",
  "event": "Google DevFest",
  "notes": "Discussed open-source projects",
  "status": "To Follow Up",
  "followUpDate": "2026-10-25",
  "createdAt": "2026-10-24"
}
```

Supported status values: `To Follow Up`, `Contacted`, `Replied`.

## Deploying to Firebase Hosting

`firebase.json` is preconfigured to serve `dist/` as a single-page application with a rewrite to `/index.html`.

When you are ready to deploy:

1. Install the Firebase CLI (`npm install -g firebase-tools`) and sign in (`firebase login`).
2. Copy `.firebaserc.example` to `.firebaserc` and replace `YOUR_FIREBASE_PROJECT_ID` with your Firebase project ID (or run `firebase init hosting`).
3. Build and deploy:

```bash
npm run build
firebase deploy --only hosting
```
=======
# konnect
>>>>>>> 6cdf47429df08b3963b25617b8bf60ce089e04ea
