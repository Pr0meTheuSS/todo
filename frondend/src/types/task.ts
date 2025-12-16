export const TaskStatus = {
    ToDo: "Todo",
    Canceled: "Canceled",
    Done: "Done",
    InProgress: "InProgress",
} as const;

export type TaskStatus = typeof TaskStatus[keyof typeof TaskStatus];

export type Task = {
    id: string
    title: string
    description: string
    due: string
    created_at: string
    status: TaskStatus
}

export type CreateTaskRequest = {
    title: string,
    description: string,
    due: string
}
