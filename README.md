# Aurelia Jet Charter

Private charter website with PostgreSQL-backed flight requests, partner enquiries, fleet management, flight tracking, and a secure operations console.

## Railway deployment

1. Create a Railway PostgreSQL service.
2. Set the web service `DATABASE_URL` variable to `${{Postgres.DATABASE_URL}}`, replacing `Postgres` with the database service name.
3. Railway reads `railway.toml`, runs database migrations during deployment, and starts the application.

## Required production variables

Set `DATABASE_URL`, `APP_URL`, `ADMIN_USERNAME`, `ADMIN_PASSWORD`, and `ADMIN_SESSION_SECRET`. The session secret must contain at least 32 random characters.

Set `FLIGHTAWARE_API_KEY` to enable the real-time flight tracker.

## Operations

- `GET /api/health` reports application database readiness for Railway health monitoring.
- The Operations Portal is available at `/admin`; its signed cookie expires after eight hours.
- Public enquiry endpoints are origin-protected and rate-limited. Configure a single Railway instance or add a shared rate-limit service before scaling horizontally.
- Review the Privacy and Terms pages with qualified aviation and privacy counsel before public launch.
