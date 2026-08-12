// Command registry. Collects all slash command definitions and exports them as
// a map keyed by command name. Used by the interactionCreate event handler to
// route incoming interactions to the correct command module.

import { readdirSync } from 'fs'
import { join } from 'path'
import { Collection } from 'discord.js'
import type ApplicationCommand from '../lib/ApplicationCommand.ts'

const commands = new Collection<string, ApplicationCommand>()

const files = (readdirSync(__dirname, { recursive: true }) as string[])
    .filter(f => f.endsWith('.ts') && !f.includes('index'))

for (const file of files) {
    const command: ApplicationCommand = require(join(__dirname, file)).default
    commands.set(command.data.name, command)
}

export default commands
