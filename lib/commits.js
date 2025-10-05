import { writeObject, readObject } from "./storage.js";
import { hashObject } from "./storage.js";

export async function createCommit(objectsPath, index, message, parentCommit) {
  const commitData = {
    timestamp: new Date().toISOString(),
    message: message,
    parent: parentCommit,
    files: index,
  };
  const commitHash = await hashObject(JSON.stringify(commitData));
  await writeObject(objectsPath, commitHash, JSON.stringify(commitData));
  return commitHash;
}

export async function getCommitData(objectsPath, commitHash) {
  return await readObject(objectsPath, commitHash);
}