const { exec } = require("child_process");

// Helper function to use async/await with exec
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
    console.log("📌 Staging all files...");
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
