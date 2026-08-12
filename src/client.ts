// Creates and exports the Discord.js client instance with the required intents.
// Intents include Guilds, GuildMessages, and GuildMessageReactions to support
// reaction-based task completion. Exported as a singleton so all modules share
// the same client.

import { Client, Collection, GatewayIntentBits, Partials } from 'discord.js'
import { readdirSync } from 'fs'
import type ApplicationCommand from './lib/ApplicationCommand.ts'
import type MessageCommand from './lib/MessageCommand.ts'
import type Event from './lib/Event.ts'

class BotClient extends Client {
    commands = new Collection<string, ApplicationCommand>()
    msgCommands = new Collection<string, MessageCommand>()

    constructor() {
        super({
            intents: [
                GatewayIntentBits.Guilds,
                GatewayIntentBits.GuildMessages,
                GatewayIntentBits.GuildMessageReactions,
                GatewayIntentBits.DirectMessages,
                GatewayIntentBits.MessageContent
            ],
            partials: [Partials.Channel, Partials.Message, Partials.Reaction]
        })
    }

    async registerEvents(dir: string) {
      // Event handling
      const eventFiles: string[] = readdirSync(dir).filter(
          (file) => file.endsWith('.js') || file.endsWith('.ts')
      )

      for (const file of eventFiles) {
          const event: Event = (await import(`${dir}/${file}`)).default as Event
          if (event.once) {
              this.once(event.name, (...args) => event.execute(...args))
          } else {
              this.on(event.name, (...args) => event.execute(...args))
          }
      }
    }

    async registerCommands() {
      const { default: commands } = await import('./commands')
      this.commands = commands
    }

    async registerMessageCommands(dir: string) {
      const msgCommandFiles: string[] = readdirSync(dir).filter(
          (file) => file.endsWith('.js') || file.endsWith('.ts')
      )
      for (const file of msgCommandFiles) {
        const command: MessageCommand = (await import(`${dir}/${file}`))
              .default as MessageCommand
          this.msgCommands.set(command.name, command)
      }
    }
}

export const Bot = new BotClient()
