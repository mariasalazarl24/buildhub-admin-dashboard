# BuildHub SuperAdmin Dashboard

Modern and minimalist admin dashboard for BuildHub's B2B SaaS platform.

## Tech Stack

- **Frontend**: React 18 + Vite + TypeScript
- **Styling**: TailwindCSS
- **Routing**: React Router v6
- **State**: Zustand (auth) + TanStack Query (data)
- **Forms**: React Hook Form + Zod
- **Tables**: TanStack Table v8
- **Charts**: Recharts
- **HTTP**: Axios with withCredentials

## Project Structure

```
src/
├── components/      # React components
│   ├── ui/         # Reusable UI components (Button, Card, Input, Modal)
│   ├── auth/       # Auth components (ProtectedRoute)
│   ├── common/     # Common components (Header, Sidebar, Layout)
│   ├── dashboard/  # Dashboard components
│   ├── clients/    # Client management components
│   ├── admins/     # Admin user components
│   ├── deletions/  # Deletion request components
│   └── audit/      # Audit log components
├── pages/          # Page components (Login, Dashboard, etc)
├── hooks/          # Custom React hooks
├── services/       # API services and utilities
├── store/          # Zustand stores (auth, client, etc)
├── types/          # TypeScript interfaces
├── utils/          # Utility functions
└── router.tsx      # React Router config
```

## Getting Started

### Prerequisites
- Node.js 18+
- npm or yarn

### Installation

1. Clone the repo
```bash
git clone https://github.com/mariasalazarl24/buildhub-admin-dashboard.git
cd buildhub-admin-dashboard
```

2. Install dependencies
```bash
npm install
```

3. Create .env file
```bash
cp .env.example .env
```

4. Update .env with your API URL
```
VITE_API_URL=http://localhost:3001
```

### Development

Start the dev server:
```bash
npm run dev
```

The app will open at `http://localhost:5173`

### Build

Build for production:
```bash
npm run build
```

## Brand Colors

- **Primary**: #FF6B35 (Orange)
- **Hover/Accent**: #D63031 (Red)
- **Background**: #FFFFFF (White)
- **Text**: #1A1A1A (Black)
- **Light Gray**: #F5F5F5
- **Gray Border**: #CCCCCC

## Pages (9 Total)

- [ ] **Login** - Authentication page with 2FA support ✅
- [ ] **Dashboard** - Overview with metrics and activity feed
- [ ] **Clients** - Client management with filtering and bulk operations
- [ ] **Client Detail** - Client information and usage metrics
- [ ] **Admin Users** - Admin user management
- [ ] **Deletion Requests** - Data deletion workflow
- [ ] **Analytics** - Charts and usage insights
- [ ] **Audit Logs** - System activity tracking
- [ ] **Settings** - User profile and preferences

## Week 1: Setup & Auth ✅

- [x] Vite + React project setup
- [x] TailwindCSS configuration with BuildHub colors
- [x] Core UI components (Button, Card, Input, Modal)
- [x] Zustand auth store
- [x] Login page with form validation (Zod)
- [x] 2FA modal support
- [x] Protected routes
- [x] Axios configuration with withCredentials
- [x] React Router setup
- [x] Path aliases (@/*)

## Next: Week 2

- Dashboard page with metrics
- Clients list with TanStack Table
- Client detail page
- Create/edit modals

## License

PROPRIETARY - BuildHub
