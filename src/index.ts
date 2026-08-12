// Entry point for the Discord bot. Loads environment variables, initialises the
// database connection, registers event handlers, and logs the client in.
// Cron jobs are also started here so they run alongside the bot process.

/* eslint-disable @typescript-eslint/no-unsafe-member-access */
import 'dotenv/config'
import { Bot } from './client.ts'
import deployGlobalCommands from './deployGlobalCommands.ts'
const { TOKEN } = process.env

await Bot.registerEvents('./events')
await Bot.registerCommands('./commands')
await Bot.registerMessageCommands('./messageCommands')

await deployGlobalCommands()

await Bot.login(TOKEN)
