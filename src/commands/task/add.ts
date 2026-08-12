// Slash command for adding a one-off task. Opens a modal collecting the task
// name, emoji, owner, and target date. On submit, creates a task instance in
// Postgres without a template and links it to the correct daily post if one
// already exists for that date.
