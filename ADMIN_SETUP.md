# Admin Panel Setup & Operations Guide

This guide covers admin account initialization, environment configuration, local startup, routing, API endpoints, troubleshooting, and production security precautions for the portfolio Admin Panel.

---

## 1. Admin Account Setup & Seeding (`npm run seed:admin`)

Admin access uses an explicit account stored in the `admins` collection in MongoDB Atlas (`portfolio_db`). Passwords are never stored in plain text—they are automatically hashed with `bcryptjs` (10 salt rounds) by the Mongoose pre-save hook in `backend/models/Admin.js` and excluded from default queries (`select: false`).

### Initialize the Initial Admin Account

1. Create `backend/.env` from `backend/.env.example` and configure `MONGO_URI`, `ADMIN_EMAIL`, `ADMIN_PASSWORD` (minimum 8 characters), and `ADMIN_NAME`.
2. From the project root, run:
   ```bash
   npm run seed:admin
   ```
   *(Or from inside `backend/`: `npm run seed:admin`)*

### How `seed:admin` Behaves
- Connects to MongoDB Atlas using `MONGO_URI`.
- Validates that `ADMIN_EMAIL` and `ADMIN_PASSWORD` are set and that the password is at least 8 characters long.
- **Idempotent check:** Looks up the email in the `admins` collection. If an account already exists for `ADMIN_EMAIL`, it exits cleanly without creating duplicates or overwriting your existing password.
- If no account exists, it creates the initial admin user with `role: "admin"` and closes the database connection.

---

## 2. Required Environment Variables

Create `backend/.env` based on `backend/.env.example`. **Never commit `.env` files or real credentials to Git.**

### Backend (`backend/.env`)

```env
# Express server port
PORT=5000

# Runtime environment: 'development' or 'production'
NODE_ENV=development

# MongoDB Atlas connection string
MONGO_URI=mongodb+srv://<username>:<password>@<cluster-host>/portfolio_db?retryWrites=true&w=majority

# Allowed CORS & CSRF-origin check URLs (comma-separated for multiple origins)
FRONTEND_URL=http://localhost:3000,http://localhost:5173

# High-entropy secret for signing JWTs (use 32+ random characters in production)
JWT_SECRET=replace_with_a_secure_random_jwt_secret_key_at_least_32_chars

# Initial admin account values used by `npm run seed:admin`
ADMIN_EMAIL=admin@example.com
ADMIN_PASSWORD=replace_with_your_secure_admin_password_min_8_chars
ADMIN_NAME="Portfolio Admin"

# JWT & HTTP-only cookie expiration
JWT_EXPIRES_IN=7d
COOKIE_EXPIRES_DAYS=7
```

### Frontend Root (`.env`, optional)

```env
# Leave unset or empty during local development so Vite proxies '/api' to http://localhost:5000.
# Only set if hosting frontend and backend on separate origins in production:
VITE_API_URL=https://api.yourdomain.com
```

---

## 3. Starting Frontend and Backend Locally

### Prerequisites
- Node.js (v18+ recommended)
- Dependencies installed in both root (`npm install`) and `backend/` (`cd backend && npm install`)
- MongoDB Atlas cluster accessible from your current public IP address

### Run Commands (Two Terminals from Project Root)

1. **Start the Express Backend (Port `5000`):**
   ```bash
   npm run server
   # Or with auto-reload via nodemon:
   npm run server:dev
   ```
   *(Alternatively inside `backend/`: `npm start` or `npm run dev`)*

2. **Start the React + Vite Frontend (Port `3000`):**
   ```bash
   npm run dev
   ```
   Vite proxies `/api/*` requests from `http://localhost:3000` to `http://localhost:5000`.

3. **Build Frontend for Production:**
   ```bash
   npm run build
   ```
   Outputs static assets to `dist/`.

---

## 4. Admin Panel Routes & Features

| Route | Access | Description |
|---|---|---|
| `/admin/login` | Public-only (`PublicOnlyRoute`) | Obsidian Atelier login screen with email/password validation, password visibility toggle, and rate-limit notice. Authenticated admins are redirected to `/admin/dashboard`. |
| `/admin` | Redirect | Automatically redirects to `/admin/dashboard`. |
| `/admin/dashboard` | Protected (`ProtectedRoute`) | Displays Total, Pending Unread, and Processed/Read message counts, database cluster info, latest 5 inquiries, message inspect modal, and modular placeholders for future portfolio modules. |
| `/admin/messages` | Protected (`ProtectedRoute`) | Full inquiry inbox with **All / Unread / Read** filter tabs, debounced search (name, email, subject), pagination, inspect modal, read/unread toggle, delete confirmation modal, and **Reply** via Gmail Compose (`https://mail.google.com/mail/?view=cm...`). |

Unauthenticated requests to `/admin/dashboard` or `/admin/messages` are automatically redirected to `/admin/login`. Authentication relies strictly on HTTP-only cookies (`credentials: 'include'`) and never stores tokens in `localStorage`.

---

## 5. Admin & Supporting API Endpoints

All admin endpoints are mounted under `/api/admin`. Protected routes require a valid `adminToken` HTTP-only cookie (or `Authorization: Bearer <token>` fallback).

### Admin Endpoints

| Method | Endpoint | Middleware | Purpose |
|---|---|---|---|
| `POST` | `/api/admin/login` | `adminLoginRateLimiter` | Validates email & password, updates `lastLogin`, and sets the `adminToken` HTTP-only cookie. |
| `POST` | `/api/admin/logout` | `adminProtect`, `verifyAdminOrigin` | Clears the `adminToken` HTTP-only cookie (`path: '/'`). |
| `GET` | `/api/admin/me` | `adminProtect` | Returns the authenticated admin profile (password hash excluded). |
| `GET` | `/api/admin/stats` | `adminProtect` | Returns `{ total, unread, read }` message counts and the 5 most recent messages. |
| `GET` | `/api/admin/messages` | `adminProtect` | Returns paginated messages. Query params: `status` (`all` \| `unread` \| `read`), `search`, `page` (default `1`), `limit` (default `50`, max `100`). |
| `PATCH` | `/api/admin/messages/:id/read` | `adminProtect`, `verifyAdminOrigin` | Toggles `isRead` or sets explicit `{ isRead: boolean }`. |
| `DELETE` | `/api/admin/messages/:id` | `adminProtect`, `verifyAdminOrigin` | Permanently deletes a message document by ID. |

### Public Endpoints

| Method | Endpoint | Purpose |
|---|---|---|
| `GET` | `/api/health` | Returns server status, uptime, and MongoDB Atlas connection diagnostics. |
| `POST` | `/api/contact` | Rate-limited (10 req / 15 min) and validated visitor contact form submission. |

---

## 6. Troubleshooting

### MongoDB Atlas IP Whitelist (`Server startup aborted` / TLS Error)
- **Symptom:** `Could not connect to any servers in your MongoDB Atlas cluster` or `SSL alert number 80` on startup.
- **Cause:** `backend/server.js` aborts startup if `connectDB()` fails, and MongoDB Atlas blocks connections from unwhitelisted public IPs (including rotating ISP IPs).
- **Fix:** In MongoDB Atlas, go to **Security → Network Access → Add IP Address**, add your current public IP (for local dev) or your cloud host's outbound IPs / `0.0.0.0/0` (for dynamic cloud deployments with strong DB credentials).

### Windows DNS SRV Resolution Error (`querySrv ECONNREFUSED`)
- **Symptom:** SRV lookup fails against `127.0.0.1` on Windows.
- **Handling:** `backend/config/db.js` automatically detects loopback DNS (`127.0.0.1`) and configures Node's resolver to use `['8.8.8.8', '1.1.1.1', '8.8.4.4']`. Ensure outbound DNS (port 53) or VPN/firewall rules allow SRV resolution, or use Atlas's standard non-SRV connection string if your network blocks DNS SRV queries.

### CORS Errors (`CORS blocked request from origin`)
- **Symptom:** Requests fail with a CORS error from the browser.
- **Fix:** Ensure `FRONTEND_URL` in `backend/.env` matches the exact scheme, hostname, and port of your frontend (e.g., `http://localhost:3000` locally, or `https://yourdomain.com` in production, with no trailing slash).

### Cookie / Session Not Persisting (`401 Unauthorized` after Login)
- **Local Development:** Access the frontend via `http://localhost:3000` (not `127.0.0.1`) so Vite's `/api` proxy keeps requests same-origin and matches `FRONTEND_URL`.
- **Production HTTPS:** Setting `NODE_ENV=production` enables `secure: true` and `sameSite: 'none'` on the `adminToken` cookie. If `NODE_ENV=production` is set over plain HTTP, browsers will reject the cookie.
- **Cross-Origin vs. Same-Origin Hosting:** Modern browsers (Safari ITP, strict privacy modes) may block `SameSite=None` third-party cookies when the frontend and backend are on different domains. Hosting both under the same root domain or proxying `/api/*` through your frontend reverse proxy avoids third-party cookie restrictions.

---

## 7. Production Security Precautions

1. **Keep Secrets Out of Git:** Verify `.env` and `backend/.env` remain ignored by `.gitignore` and use unique, high-entropy values for `JWT_SECRET` (at least 32 random characters) and `ADMIN_PASSWORD`.
2. **Require HTTPS in Production:** Always serve both frontend and backend over HTTPS when `NODE_ENV=production` so `secure: true` cookies and credentials remain encrypted in transit.
3. **Lock Down `FRONTEND_URL`:** Set `FRONTEND_URL` strictly to your deployed production origin(s); it governs both CORS and `verifyAdminOrigin` CSRF checks.
4. **Reverse Proxy Trust:** `app.set('trust proxy', 1)` is enabled in `backend/server.js` so `express-rate-limit` tracks real client IPs behind a single reverse proxy (Render, Railway, Nginx, Cloudflare). Adjust only if your infrastructure uses multiple proxy hops.
5. **Rotate Default / Dev Credentials:** Never reuse development `ADMIN_PASSWORD`, `JWT_SECRET`, or database user passwords in production, and delete/re-seed if credentials are ever exposed.
6. **Least-Privilege Database User:** Configure your MongoDB Atlas database user with read/write access scoped only to `portfolio_db` rather than cluster-wide admin privileges.
