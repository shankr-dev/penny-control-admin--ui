# Penny Control - Admin Dashboard

A premium, modern, and fully responsive User Management Admin Dashboard built with Next.js, TypeScript, Tailwind CSS, and shadcn/ui components.

## Features

- ✨ **Premium Design** - Consistent SaaS-style design inspired by Vercel, Linear, and Notion
- 🎨 **Dark Mode** - Seamless light/dark theme switching with system preference support
- 📱 **Fully Responsive** - Optimized for desktop, tablet, and mobile devices
- 🔐 **User Management** - Complete CRUD operations for users with role-based access
- 🛡️ **Role Management** - Flexible role creation with granular permissions
- ⚙️ **Settings** - Account, security, and notification preferences
- 📊 **Dashboard** - Real-time stats and activity monitoring
- 🎯 **Modern UI** - Built with shadcn/ui components for consistency

## Tech Stack

- **Framework**: Next.js 15 with App Router
- **Language**: TypeScript
- **Styling**: Tailwind CSS 3
- **UI Components**: shadcn/ui (Radix UI primitives)
- **Icons**: Lucide React
- **Fonts**: Inter (Google Fonts)

## Getting Started

1. **Install dependencies**:

```bash
npm install
```

2. **Run the development server**:

```bash
npm run dev
```

3. **Open [http://localhost:3000](http://localhost:3000)** in your browser

## Project Structure

```
penny-control-admin-ui/
├── app/
│   ├── layout.tsx          # Root layout with sidebar & header
│   ├── page.tsx            # Dashboard page
│   ├── users/              # User management
│   │   └── page.tsx
│   ├── roles/              # Role management
│   │   └── page.tsx
│   └── settings/           # Settings page
│       └── page.tsx
├── components/
│   ├── ui/                 # shadcn/ui components
│   ├── users/              # User-specific components
│   ├── roles/              # Role-specific components
│   ├── sidebar.tsx         # Navigation sidebar
│   ├── header.tsx          # Top header bar
│   └── theme-toggle.tsx    # Dark mode toggle
├── lib/
│   ├── utils.ts            # Utility functions
│   ├── types.ts            # TypeScript types
│   ├── mock-data.ts        # Mock data for demo
│   └── theme-provider.tsx  # Theme context provider
└── tailwind.config.ts      # Tailwind configuration
```

## Pages

### Dashboard (`/`)

- Overview statistics cards
- Recent activity feed
- System metrics
- Real-time data visualization

### Users (`/users`)

- User table with search, filter, and pagination
- Add/Edit/Delete user operations
- Role assignment
- Status management (Active/Inactive/Pending)
- Responsive card view for mobile

### Roles (`/roles`)

- Role management with permissions
- Create/Edit/Delete roles
- Permission assignment (Read, Write, Delete, Manage Users, Manage Roles)
- User count tracking

### Settings (`/settings`)

- Account information management
- Password change
- Security settings (MFA, session timeout)
- Notification preferences

## Build

```bash
npm run build
```

## Customization

### Theme Colors

Edit `app/globals.css` to customize the color palette for light and dark modes.

### Components

All UI components are in `components/ui/` and can be customized using Tailwind classes.

### Mock Data

Replace `lib/mock-data.ts` with your API integration.

## License

MIT
