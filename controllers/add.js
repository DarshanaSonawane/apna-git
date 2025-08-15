const fs = require("fs").promises;
const path = require("path");

async function addRepo(filePath) {
    const repoPath = path.resolve(process.cwd(), ".apnaGit");
    const stagingPath = path.join(repoPath, "staging");

    try {
        // 1. Check repo exists
        try {
            await fs.access(repoPath);
        } catch {
            console.error("Error: Repository not initialized. Run `init` first.");
            return;
        }

        // 2. Ensure staging folder exists
        await fs.mkdir(stagingPath, { recursive: true });

        // 3. Check file exists in working directory
        const absFilePath = path.resolve(process.cwd(), filePath);
        try {
            await fs.access(absFilePath);
        } catch {
            console.error(`Error: File "${filePath}" does not exist in working directory.`);
            return;
        }

        // 4. Copy file into staging area
        const fileName = path.basename(filePath);
        await fs.copyFile(absFilePath, path.join(stagingPath, fileName));

        console.log(`File "${fileName}" added to staging area.`);
    } catch (err) {
        console.error("Error adding file to staging:", err);
    }
}

module.exports = { addRepo };
