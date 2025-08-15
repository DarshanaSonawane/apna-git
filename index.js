const yargs = require("yargs");
const { hideBin } = require("yargs/helpers");

// Import controllers
const { initRepo } = require("./controllers/init");
const { addRepo } = require("./controllers/add");
const { pushRepo } = require("./controllers/push");
const { pullRepo } = require("./controllers/pull");
const { revertRepo } = require("./controllers/revert");
const { commitRepo } = require("./controllers/commit");

yargs(hideBin(process.argv))
    .usage("Usage: $0 <command> [options]")

    // init
    .command("init", "Initialize a new repository", {}, async () => {
        try { await initRepo(); } catch (err) { console.error(err); }
    })

    // add
    .command(
        "add <file>",
        "Add a file to the repository",
        (yargs) => {
            yargs.positional("file", {
                describe: "File to add to staging area",
                type: "string",
            });
        },
        (argv) => {
            (async () => {
                try { await addRepo(argv.file); } catch (err) { console.error(err); }
            })();
        }
    )

    // push
    .command("push", "Push repository to remote", {}, async () => {
        try { await pushRepo(); } catch (err) { console.error(err); }
    })

    // pull
    .command("pullrepo", "Pull repository from remote", {}, async () => {
        try { await pullRepo(); } catch (err) { console.error(err); }
    })

    // revert
    .command("revertrepo", "Revert repository changes", {}, async () => {
        try { await revertRepo(); } catch (err) { console.error(err); }
    })

    // commit
    .command(
        "commit <message>",
        "Commit changes with a message",
        (yargs) => {
            yargs.positional("message", {
                describe: "Commit message",
                type: "string",
            });
        },
        (argv) => {
            (async () => {
                try { await commitRepo(argv.message); } catch (err) { console.error(err); }
            })();
        }
    )

    .demandCommand(1, "You need at least one command")
    .alias("h", "help")
    .alias("v", "version")
    .help()
    .argv;
