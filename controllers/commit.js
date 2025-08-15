const fs = require("fs").promises;
const path = require("path");
const { v4: uuidv4 } = require("uuid");

async function commitRepo(message) {
    const repoPath = path.resolve(process.cwd(), ".apnaGit");
    const stagingPath = path.join(repoPath, "staging");
    const commitPath = path.join(repoPath, "commits");

    try {
        const commitID = uuidv4();
        const commitDir = path.join(commitPath, commitID);
        await fs.mkdir(commitDir, { recursive: true });

        const files = await fs.readdir(stagingPath);

        for (const file of files) {
            await fs.copyFile(
                path.join(stagingPath, file),
                path.join(commitDir, file)
            );
        }

        await fs.writeFile(
            path.join(commitDir, "commit.json"),
            JSON.stringify({
                id: commitID,
                message,
                date: new Date().toISOString(),
                files
            }, null, 2)
        );

        console.log(
            `✅ Commit successful!\nID: ${commitID}\nMessage: ${message}`
        );

    } catch (err) {
        console.error("❌ Error committing changes:", err);
        return;
    }
}

module.exports = { commitRepo };
