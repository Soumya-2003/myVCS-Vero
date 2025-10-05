import path from "path";

export function getRepoPaths(repoPath = ".") {
  const base = path.join(repoPath, ".vero");
  return {
    repoPath: base,
    objectsPath: path.join(base, "objects"),
    refsPath: path.join(base, "refs"),
    headPath: path.join(base, "HEAD"),
    indexPath: path.join(base, "index"),
  };
}