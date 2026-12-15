import { getMavenVersions } from './utils.js';

const FABRIC_META_DOMAIN = 'https://meta.fabricmc.net';
const FABRIC_META_PATH = `${FABRIC_META_DOMAIN}/v2/versions`;
const FABRIC_GAME_PATH = `${FABRIC_META_PATH}/game`;
const FABRIC_YARN_PATH = `${FABRIC_META_PATH}/yarn`;
const FABRIC_LOADER_PATH = `${FABRIC_META_PATH}/loader`;

const FABRIC_MAVEN_DOMAIN = 'https://maven.fabricmc.net';
const FABRIC_MAVEN_PATH = 'net/fabricmc';
const FABRIC_MAVEN_BASE = `${FABRIC_MAVEN_DOMAIN}/${FABRIC_MAVEN_PATH}`;

const FABRIC_API_PATH = `${FABRIC_MAVEN_BASE}/fabric-api/fabric-api/maven-metadata.xml`;
const FABRIC_LOOM_PATH = `${FABRIC_MAVEN_BASE}/fabric-loom/maven-metadata.xml`;

export async function getMinecraftVersion(request) {
  const normalized = request?.toLowerCase();

  if (normalized && normalized !== 'latest' && normalized !== 'stable') {
    return request;
  }

  const res = await fetch(FABRIC_GAME_PATH);
  if (!res.ok)
    throw new Error(`Failed to fetch Minecraft versions (${res.status})`);
  const versions = await res.json();

  if (normalized === 'latest') {
    return versions[0]?.version ?? '';
  }
  return versions.find((v) => v.stable)?.version ?? '';
}

export async function getFabricVersions(minecraftVersion) {
  const isObfuscated = minecraftVersion.startsWith('1.');
  const unsuffixedVersion = minecraftVersion.split('-')[0];

  const [loader, yarn, loom, api] = await Promise.all([
    fetch(`${FABRIC_LOADER_PATH}/${minecraftVersion}`)
      .then((r) => (r.ok ? r.json() : []))
      .then(
        (d) => (d.find((e) => e.loader?.stable) ?? d[0])?.loader?.version ?? '',
      ),

    isObfuscated
      ? fetch(`${FABRIC_YARN_PATH}/${minecraftVersion}`)
          .then((r) => (r.ok ? r.json() : []))
          .then((d) => d[0]?.version ?? '')
      : '',

    getMavenVersions(FABRIC_LOOM_PATH).then(
      (v) => v.findLast((x) => x.endsWith('-SNAPSHOT')) ?? '',
    ),

    getMavenVersions(FABRIC_API_PATH).then(
      (v) =>
        v.findLast(
          (x) =>
            x.endsWith(`+${minecraftVersion}`) ||
            x.endsWith(`+${unsuffixedVersion}`),
        ) ?? '',
    ),
  ]);

  return {
    loader_version: loader,
    ...(yarn && { yarn_mappings: yarn }),
    loom_version: loom,
    fabric_api_version: api,
  };
}
