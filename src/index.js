#!/usr/bin/env node
import { parseArgs } from 'node:util';
import { getMinecraftVersion, getFabricVersions } from './fabric.js';
import { getNeoForgeVersions } from './neoforge.js';

export async function main() {
  const { values: flags, positionals: args } = parseArgs({
    options: {
      fabric: { type: 'boolean', short: 'f', default: false },
      neoforge: { type: 'boolean', short: 'n', default: false },
      json: { type: 'boolean', short: 'j', default: false },
      help: { type: 'boolean', short: 'h', default: false },
    },
    allowPositionals: true,
  });

  if (flags.help) {
    console.log(
      'modver [version|stable|latest] [-f|--fabric] [-n|--neoforge] [-j|--json]',
    );
    return;
  }

  const minecraftVersion = await getMinecraftVersion(args[0]);
  const noSpecifiedLoader = !flags.fabric && !flags.neoforge;
  const displayFabric = noSpecifiedLoader || flags.fabric;
  const displayNeoForge = noSpecifiedLoader || flags.neoforge;

  const [fabric, neoforge] = await Promise.all([
    displayFabric ? getFabricVersions(minecraftVersion) : null,
    displayNeoForge ? getNeoForgeVersions(minecraftVersion) : null,
  ]);

  const props = { minecraft_version: minecraftVersion, ...fabric, ...neoforge };

  if (flags.json) {
    console.log(JSON.stringify(props, null, 2));
    return;
  }

  console.log(`\nminecraft_version=${minecraftVersion}`);

  if (fabric) {
    if (noSpecifiedLoader) console.log(`\n# Fabric`);
    for (const [k, v] of Object.entries(fabric)) console.log(`${k}=${v}`);
  }

  if (neoforge) {
    if (noSpecifiedLoader) console.log(`\n# NeoForge`);
    for (const [k, v] of Object.entries(neoforge)) console.log(`${k}=${v}`);
  }

  console.log();
}

main().catch((err) => {
  console.error(`Error: ${err.message}`);
  if (err.cause) console.error(`Cause: ${err.cause}`);
  process.exit(1);
});
