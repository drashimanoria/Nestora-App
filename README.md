# Nestora — Society Maintenance Management Platform

A complete, production-style apartment/society maintenance management platform with resident and admin roles, real-time complaint tracking, automated email notifications, photo uploads, and analytics dashboard.

**Live Demo:** https://nestora-liart-alpha.vercel.app

## Features

### Resident
- Register with email verification (Brevo SMTP)
- Create maintenance complaints with title, category (13 types), details, priority, and photo uploads
- Track complaint status with full activity history timeline
- Receive email notifications on every status change
- View society notice board with important announcements
- Delete complaints filed by mistake
- Dark mode / Light mode toggle

### Admin
- Dashboard with analytics: category distribution, priority breakdown, trends, recurring issues, overdue tracking
- View all complaints with advanced filtering (status, category, priority) and search
- Update complaint status with lifecycle enforcement (OPEN → IN_PROGRESS → RESOLVED)
- Set and change complaint priority (LOW, MEDIUM, HIGH, URGENT)
- Add admin notes to status changes
- View complete audit trail for every complaint
- Identify overdue complaints with configurable thresholds (default: 3 days)
- Create notices that email all verified residents
- Configure system settings (overdue threshold)

### Notifications
- **Email on registration** — verification link to activate account
- **Email on complaint created** — confirmation with complaint details and next steps
- **Email on status update** — links directly to complaint detail page
- **Email on notice posted** — sent to all verified residents
- **In-app notifications** — bell icon with unread count, mark as read

## Tech Stack

| Layer | Technology |
|-------|-----------|
| Framework | Next.js 14 (App Router) |
| Language | TypeScript |
| Database | SQLite (dev) / PostgreSQL (production) via Prisma ORM |
| Auth | JWT in httpOnly cookies + bcrypt password hashing |
| Photo Storage | Cloudinary (free tier) |
| Email | Brevo SMTP via Nodemailer (free tier: 300 emails/day, any recipient) |
| UI | Tailwind CSS with custom dark/light design system |
| Deployment | Vercel + Neon PostgreSQL |

## Project Structure

```
├── prisma/                  # Schema, migrations, seed script
│   ├── schema.prisma        # Database schema (7 models)
│   ├── seed.ts              # Demo data (6 users, 18 complaints, 4 notices)
│   └── migrations/          # Auto-generated migrations
├── src/
│   ├── app/
│   │   ├── page.tsx         # Landing page (public)
│   │   ├── (auth)/          # Login, register pages
│   │   ├── (dashboard)/     # All authenticated pages
│   │   │   ├── dashboard/   # Resident dashboard
│   │   │   ├── complaints/  # Complaint list, detail, new
│   │   │   ├── notices/     # Notice board
│   │   │   ├── notifications/ # Notification center
│   │   │   └── admin/       # Admin: complaints, notices, analytics, settings
│   │   └── api/             # REST API routes (13 endpoints)
│   ├── components/          # CategoryIcons (13 animated SVGs)
│   ├── hooks/               # useAuth, useTheme
│   ├── lib/                 # Core: auth, db, email, complaints, notifications, utils
│   └── types/               # TypeScript type definitions
├── public/images/           # Landing page imagery (9 images)
├── .env.example             # Environment variable template
└── README.md
```

## Getting Started

### Prerequisites
- Node.js 18+
- npm

### Setup

```bash
# Clone the repository
git clone https://github.com/drashimanoria/Nestora.git
cd Nestora

# Install dependencies
npm install

# Set up environment
cp .env.example .env
# Edit .env with your credentials (see Environment Variables below)

# Generate Prisma client and create database
npx prisma generate
npx prisma migrate dev

# Seed demo data (6 users, 18 complaints, 4 notices)
npx tsx prisma/seed.ts

# Start development server
npm run dev
```

Visit http://localhost:3000

### Demo Accounts

| Role | Email | Password |
|------|-------|----------|
| Admin | admin.demo@example.com | Demo@1234 |
| Resident | resident.demo@example.com | Demo@1234 |

## API Endpoints

### Authentication
| Method | Endpoint | Description |
|--------|----------|-------------|
| POST | /api/auth/register | Register (sends verification email) |
| POST | /api/auth/login | Login (blocks unverified accounts) |
| POST | /api/auth/logout | Logout |
| GET | /api/auth/me | Current user |
| GET | /api/auth/verify | Verify email via token |
| POST | /api/auth/resend-verification | Resend verification email |

### Complaints
| Method | Endpoint | Description |
|--------|----------|-------------|
| POST | /api/complaints | Create complaint (sends confirmation email) |
| GET | /api/complaints | List (filtered by role) |
| GET | /api/complaints/:id | Detail with history |
| DELETE | /api/complaints/:id | Delete own complaint (resident) |
| PATCH | /api/complaints/:id/status | Update status (admin) |
| PATCH | /api/complaints/:id/priority | Update priority (admin) |
| GET | /api/complaints/:id/history | Audit trail |
| POST | /api/complaints/:id/attachments | Upload photo |

### Notices
| Method | Endpoint | Description |
|--------|----------|-------------|
| GET | /api/notices | List notices |
| POST | /api/notices | Create notice (admin, emails all residents) |
| PATCH | /api/notices/:id | Update notice (admin) |
| DELETE | /api/notices/:id | Delete notice (admin) |

### Notifications
| Method | Endpoint | Description |
|--------|----------|-------------|
| GET | /api/notifications | List user notifications |
| PATCH | /api/notifications/:id/read | Mark as read |
| PATCH | /api/notifications/read-all | Mark all read |

### Dashboard & Settings
| Method | Endpoint | Description |
|--------|----------|-------------|
| GET | /api/dashboard | Admin analytics data |
| GET | /api/settings | Get system settings |
| PATCH | /api/settings | Update settings (admin) |

## Complaint Categories (13)

| Category | Icon |
|----------|------|
| Plumbing | Animated pipe with water drops |
| Electrical | Lightning bolt with sparks |
| Water Supply | Water drop with waves |
| Elevator/Lift | Elevator shaft with bouncing arrows |
| Cleaning | Broom with sparkle particles |
| Security | Shield with pulse ring |
| Parking | P with car silhouette |
| Pest & Insects | Bug with wiggling legs |
| Neighbour Disturbance | Two people with noise waves |
| Common Area | Building with trees |
| Structural | Brick wall with crack |
| Fire Safety | Fire extinguisher with flame |
| Other | Three pulsing dots |

## Complaint Lifecycle

```
OPEN → IN_PROGRESS → RESOLVED
```

- Transitions validated on the backend (no skipping states)
- RESOLVED is a terminal state (no reopening)
- Every change creates an immutable audit history entry
- Status changes trigger email + in-app notifications

## Overdue Detection

- Configurable threshold (default: 3 days, adjustable via admin settings)
- Complaint is overdue if: `status ≠ RESOLVED AND now > createdAt + threshold`
- Calculated dynamically at query time (no stale state)
- Dashboard shows overdue count by category

## Environment Variables

```env
# Database (SQLite for dev, PostgreSQL for production)
DATABASE_URL="file:./dev.db"

# Authentication
JWT_SECRET="your-secret-key"

# Cloudinary (photo uploads — free tier)
CLOUDINARY_CLOUD_NAME="your-cloud-name"
CLOUDINARY_API_KEY="your-api-key"
CLOUDINARY_API_SECRET="your-api-secret"

# Brevo SMTP (email notifications — free tier, 300/day)
BREVO_SMTP_LOGIN="your-smtp-login@smtp-brevo.com"
BREVO_SMTP_KEY="your-brevo-smtp-key"
EMAIL_FROM="Nestora <your-email@example.com>"

# Frontend URL
NEXT_PUBLIC_APP_URL="http://localhost:3000"
```

## License

MIT
