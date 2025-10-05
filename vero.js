#!/usr/bin/env node

import path from "path";
import { fileURLToPath } from "url";
import { Vero } from "./lib/vero.js";  // Import main class

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

// Simple argument parsing
const args = process.argv.slice(2);  // Skip node and script name
const command = args[0];
const param = args[1];  // For add, commit, show

// Usage/help
const showHelp = () => {
  console.log(`
Usage: ./vero.js <command> [param]

Commands:
  init                  Initialize a new Vero repository
  add <file>            Add a file to the staging area
  commit <message>      Commit staged changes
  log                   Show commit history
  show <commitHash>     Show diff for a commit
  help                  Show this help

Examples:
  ./vero.js init
  ./vero.js add file.txt
  ./vero.js commit "Initial commit"
  ./vero.js log
  ./vero.js show abc123...
  `);
};

// Main execution
(async () => {
  try {
    const vero = new Vero();  // Instantiate VCS

    switch (command) {
      case "init":
        await vero.init();
        console.log("Vero repository initialized.");
        break;

      case "add":
        if (!param) {
          throw new Error("Missing file path. Usage: ./vero.js add <file>");
        }
        await vero.add(param);
        break;

      case "commit":
        if (!param) {
          throw new Error("Missing commit message. Usage: ./vero.js commit <message>");
        }
        await vero.commit(param);
        break;

      case "log":
        await vero.log();
        break;

      case "show":
        if (!param) {
          throw new Error("Missing commit hash. Usage: ./vero.js show <commitHash>");
        }
        await vero.showCommitDiff(param);
        break;

      case "help":
      case undefined:
      case "":
        showHelp();
        break;

      default:
        throw new Error(`Unknown command: ${command}. Run ./vero.js help for usage.`);
    }
  } catch (error) {
    console.error(`Error: ${error.message}`);
    process.exit(1);
  }

  // Global error handling
  process.on("unhandledRejection", (err) => {
    console.error("Unhandled promise rejection:", err);
    process.exit(1);
  });
})();