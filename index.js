import { parseArgs } from 'node:util'

const { flags, args } = parseArgs({
    options: {
        fabric: { type: Boolean, short: "f", default: false},
        neoforge: { type: Boolean, short: "n", default: false},
        json: { type: Boolean, short: "j", default: false},
        help: { type: Boolean, short: "h", default: false},
    },
    allowPositionals: true
})

if (flags.help) {
    console.log('modver [version] [-f | --fabric] [-n | --neoforge] [-j | --json]');
}

const version = args[0];
const all = !flags.fabric && !flags.neoforge;
const fabric = all || flags.fabric;
const neoforge = all || flags.neoforge;
const json = flags.json;
