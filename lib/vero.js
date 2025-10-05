import path from "path";
import { getRepoPaths } from "../utils/paths.js";
import { initRepo, hashObject, writeObject, readObject } from "./storage.js";
import { updateStagingArea, clearStaging, readStaging } from "./staging.js";
import { getCurrentHead, updateHead } from "./head.js";
import { createCommit, getCommitData } from "./commits.js";
import { printLog } from "./logs.js";
import { showDiffForCommit } from "./diffs.js";

export class Vero {
  constructor(repoPath = ".") {
    const paths = getRepoPaths(repoPath);
    this.repoPath = paths.repoPath;
    this.objectsPath = paths.objectsPath;
    this.refsPath = paths.refsPath;
    this.headPath = paths.headPath;
    this.indexPath = paths.indexPath;
  }

  async init() {
    await initRepo(this.repoPath, this.objectsPath, this.refsPath, this.headPath, this.indexPath);
  }

  async add(fileToBeAdded) {
    const fs = await import("fs/promises");
    const fileData = await fs.readFile(fileToBeAdded, { encoding: "utf8" });
    const fileHash = await hashObject(fileData);
    await writeObject(this.objectsPath, fileHash, fileData);
    await updateStagingArea(this.indexPath, fileToBeAdded, fileHash);
    console.log(`File ${fileToBeAdded} added`);
  }

  async commit(message) {
    const index = await readStaging(this.indexPath);
    const parentCommit = await getCurrentHead(this.headPath);
    const commitHash = await createCommit(this.objectsPath, index, message, parentCommit);
    await updateHead(this.headPath, commitHash);
    await clearStaging(this.indexPath);
    console.log(`\nCommitted successfully: ${commitHash}\n`);
  }

  async log() {
    const currentHead = await getCurrentHead(this.headPath);
    await printLog(this.objectsPath, currentHead);
  }

  async showCommitDiff(commitHash) {
    await showDiffForCommit(commitHash, this.objectsPath);
  }
}