import { getMavenVersions } from './utils.js';

const NEOFORGE_MAVEN_DOMAIN = 'https://maven.neoforged.net';
const NEOFORGE_MAVEN_PATH = 'releases/net/neoforged';
const NEOFORGE_MAVEN_BASE = `${NEOFORGE_MAVEN_DOMAIN}/${NEOFORGE_MAVEN_PATH}`;

const NEO_VERSION_PATH = `${NEOFORGE_MAVEN_DOMAIN}/api/maven/latest/version/${NEOFORGE_MAVEN_PATH}/neoforge`;
const MODDEV_GRADLE_PATH = `${NEOFORGE_MAVEN_BASE}/moddev-gradle/maven-metadata.xml`;
const NEO_GRADLE_PATH = `${NEOFORGE_MAVEN_BASE}/gradle/userdev/maven-metadata.xml`;

const PARCHMENT_DOMAIN = 'https://maven.parchmentmc.org';
const PARCHMENT_PATH = `${PARCHMENT_DOMAIN}/org/parchmentmc/data/parchment-{mc}/maven-metadata.xml`;

function neoNormalize(minecraftVersion) {
  if (minecraftVersion.startsWith('1.')) {
    const parts = minecraftVersion.slice(2).split('.');
    return parts.length === 1 ? `${parts[0]}.0.` : `${parts[0]}.${parts[1]}.`;
  }

  const parts = minecraftVersion.split('.');
  return parts.length === 2 ? `${minecraftVersion}.0.` : `${minecraftVersion}.`;
}

export async function getNeoForgeVersions(minecraftVersion) {
  const filter = neoNormalize(minecraftVersion);
  const isObfuscated = minecraftVersion.startsWith('1.');

  const [neoVersion, mdg, ng, parchment] = await Promise.all([
    fetch(`${NEO_VERSION_PATH}?filter=${encodeURIComponent(filter)}`)
      .then((r) => (r.ok ? r.json() : {}))
      .then((d) => d.version ?? ''),

    getMavenVersions(MODDEV_GRADLE_PATH).then(
      (v) => v.findLast((x) => !x.includes('-beta')) ?? v.at(-1) ?? '',
    ),

    getMavenVersions(NEO_GRADLE_PATH).then((v) => v.at(-1) ?? ''),

    isObfuscated
      ? getMavenVersions(PARCHMENT_PATH.replace('{mc}', minecraftVersion)).then(
          (v) => v.findLast((x) => !x.includes('-SNAPSHOT')) ?? v.at(-1) ?? '',
        )
      : '',
  ]);

  return {
    neo_version: neoVersion,
    ...(parchment && { parchment_mappings_version: parchment }),
    moddevgradle_version: mdg,
    neogradle_version: ng,
  };
}
