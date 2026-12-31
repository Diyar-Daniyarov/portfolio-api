# Assignment 3 — Portfolio API with PostgreSQL

Daniyarov Diyar · SE-2510

I extended my Express API from Assignment 2 and moved the profiles from an array to PostgreSQL.

## 1. Set up the database

Create a database named `portfolio_db` in DBeaver or psql. Copy `.env.example` to `.env` and fill in your local PostgreSQL settings. The example uses port 5432. I used a separate local PostgreSQL instance on port 5433 for the tests below.

Run these commands in the project folder. Replace the user or port if your settings differ. psql prompts for the database password.

```bash
npm install
psql -h localhost -p 5432 -U postgres -d portfolio_db -f database/schema.sql
psql -h localhost -p 5432 -U postgres -d portfolio_db -f database/seed.sql
psql -h localhost -p 5432 -U postgres -d portfolio_db -c "SELECT * FROM profiles ORDER BY id;"
npm start
```

In DBeaver, you can run `database/schema.sql` and then `database/seed.sql` in a SQL editor connected to `portfolio_db`. Before Express starts on port 3000, it checks the connection with `SELECT current_database() AS db`.

### Verify the three seed profiles in psql

![Database name and three seed profiles](screenshots/assignment-3/database.png)

## 2. API endpoints

Base URL is `http://localhost:3000`. POST and PUT require JSON with `name`, `email`, and `professional_title`. The `bio` field is optional. PostgreSQL generates `id` and `created_at`.

| Method | Path | Success response |
|---|---|---|
| GET | `/api/profiles` | 200 with an array. `?title=developer` filters by title substring, ignoring case. |
| GET | `/api/profiles/:id` | 200 with one profile |
| POST | `/api/profiles` | 201 with the new profile |
| PUT | `/api/profiles/:id` | 200 with the updated profile |
| DELETE | `/api/profiles/:id` | 204 with an empty body |

The router matches the method and path. The controller calls the async model and sends the response. The model uses the shared pool and passes input separately from SQL through parameters like `$1`. The validation middleware checks profile fields and the router checks IDs. The central error handler turns duplicate emails into 409 and unexpected errors into a generic 500 response.

## 3. Test results

I ran the Postman collection with Newman. The screenshots show the actual runner and psql output.

| Test | Expected | Actual |
|---|---|---|
| List profiles | 200 with three seed profiles | 200, three profiles |
| Filter by `developer` | 200 with both developers | 200, Backend Developer and Frontend Developer |
| Filter by `unmatched` | 200 with an empty array | 200, `[]` |
| Create Dana | 201 with a generated ID | 201, ID 4 |
| Retrieve Dana after restarting Express | 200 with the same ID and email | 200, ID 4 and `dana@example.com` in the API and PostgreSQL |
| Update Dana | 200 with title Data Engineer and unchanged ID and timestamp | 200, all checks passed. PostgreSQL showed the new title. |
| Repeat Dana's POST | 409 for the duplicate email | 409 |
| Omit name | 400 | 400 |
| Send invalid email in PUT | 400 | 400 |
| Use ID 0 | 400 | 400 |
| Send malformed JSON | 400 with a JSON error | 400 |
| Request an unknown route | 404 with a JSON error | 404 |
| Delete Dana | 204 with an empty body | 204, empty body |
| Retrieve Dana after deletion | 404 | 404 |
| List remaining profiles | 200 with the three original profiles | 200, IDs 1, 2 and 3. PostgreSQL showed the same three rows. |

### List, filter and create

![Postman collection results before restart](screenshots/assignment-3/before-restart.png)

### Restart, update and validate

![Postman collection results and database check after restart](screenshots/assignment-3/after-restart.png)

### Delete and verify

![Postman deletion results and final database rows](screenshots/assignment-3/delete.png)

## Reflection

In Assignment 2, restarting Node.js cleared changes because the profiles were stored in an array. This time Dana's profile was still in PostgreSQL after the restart, with the same ID and email. The first local database connection needed a password, so I used a separate PostgreSQL instance and pointed the app to it through `.env`.
