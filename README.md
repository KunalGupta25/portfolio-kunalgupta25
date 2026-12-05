# Kunal Gupta portfolio

Next.js serves the portfolio and its authenticated CMS from one SQLite database. Open `/admin` to edit pages, publish blog posts, manage projects and services, maintain recruiter and contact details, and review leads, invoices, booking requests and n8n deliveries. Edits appear on the next public request. Blog drafts are private. `/portal` is a sample client workspace and uses sample data only.

## Deploy with Dokploy

1. In a trusted local checkout, use Node 22.13+ and run `npm ci`, then `node deploy/credentials.mjs`. Store the generated login password in your password manager. Copy the generated environment values into Dokploy's secret settings. The password hash is base64-encoded so Compose can pass the Argon2 string intact.
2. Create a **Docker Compose** resource from this GitHub repository. Select the branch containing this implementation and compose path `./compose.yml`. Set `ADMIN_EMAIL`, `ADMIN_PASSWORD_HASH_B64`, `NEXTAUTH_SECRET`, and `NEXTAUTH_URL=https://your-domain`. Use the actual public origin including any nonstandard port. Preserve the session secret across redeploys.
3. Add a Dokploy HTTPS domain targeting service **web**, container port **3000**, then deploy. The first start applies migrations and seeds site content. The notification worker starts after the web service is healthy. Run a single web replica on one host with the persistent `portfolio_data` volume. Keep that volume on redeploy and back it up with SQLite's backup utility or a stopped-volume snapshot.
4. Visit `/api/health`, then sign in at `/admin`. In **For recruiters**, set the URL of your real CV. In **Projects**, add the real Anil Agro site URL. Review the starter case studies, metrics, blog posts and certificates before launch. Projects marked **featured** appear on the home page. Blog posts appear publicly when **published** is checked.

### Connect n8n

Use your existing n8n instance or create a second Dokploy Compose resource with `./deploy/n8n-compose.yml`. For the bundled instance set `N8N_HOST` to its hostname, set a persistent random `N8N_ENCRYPTION_KEY`, and add its HTTPS domain to service **n8n**, port **5678**. Complete the n8n owner setup and retain its `n8n_data` volume.

1. Import [the notification workflow](deploy/n8n-enquiry.json) into n8n. In **Portfolio webhook**, create a Header Auth credential named `Authorization` (the header name), with value `Bearer YOUR_GENERATED_TOKEN`.
2. In **Email the portfolio owner**, select your SMTP credential and replace the sample sender and recipient with your verified sending address and inbox. Publish the workflow and copy the webhook's **Production URL**.
3. Set `N8N_WEBHOOK_URL` to that URL and `N8N_WEBHOOK_TOKEN` to the token value alone in the portfolio Compose environment. Redeploy the portfolio and submit a contact enquiry. Verify the lead, delivery status and email.
4. Contact messages, briefs, and consultation requests each create a business record and a notification in the same transaction. A missing or unavailable webhook leaves submissions queued. The worker retries failures with backoff up to one hour. **n8n deliveries** shows the last 100 events and allows manual retries. Each delivery carries a stable event ID. When extending the workflow to a CRM, upsert by that ID. An SMTP timeout after acceptance can produce a duplicate email.
5. Consultation submissions are **requests**, shown as pending in Bookings. Confirm the slot with the client. The included workflow emails the portfolio owner. It does not reserve an external calendar slot.

### Existing SQLite installations

Back up the database before upgrading. For a database previously initialized by `prisma db push`, compare a backup to the original schema at commit `bc8556e`. If the structures match and there is no migration history, run `npx prisma migrate resolve --applied 202612050001_baseline` once against the intended database, then run `npm run db:deploy`. Fresh databases apply both migrations automatically. Existing content, leads, invoices and bookings are preserved. Legacy seeded business examples remain for the owner to review. Re-seeding after initialization preserves edits and deliberate deletions.

## Local development

Use Node 22.13+ and npm. Copy `.env.example` to `.env`, set your local origin and admin credentials, and run these commands from the repository root.

~~~sh
npm ci
npm run db:generate
touch prisma/portfolio.db
npm run db:deploy
npm run db:seed
npm run dev
~~~

Run `node --env-file=.env --import tsx deploy/worker.ts` in a second process to deliver notifications locally. For the production build use `npm run build && npm start` with the environment exported. `npm run lint`, `npm run typecheck`, and `npm run test:smoke` verify the application. The smoke test requires an existing production build, creates a temporary database, and uses a local webhook receiver.

[Dokploy Compose guide](https://docs.dokploy.com/docs/core/docker-compose) · [n8n webhook documentation](https://docs.n8n.io/integrations/builtin/core-nodes/n8n-nodes-base.webhook/)
