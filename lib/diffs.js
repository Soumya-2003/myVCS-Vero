import { diffLines } from "diff";
import chalk from "chalk";
import { getCommitData } from "./commits.js";
import { readObject } from "./storage.js";

export async function showDiffForCommit(commitHash, objectsPath) {
  let commitDataRaw;
  try {
    commitDataRaw = await getCommitData(objectsPath, commitHash);
  } catch (error) {
    console.log("Commit not found:", error.message);
    return;
  }

  if (!commitDataRaw) {
    console.log("Commit not found");
    return;
  }

  const commitData = JSON.parse(commitDataRaw);
  console.log(chalk.bold(`\nChanges in the last commit are: `));

  for (const file of commitData.files) {
    console.log(chalk.cyan(`File: ${file.file}`));
    const fileContent = await readObject(objectsPath, file.hash);
    // console.log(
    //   "Current content preview:",
    //   fileContent.substring(0, 50) + "..."
    // );

    if (commitData.parent) {
      // NEW: Find latest version across ancestors
      const parentFileContent = await findLatestAncestorVersion(
        commitData.parent,
        file.file,
        objectsPath
      );

      if (parentFileContent !== undefined) {
        console.log(chalk.yellow("\nDiff:"));
        const diff = diffLines(parentFileContent, fileContent);
        diff.forEach((part) => {
          let prefix = "";
          let color = chalk.gray;
          if (part.added) {
            prefix = "\n++";
            color = chalk.green;
          } else if (part.removed) {
            prefix = "\n--";
            color = chalk.red;
          }
          process.stdout.write(color(`${prefix}${part.value}`));
        });
        console.log(); // New line after diff
      } else {
        console.log("New file in this commit.");
      }
    } else {
      console.log("This is the first commit, no parent to compare.");
    }
  }
}

// NEW HELPER: Walk ancestors to find latest version of a file
async function findLatestAncestorVersion(
  currentParentHash,
  filePath,
  objectsPath
) {
  let parentHash = currentParentHash;
  while (parentHash) {
    try {
      const parentRaw = await getCommitData(objectsPath, parentHash);
      const parentData = JSON.parse(parentRaw);

      // Look for the file in this ancestor's staged files
      const parentFile = parentData.files.find((f) => f.file === filePath);
      if (parentFile) {
        // Found! Return its content
        return await readObject(objectsPath, parentFile.hash);
      }

      // Not here? Walk to next ancestor
      parentHash = parentData.parent;
    } catch (error) {
      console.error("Error walking ancestors:", error.message);
      return undefined;
    }
  }
  // Reached root without finding—truly new file
  return undefined;
}
