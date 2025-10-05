import fs from "fs/promises";

export async function getCurrentHead(headPath) {
  try {
    return await fs.readFile(headPath, { encoding: "utf8" }).then(h => h.trim());
  } catch (error) {
    return null;
  }
}

export async function updateHead(headPath, hash) {
  await fs.writeFile(headPath, hash);
}