import fs from "fs/promises";
import path from "path";  // ADDED: For path.join

export async function initRepo(repoPath, objectsPath, refsPath, headPath, indexPath) {
  await fs.mkdir(objectsPath, { recursive: true });
  await fs.mkdir(refsPath, { recursive: true });
  try {
    await fs.writeFile(headPath, "", { flag: "wx" });
    await fs.writeFile(indexPath, JSON.stringify([]), { flag: "wx" });
  } catch (error) {
    console.log("Already initialized");
  }
}

export async function hashObject(content) {
  const crypto = await import("crypto");
  return crypto.createHash("sha1").update(content, "utf8").digest("hex");
}

export async function writeObject(objectsPath, hash, data) {
  const objectPath = path.join(objectsPath, hash);  // Now uses imported path
  await fs.writeFile(objectPath, data);
}

export async function readObject(objectsPath, hash) {
  const objectPath = path.join(objectsPath, hash);  // Now uses imported path
  try {
    return await fs.readFile(objectPath, { encoding: "utf8" });
  } catch (error) {
    throw new Error(`Object ${hash} not found: ${error.message}`);
  }
}