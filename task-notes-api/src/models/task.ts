//contains the model of the task that to be 
export type TaskPriority = "low" | "medium" | "high";

export interface Task {
  id: string;
  title: string;
  description?: string;
  completed: boolean;
  priority: TaskPriority;
  createdAt: string;
  updatedAt: string;
}