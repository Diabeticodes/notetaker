# Notetaker - Server

This is the server for the Notetaker app. It uses Node.js, Express, and MongoDB (via Mongoose).

## Getting started

1. Copy `.env.example` to `.env` and set `MONGODB_URI` if you want to use a different DB:

```bash
cp .env.example .env
# edit .env
```

2. Install dependencies:

```bash
npm install
```

3. Start the server (default: `http://localhost:5000`):

```bash
npm start
```

### Common issues (MongoDB connection errors)

- Error: `ECONNREFUSED 127.0.0.1:27017`
  * This means your local MongoDB server isn't running or isn't listening on port 27017.
  * Start MongoDB locally. If using Homebrew on macOS: `brew services start mongodb-community`.
  * If using Docker: `docker run -d -p 27017:27017 --name mongodb mongo`
  * Verify connectivity: `nc -vz 127.0.0.1 27017` or `telnet 127.0.0.1 27017`.

**macOS Homebrew**

```bash
# If you installed the mongodb-community formula
brew services start mongodb-community

# Or for a specific version
brew services start mongodb-community@6.0
```

**Using `mongod` directly**

```bash
# Start the daemon directly (requires MongoDB to be installed)
mongod --dbpath /path/to/db --logpath /path/to/log --fork
```

**Using Docker**

```bash
docker run -d --name mongodb -p 27017:27017 -v mongodbdata:/data/db mongo:6.0
```

- Error: `MongoNetworkError: failed to connect to server` or Atlas-specific errors
  * Make sure MONGODB_URI is correct and includes credentials if needed.
  * If using Atlas, ensure your IP is whitelisted and username/password are correct.

If you still can't connect, copy any error stack trace into a GitHub Issue or ask for help.
### Health check

This server exposes a `/health` endpoint which returns JSON including `dbConnected`:

```bash
curl http://localhost:5000/health

# Example response
{
  "status": "ok",
  "dbConnected": true,
  "readyState": 1,
  "uptime": 0.1234567
}
```

If the DB is not connected, `/health` will return `status: "degraded"` and `dbConnected: false`.

### Run in degraded mode without DB

If you'd like the server to start and serve endpoints (including `/health`) even when the database connection fails — useful for front-end development — set:

```bash
EXIT_ON_DB_FAILURE=false
```

You can set this permanently in your `.env` file, or prefix it when running:

```bash
EXIT_ON_DB_FAILURE=false npm start
```

When run in degraded mode, `GET /health` will return `dbConnected: false`.


