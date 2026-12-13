import fs from "node:fs";
import path from "node:path";
import { fileURLToPath, pathToFileURL } from "node:url";

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const rootDir = path.resolve(__dirname, "..");

const resumePath = path.join(rootDir, "data/resume.mjs");
const rendererPath = path.join(rootDir, "scripts/profile-readme.mjs");

const [{ DATA, ROLE }, { renderProfileReadme }] = await Promise.all([
  import(pathToFileURL(resumePath).href),
  import(pathToFileURL(rendererPath).href),
]);

const defaultProfileDir = path.resolve(rootDir, "../Github Profile");
const profileReadmePath = process.env.GITHUB_PROFILE_PATH || path.join(defaultProfileDir, "README.md");

if (!fs.existsSync(profileReadmePath)) {
  console.warn(`[sync:profile] Profile README not found at: ${profileReadmePath}`);
  console.warn("[sync:profile] You can specify GITHUB_PROFILE_PATH if located elsewhere.");
  process.exit(0);
}

const content = renderProfileReadme(DATA, ROLE);
fs.writeFileSync(profileReadmePath, content, "utf-8");
console.log(
  `[sync:profile] Successfully synced ${DATA.featuredProjects.length} projects and stack to ${profileReadmePath}`,
);
