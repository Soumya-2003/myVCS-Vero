import fs from "fs/promises";
import path from "path";

export async function updateStagingArea(indexPath, fileToBeAdded, fileHash) {
  const indexData = await fs.readFile(indexPath, { encoding: "utf8" });
  const index = JSON.parse(indexData);
  index.push({ file: fileToBeAdded, hash: fileHash });
  await fs.writeFile(indexPath, JSON.stringify(index, null, 2));
}

export async function addToStaging(staging, file, hash) {
  // For future extensions (e.g., recursive add); delegates to update
  return updateStagingArea(staging.indexPath, file, hash);
}

export async function clearStaging(indexPath) {
  await fs.writeFile(indexPath, JSON.stringify([]));
}

export async function readStaging(indexPath) {
  const data = await fs.readFile(indexPath, { encoding: "utf8" });
  return JSON.parse(data);
}