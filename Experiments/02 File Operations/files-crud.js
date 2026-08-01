const fs = require("node:fs/promises");
const path = require("node:path");

const dataDirectory = path.join(__dirname, "data");

function resolveFile(name) {
  if (!name || path.basename(name) !== name || name === "." || name === "..") {
    throw new Error("Provide a simple file name without directory paths.");
  }
  return path.join(dataDirectory, name);
}

async function main(args) {
  const [operation, name, ...contentParts] = args;
  const file = resolveFile(name);
  const content = contentParts.join(" ");

  await fs.mkdir(dataDirectory, { recursive: true });

  if (operation === "create") {
    await fs.writeFile(file, content, { flag: "wx" });
    console.log(`Created ${name}`);
  } else if (operation === "read") {
    console.log(await fs.readFile(file, "utf8"));
  } else if (operation === "update") {
    await fs.access(file);
    await fs.writeFile(file, content);
    console.log(`Updated ${name}`);
  } else if (operation === "delete") {
    await fs.unlink(file);
    console.log(`Deleted ${name}`);
  } else {
    throw new Error("Usage: node files-crud.js <create|read|update|delete> <file> [content]");
  }
}

main(process.argv.slice(2)).catch((error) => {
  console.error(error.message);
  process.exitCode = 1;
});
