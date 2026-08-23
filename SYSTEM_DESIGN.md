# System Design Write-Up — Nestora

## Complaint History Model

The system uses an append-only audit trail to maintain a complete, immutable record of every action on a complaint. The `complaint_history` table stores each event with the complaint reference, actor, action type (CREATED, STATUS_CHANGE, or PRIORITY_CHANGE), old and new values, optional admin note, and timestamp.

Current complaint state lives on the `complaints` table. The history table is never updated or deleted — it serves as an immutable ledger. This separation means the system can always answer: who changed this, what changed, when, and why (via the note). When a complaint is first created, a CREATED history entry is automatically written. Every subsequent status or priority change generates a new record. The history endpoint returns entries in chronological order, giving a clean timeline view.

This design avoids overwriting current status in history records, which would lose information. It makes building a timeline UI straightforward and allows answering audit questions months later.

## Overdue Detection

Overdue detection is calculated dynamically at query time rather than stored as a stale boolean. A complaint is overdue if its status is not RESOLVED and the current time exceeds its creation time plus a configurable threshold (default: 3 days).

The threshold is stored in a `system_settings` table with key `OVERDUE_THRESHOLD_DAYS`. The admin can change it without code changes. When changed, all complaints are immediately re-evaluated — no data migration needed because overdue state is never persisted.

The query uses `createdAt < (now - thresholdDays)`, indexed via the composite index on `(status, priority)` and the `createdAt` index. Resolved complaints are excluded from the WHERE clause, so they never appear as overdue. The dashboard computes overdue counts by category to help administrators identify which problem areas are being neglected.

## Photo Handling

Photo uploads flow through a dedicated API endpoint that validates before storage. Validation checks MIME type (JPEG, PNG, WebP, GIF), file size (max 5MB), and attachment count per complaint (max 5).

The validated file buffer is uploaded to Cloudinary using its stream API to avoid loading the entire file into memory. Images are stored in `society-maintenance/complaints/{complaintId}/{filename}`. A transformation resizes to max 1200px width with auto quality, reducing storage costs and load times.

The resulting Cloudinary URL is stored in `complaint_attachments` with original filename, size, and MIME type. The database never stores binary data — only URL references. This keeps the database lightweight and leverages Cloudinary's CDN for fast delivery.

If Cloudinary is not configured, the system falls back to a placeholder URL, allowing the complaint workflow to function without image storage. The frontend displays photos in a responsive grid with click-to-view on the detail page.

## Notification Flow

The notification system operates on two channels: in-app and email. Both are implemented to never block or roll back the core database operation.

When a resident registers, a verification email is sent via Brevo SMTP. The account remains inactive until the verification link is clicked. If the email fails to send, the registration still succeeds but the user sees a warning to check spam or resend from the login page.

When a complaint is created, a confirmation email is sent to the filing resident with complaint details (number, title, category, priority) and next-steps guidance. The email awaits the Brevo SMTP response before returning, so the frontend can report success or failure.

When an admin changes complaint status, the system first updates the database and creates a history record (synchronous). Then it sends an email via Brevo SMTP that links directly to the complaint detail page. The endpoint awaits the email send so the admin sees immediate confirmation.

For notices, the system queries all verified resident emails, creates in-app notifications for each, and sends individual emails. Only verified residents receive emails to prevent delivery failures to fake accounts.

In-app notifications are stored with recipient ID, type (STATUS_CHANGE, COMPLAINT_RESOLVED, or IMPORTANT_NOTICE), title, message, read state, and optional references to the related complaint or notice. The frontend polls the unread count for the bell icon badge, and the notifications page shows the full list with read/unread states.

Email is sent via Brevo SMTP (free tier: 300 emails/day, sends to any address) using Nodemailer. Emails use inline-styled HTML templates with Nestora branding and direct links back into the application. Email failures are caught and logged but never affect the core operation.

## Authentication Architecture

Authentication uses JWT tokens stored in httpOnly cookies with SameSite=Lax policy. Passwords are hashed with bcrypt (10 rounds). On registration, a random verification token is generated and stored in the database. The verification email contains a link with this token. The login endpoint checks `emailVerified` — unverified accounts are rejected with a clear error and a "resend verification" option.

The `auth` middleware extracts the JWT from cookies on every API request, decodes it, and attaches the user to the request context. Protected routes verify the user exists and is active before processing.

## Database Schema

Seven models form the data layer:

- **User** — id, email, password, name, role (ADMIN/RESIDENT), flatNumber, phone, emailVerified, verificationToken
- **Complaint** — id, complaintNumber (SM-XXXX), title, description, category (13 types), priority, status, userId, adminNote, timestamps
- **ComplaintHistory** — append-only audit trail for every complaint action
- **ComplaintAttachment** — photo URLs and metadata linked to complaints
- **Notice** — id, title, content, authorId, isImportant, timestamps
- **Notification** — id, userId, type, title, message, read state, optional complaint/notice references
- **SystemSettings** — key-value store for configurable thresholds

The schema uses PostgreSQL-compatible types (String, DateTime, Enum) and runs on SQLite in development and PostgreSQL in production via Prisma's database abstraction.
