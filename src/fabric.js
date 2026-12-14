const FABRIC_META_BASE = 'https://meta.fabricmc.net/v2/versions';
const FABRIC_GAME_PATH = `${FABRIC_META_BASE}/game`;
const FABRIC_YARN_PATH = `${FABRIC_META_BASE}/yarn`;
const FABRIC_LOADER_PATH = `${FABRIC_META_BASE}/loader`;

const FABRIC_MAVEN_BASE = 'https://maven.fabricmc.net/net/fabricmc/';
const FABRIC_API_PATH = `${FABRIC_MAVEN_BASE}/fabric-api/fabric-api/maven-metadata.xml`

const LOOM_VERSION = "1.19-SNAPSHOT";

export async function getMavenVersions(url) {
    const res = await fetch(url);
    if (!res.ok) return [];
    const xml = await res.text();
    return [...xml.matchAll(/<version>([^<]+)<\/version>/g)].map((m) => m[1]);
}

export async function getMinecraftVersion(request) {
    const normalized = request?.toLowerCase();

    if (normalized && normalized !== "latest" && normalized !== "lts") {
        return request;
    }

    const res = await fetch(FABRIC_GAME_PATH);
    if (!res.ok) throw new Error(`Failed to fetch Minecraft versions (${res.status})`);
    const versions = await res.json();

    if (normalized === "latest") {
        return versions[0]?.version ?? "";
    }
    return versions.find((v) => v.stable)?.version ?? "";
}

export async function getFabricVersions(minecraftVersion) {
    const isObfuscated = minecraftVersion.startsWith("1.");

    const [loader, yarn, api] = await Promise.all([
        fetch(`${FABRIC_LOADER_PATH}/${minecraftVersion}`)
            .then((r) => (r.ok ? r.json() : []))
            .then((d) => (d.find((e) => e.loader?.stable) ?? d[0])?.loader?.version ?? ""),

        isObfuscated
            ? fetch(`${FABRIC_YARN_PATH}/${minecraftVersion}`)
                .then((r) => (r.ok ? r.json() : []))
                .then((d) => d[0]?.version ?? "")
            : "",

        getMavenVersions(FABRIC_API_META_PATH).then(
            (v) => v.findLast((x) => x.endsWith(`+${minecraftVersion}`)) ?? ""
        ),
    ]);

    return {
        loader_version: loader,
        ...(yarn && { yarn_mappings: yarn }),
        loom_version: LOOM_VERSION,
        fabric_api_version: api,
    };
}