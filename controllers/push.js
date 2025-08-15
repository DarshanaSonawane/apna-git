const { exec } = require("child_process");

function execPromise(command) {
  return new Promise((resolve, reject) => {
    exec(command, (err, stdout, stderr) => {
      if (err) reject(stderr);
      else resolve(stdout);
    });
  });
}

async function pushRepo() {
  try {
    console.log("📌 Checking for changes...");
    const status = await execPromise("git status --porcelain");

    if (!status) {
      console.log("✅ No changes to push. Repository is up to date.");
      return;
    }

    console.log("📌 Staging changes...");
    await execPromise("git add .");

    console.log("📌 Committing changes...");
    await execPromise('git commit -m "Pushed from CLI"');

    console.log("📌 Pushing to GitHub...");
    await execPromise("git push origin main");

    console.log("🎉 All commits pushed to GitHub successfully!");
  } catch (err) {
    console.error("❌ Error pushing repository:", err);
  }
}

module.exports = { pushRepo };
