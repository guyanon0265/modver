// @ts-check
import { parseArgs } from 'node:util'

export async function main() {
    const { values: flags, positionals: args } = parseArgs({
        options: {
            fabric: { type: 'boolean', short: "f", default: false},
            neoforge: { type: 'boolean', short: "n", default: false},
            json: { type: 'boolean', short: "j", default: false},
            help: { type: 'boolean', short: "h", default: false},
        },
        allowPositionals: true
    })

    if (flags.help) {
        console.log('modver [version] [-f | --fabric] [-n | --neoforge] [-j | --json]');
    }

    const minecraftVersion = args[0];
    const noSpecifiedLoader = !flags.fabric && !flags.neoforge;
    const displayFabric = noSpecifiedLoader || flags.fabric;
    const displayNeoForge = noSpecifiedLoader || flags.neoforge;
    const outputJson = flags.json;
}