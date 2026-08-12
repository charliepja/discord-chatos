// Fires when a reaction is added to any message the bot can see. Checks if the
// message is a known daily or weekly post, matches the emoji to a task instance,
// and marks it complete. Triggers a Discord message edit and a deferred Notion
// status write if configured.
