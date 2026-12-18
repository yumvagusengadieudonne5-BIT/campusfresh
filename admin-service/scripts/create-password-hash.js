const crypto = require("node:crypto");
const { stdin, stdout } = require("node:process");

async function askHidden(prompt) {
  if (!stdin.isTTY || typeof stdin.setRawMode !== "function") {
    throw new Error("Run this script in an interactive terminal so the password can be entered privately.");
  }

  stdout.write(prompt);
  stdin.setRawMode(true);
  stdin.resume();
  stdin.setEncoding("utf8");

  return new Promise((resolve, reject) => {
    let value = "";
    const onData = chunk => {
      for (const character of chunk) {
        if (character === "\u0003") {
          cleanup();
          reject(new Error("Password entry cancelled."));
          return;
        }
        if (character === "\r" || character === "\n") {
          cleanup();
          resolve(value);
          return;
        }
        if (character === "\u007f" || character === "\b") {
          value = value.slice(0, -1);
        } else {
          value += character;
        }
      }
    };
    const cleanup = () => {
      stdin.removeListener("data", onData);
      stdin.setRawMode(false);
      stdout.write("\n");
    };
    stdin.on("data", onData);
  });
}

async function main() {
  try {
    const first = await askHidden("New admin password (minimum 14 characters): ");
    const second = await askHidden("Confirm admin password: ");
    if (first.length < 14) throw new Error("Choose a password with at least 14 characters.");
    if (first !== second) throw new Error("The passwords did not match.");

    const salt = crypto.randomBytes(16);
    const hash = crypto.scryptSync(first, salt, 64, { N: 16384, r: 8, p: 1, maxmem: 64 * 1024 * 1024 });
    console.log(`ADMIN_PASSWORD_HASH=scrypt$${salt.toString("base64url")}$${hash.toString("base64url")}`);
  } finally {
    stdin.pause();
  }
}

main().catch(error => {
  console.error(error.message);
  process.exitCode = 1;
});
