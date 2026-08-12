// Initialises the Drizzle client using the DATABASE_URL environment variable
// and exports it as a singleton. All services and commands import the db
// instance from here rather than creating their own connections.
