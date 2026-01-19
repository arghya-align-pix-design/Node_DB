import express from "express";
import http from "node:http";
import process from "node:process";
import { loadConfig } from "./config.ts";
import { createLogger } from "./logger.ts";
import { FileStorage } from "./storage.ts";
import { TaskEventEmitter } from "./events.ts";

const app = express();
const port = 3000;

const config = loadConfig();
const logger = createLogger(config);
const storage = new FileStorage("./data/tasks.json");
const events = new TaskEventEmitter();

// app.get('/', (req, res) => {
//   res.send('Hello World!')
// })

// app.listen(port, () => {
//   console.log(`Example app listening on port ${port}`)

// })

async function main() {
  // ---- Basic middleware ----
  app.use(express.json());

  // ---- Health check ----
  app.get("/health", (_req, res) => {
    res.status(200).json({
      status: "ok",
      env: config.env,
      timestamp: new Date().toISOString(),
    });
  });

  // table data 

  //Create server
  const server = http.createServer(app);

  // ---- Start listening ----
  await new Promise<void>((resolve) => {
    server.listen(config.port, () => {
      console.log(`Server listening on ${config.port}`);
      logger.info(`Server started on port ${config.port} [${config.env}]`);
      resolve();
    });
  });

  // ---- Event listeners (for now: logging only) ----
  events.on("task:created", (task) => {
    logger.info(`Task created: ${task.id}`);
  });

  events.on("task:updated", (task) => {
    logger.info(`Task updated: ${task.id}`);
  });

  events.on("task:deleted", (id) => {
    logger.info(`Task deleted: ${id}`);
  });
  // console.log("new file")
// ---- Smoke test (TEMPORARY) ----
console.log(">>> SMOKE TEST START <<<");
const tasks = await storage.loadNotes<any[]>();
const demoTask = {
  id: Date.now().toString(),
  title: "demo task 3645",
};
tasks.push(demoTask);
console.log("task was pushed");
await storage.saveNotes(tasks);
console.log("load saved notes was called");
console.log("CWD:",process.cwd())

events.emitTaskCreated(demoTask);
console.log(">>> SMOKE TEST END <<<");

  // ---- Graceful shutdown ----
  const shutdown = (signal: string) => {
    logger.warn(`Received ${signal}. Shutting down gracefully...`);

    server.close((err) => {
      if (err) {
        logger.error("Error during server shutdown");
        process.exit(1);
      }

      logger.info("HTTP server closed cleanly");
      process.exit(0);
    });

    // Failsafe: force exit if stuck
    setTimeout(() => {
      logger.error("Forcing shutdown after timeout");
      process.exit(1);
    }, 10000).unref();
  };

  process.on("SIGINT", shutdown);
  process.on("SIGTERM", shutdown);
}

// ---- Bootstrap ----
main().catch((err) => {
  console.error("Fatal startup error", err);
  process.exit(1);
});

// process.on('SIGINT', () => {
//   logger.warn('SIGINT received. Shutting down...');
//   app.close(() => {
//     logger.info('Server closed');
//     process.exit(0);
//   });
// });
