// const process = require('node:process');
// import process from "node:process"
console.log(`PID: ${process.pid}`);
console.log(`Node: ${process.version}`);

const args = process.argv.slice(2);
console.log("Args:", args);

console.log("CWD:", process.cwd());
// console.log("Script Dir:", __dirname);

const PORT = process.env.PORT || 3000;
console.log("PORT:", PORT);

if (args.includes("--fail")) {
  console.error("Exiting with failure");
  process.exit(1);
}

process.stdin.resume();

// process.on('SIGINT', () => {
//   console.log('Received SIGINT. Press Control-D to exit.');
// });
const shutdown = async (signal: string) => {
  console.log(`Received ${signal},`);
  // cleanup
  process.exit(0);
};

// Using a single function to handle multiple signals
function handle(signal) {
  console.log(`Received ${signal}`);
  console.log(`, sayounara!!!`);
}

// process.on('SIGINT', handle);
process.on('SIGTERM', handle);
process.on("SIGBREAK", shutdown);

// process.on('exit', (code) => {
//   console.log(`About to exit with code: ${code}, sayounara!!!`);
// });