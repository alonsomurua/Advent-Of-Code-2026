import fs from "node:fs";

const txtParser = (path: string) => {
  const ds = fs.readFileSync(path, "utf8");
  return ds;
};

export { txtParser };
