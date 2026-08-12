// Fired once when the Discord client successfully connects and is ready to
// receive events. Logs confirmation and registers slash commands with the
// Discord API for the configured guild.

import { Events } from 'discord.js'
import { Bot } from '../client.ts'
import Event from '../lib/Event.ts'

export default new Event({
    name: Events.ClientReady,
    once: true,
    execute(): void {
        // Runs when the bot logs in
        console.log(`Logged in as ${Bot.user?.tag as string}!`)
    }
})
