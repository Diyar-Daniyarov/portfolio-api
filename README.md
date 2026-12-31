# Assignment 3 — Portfolio API

Daniyarov Diyar · SE-2510

I took my Express API from Assignment 2 and switched the profile storage from an array to PostgreSQL. I kept the same MVC structure and added a title filter.

## Setup

Create a database called `portfolio_db`. Copy `.env.example` to `.env` and fill in your PostgreSQL settings.

Run these commands from the project folder. Update the port and username to match your setup. My local tests used port 5433.

```bash
npm install
psql -h localhost -p 5432 -U postgres -d portfolio_db -f database/schema.sql
psql -h localhost -p 5432 -U postgres -d portfolio_db -f database/seed.sql
npm start
```

In DBeaver, you can open and run the same two SQL files in that order. I checked the seed data with `SELECT * FROM profiles ORDER BY id;`.

![Database name and three seed profiles](screenshots/assignment-3/database.png)

## API

The server runs at `http://localhost:3000`. The router matches the request, the controller sends the response, and the model runs SQL through the shared connection pool. I used placeholders like `$1` to pass values to SQL.

| Request | What it does |
|---|---|
| `GET /api/profiles` | Lists profiles. Add `?title=developer` to filter by title. |
| `GET /api/profiles/:id` | Gets one profile by ID. |
| `POST /api/profiles` | Creates a profile and returns it with status 201. |
| `PUT /api/profiles/:id` | Updates a profile and returns it with status 200. |
| `DELETE /api/profiles/:id` | Deletes a profile and returns 204 with an empty body. |

For POST and PUT, send JSON with `name`, `email`, and `professional_title`. The `bio` field is optional.

## Testing

I ran the Postman requests with Newman. The actual results matched these expectations.

### List, filter and create

The list returned three profiles with status 200. Searching for `developer` returned both developers, and a title with no matches returned `[]`. Creating Dana returned 201 and gave her ID 4.

![List, filter and create results](screenshots/assignment-3/before-restart.png)

### Restart, update and check errors

After restarting Express, GET returned Dana with the same ID and email. PUT returned 200, and PostgreSQL showed the new title, Data Engineer. Duplicate email returned 409. Missing name, an invalid email, ID 0, and malformed JSON each returned 400. An unknown route returned 404.

![Restart, update and error results](screenshots/assignment-3/after-restart.png)

### Delete and check the remaining profiles

DELETE returned 204 with an empty body. The next GET for Dana returned 404, and the list still contained the three original profiles.

![Delete results and remaining profiles](screenshots/assignment-3/delete.png)

## Reflection

I could restart Express and still find Dana in the database without running the seed script again. My first connection needed a password I didn't have, so I set up a separate local PostgreSQL instance and used its settings in `.env`.
