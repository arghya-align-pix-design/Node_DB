import { EventEmitter } from "node:events";

export class TaskEventEmitter extends EventEmitter {
  emitTaskCreated(task: any): void {
    this.emit("task:created", task);
  }

  emitTaskUpdated(task: any): void {
    this.emit("task:updated", task);
  }

  emitTaskDeleted(id: string): void {
    this.emit("task:deleted", id);
  }
}
