import chalk from "chalk";
import path from "path";  // ADDED: For path.join
import fs from "fs/promises";

export async function printLog(objectsPath, currentCommitHash) {
  while (currentCommitHash) {
    const commitPath = path.join(objectsPath, currentCommitHash);  // Now uses imported path
    try {
      const commitData = await fs.readFile(commitPath, { encoding: "utf8" }).then(data => JSON.parse(data));
      console.log(chalk.bold(`\nCommit: ${currentCommitHash}`));
      console.log(`Date: ${commitData.timestamp}`);
      console.log(`Message: ${commitData.message}`);
      console.log(chalk.gray("-----------------------------------\n"));
      currentCommitHash = commitData.parent;
    } catch (error) {
      console.error("Error reading commit:", error.message);
      break;
    }
  }
}