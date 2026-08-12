// Resolves which task instances should exist for a given date or week. Queries
// active templates matching the day of the week, fetches any one-off overrides,
// and looks up the Notion video anchor for notion-linked tasks. Writes instances
// to Postgres if they don't already exist.
