import type { CreateTaskRequest, Task } from "@/types/task";
import { request } from "./http";

export const todoApi = {
    getTasks() {
        return request<Task[]>("/tasks");
    },

    createTask(data: CreateTaskRequest) {
        return request<Task>("/tasks", {
            method: "POST",
            body: JSON.stringify(data),
        });
    },

    updateTask(data: Task) {
        return request<Task>("/tasks", {
            method: "PUT",
            body: JSON.stringify(data),
        });
    },

    deleteTask(taskID: string) {
        return request<void>("/tasks", {
            method: "DELETE",
            body: JSON.stringify({ task_id: taskID }),
        });
    }
};
