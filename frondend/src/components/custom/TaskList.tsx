import { useState } from "react";
import { TaskFormDialog } from "./TaskFormDialog";
import { TaskCard } from "./TaskItem";
import type { Task } from "@/types/task";
import { CreateTaskButton } from "./createTaskButton";
import { useDeleteTask, useTodos, useUpdateTask } from "@/hooks/useTodos";


export function TaskList() {
    const { isPending, isError, data, error } = useTodos()

    const [isTaskFormOpen, setIsTaskFormOpen] = useState(false)
    const [taskToEdit, setTaskToEdit] = useState<Task | undefined>(undefined)
    const { mutate: deleteTask } = useDeleteTask()
    const onCreateTask = () => {
        setTaskToEdit(undefined)
        setIsTaskFormOpen(true)
    };

    const onTaskUpdate = (task: Task) => {
        setTaskToEdit(task)
        setIsTaskFormOpen(true)
    };

    const onTaskDelete = (id: string) => {
        deleteTask(id)
    }

    if (isPending) return <span>Loading...</span>;
    if (isError) return <span>Error: {error.message}</span>;
    return (
        <>
            <TaskFormDialog open={isTaskFormOpen} onOpenChange={setIsTaskFormOpen} initialTask={taskToEdit} />

            <div className="flex flex-col w-3/4 gap-[20px]">
                <h3 className="text-center text-4xl font-extrabold tracking-tight text-balance">Todo App</h3>
                {data?.map((task) => (
                    <TaskCard key={task.id} task={{ ...task }} onUpdate={() => onTaskUpdate(task)} onDelete={onTaskDelete} />
                ))}
            </div>

            <CreateTaskButton onClick={onCreateTask} />
        </>
    );
}
