# Gator

Gator is a command-line RSS feed aggregator. It lets you register users, add RSS feeds, follow feeds across users, and browse collected posts — all from your terminal.

## Prerequisites

- [Node.js](https://nodejs.org/) (v18+)
- A running [PostgreSQL](https://www.postgresql.org/) instance

## Installation

```bash
git clone https://github.com/your-username/blog-aggregator.git
cd blog-aggregator
npm install
```

## Configuration

Gator reads its configuration from `~/.gatorconfig.json`. Create this file before running any commands:

```json
{
    "db_url": "postgres://user:password@localhost:5432/gator",
    "current_user_name": ""
}
```

| Field               | Description                                     |
| ------------------- | ----------------------------------------------- |
| `db_url`            | PostgreSQL connection string                    |
| `current_user_name` | The currently logged-in user (managed by Gator) |

## Database setup

Run the migrations to create the required tables:

```bash
npm run migrate
```

## Usage

```
npm run start -- <command> [args...]
```

### User commands

| Command           | Description                          |
| ----------------- | ------------------------------------ |
| `register <name>` | Create a new user and log in as them |
| `login <name>`    | Switch the current user              |
| `users`           | List all registered users            |
| `reset`           | Delete all users and their data      |

### Feed commands

| Command                | Description                                                    |
| ---------------------- | -------------------------------------------------------------- |
| `addfeed <name> <url>` | Add an RSS feed and automatically follow it _(requires login)_ |
| `feeds`                | List all feeds in the database                                 |
| `follow <url>`         | Follow an existing feed _(requires login)_                     |
| `following`            | List feeds the current user follows _(requires login)_         |
| `unfollow <url>`       | Unfollow a feed _(requires login)_                             |

### Aggregation

```bash
npm run start -- agg <interval>
```

Starts the feed aggregator, fetching the next feed on the given interval. Runs until interrupted with `Ctrl+C`.

**Interval format:** `1h`, `30m`, `15s`, `3500ms` (or combinations like `1h30m`).

**Example:**

```bash
npm run start -- agg 1m
```

### Browsing posts

```bash
npm run start -- browse [limit]
```

Displays the most recent posts from feeds you follow. `limit` defaults to `2`.

**Example:**

```bash
npm run start -- browse 10
```

## Development

| Script             | Description                       |
| ------------------ | --------------------------------- |
| `npm run start`    | Run the CLI using `tsx`           |
| `npm run generate` | Generate Drizzle migration files  |
| `npm run migrate`  | Apply pending migrations          |
| `npm run format`   | Format source files with Prettier |

## License

MIT License.

---

_Created for learning and demonstration purposes._
