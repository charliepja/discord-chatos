// Cron job that runs at 9am every Monday. Resolves all task instances for the
// week ahead, renders a weekly embed grouped by day, and posts it to each
// owner's weekly channel. Also triggers task instance generation for the full
// week so daily posts have instances ready to reference.
