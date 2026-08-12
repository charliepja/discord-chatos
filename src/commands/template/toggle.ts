// Slash command for enabling or disabling a recurring task template. Accepts
// the template name and flips its active flag in Postgres. Inactive templates
// are excluded from future task generation but are not deleted.
