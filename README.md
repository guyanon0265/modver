# modver

The Minecraft Modloader Version CLI (`modver`) is a CLI tool used to fetch the recommended version data for a Fabric or NeoForge `gradle.properties`.  
The tool also fetches `ModDevGradle` and `NeoGradle` version data for NeoForge `build.gradle`.

## Installation

```bash
# Install globally
npm install -g modver

# Update to latest version
npm install -g modver@latest

# Run without installation
npx modver@latest
```

## Usage

```bash
# General format
modver [version|stable|latest] [-f|--fabric] [-n|--neoforge] [-j|--json]
```

### Args

`modver` / `modver stable`: Displays the latest stable recommended versions for Fabric and NeoForge `gradle.properties`.

`modver latest`: Displays the latest versions of properties, including unstable versions.

`modver [version]`: Displays the relevant property data for the selected version.

### Flags

| Flag | Alias | Description |
| :--- | :---: | :---------- |
| `--fabric` | `-f` | Displays only property data used in Fabric mods |
| `--neoforge` | `-n` | Displays only property data used in NeoForge mods |  
| `--json` | `-j` | Displays data in JSON format |

Multiple flags can be passed together.

### Examples

```bash
# Display the latest stable versions for both modloaders
modver

# Display recommended NeoForge versions for a specific Minecraft version
modver 26.1 -n

# Display the latest (including unstable) Fabric versions as JSON
modver latest -f --json
# or
modver latest -jf
```
---
Inspired by [`@fabricmc/cli`](https://fabricmc.net/develop/cli/) (Licensed MIT)

*This is an unofficial tool.  
Not approved by or affiliated with Minecraft, Mojang AB, or Microsoft.  
Not approved by or affiliated with FabricMC or NeoForged.*
