# EthicaGrow Web

Bilingual Khmer/English student self-assessment website with a teacher dashboard.

## What works
- Student login using Student ID + PIN
- 15-item self-assessment, 1–5 scale
- Ethical scenario written response
- Responses saved to Supabase
- Teacher dashboard showing overall and domain averages
- Khmer/English language switching
- Mobile responsive UI

## Setup
1. Create a Supabase project.
2. Open SQL Editor and run `supabase/schema.sql`.
3. In Vercel, create/import this project and add environment variables from `.env.example`.
4. Deploy.

## Demo credentials after running schema.sql
- Student ID: `ST001`
- PIN: `1234`

Set `TEACHER_ACCESS_CODE` in Vercel to your chosen teacher code.

## Security note
The current MVP hashes student PINs with SHA-256 for simplicity. Before high-stakes production use, replace this with a slow password hash (Argon2/bcrypt/scrypt), staff authentication, role-based access, audit logs, and a reviewed student-data privacy policy.
