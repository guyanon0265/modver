# modver

The Minecraft Modloader Version CLI (`modver`) is a CLI tool used to fetch the recommended version data for a Fabric or NeoForge `gradle.properties`.  
The tool also fetches `ModDevGradle` and `NeoGradle` version data for NeoForge `build.gradle`.

## Installation

The CLI tool can be installed globally via `npm install -g modver`.  
Alternatively, it can be run without installation using `npx modver@latest`.

## Usage

```
modver [version|stable|latest] [-f|--fabric] [-n|--neoforge] [-j|--json]
```

**Command**
```
modver
```
Running `modver` without arguments or flags will display the latest stable recommended versions for Fabric and NeoForge `gradle.properties`.

**Args**

`modver stable` is equivalent to running `modver` without args.

`modver latest` will display the latest versions of properties, including unstable versions.

`[version]`:  
`modver 26.1` for example. This will display the relevant property data for the selected version.

**Flags**

`--fabric` or `-f` displays only property data used in Fabric mods.  
`--neoforge` or `-n` displays only property data used in NeoForge mods.  
`--json` or `-j` displays data in JSON format.  
Multiple flags can be passed together.

Inspired by [`@fabricmc/cli`](https://fabricmc.net/develop/cli/) (Licensed MIT)

*This is an unofficial tool.  
Not approved by or affiliated with Minecraft, Mojang AB, or Microsoft.  
Not approved by or affiliated with FabricMC or NeoForged.*
