// hooks/useTodos.ts
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { todoApi } from "../api/todoApi";
import type { CreateTaskRequest, Task } from "@/types/task";

export function useTodos() {
  return useQuery({
    queryKey: ["todos"],
    queryFn: () => todoApi.getTasks(),
  });
}

export function useCreateTask() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: (newTask: CreateTaskRequest) => todoApi.createTask(newTask),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["todos"] });
    },
  });
}

export function useUpdateTask() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: (task: Task) => todoApi.updateTask(task),
    onSuccess: (updated) => {
      queryClient.setQueryData<Task[]>(["todos"], (old) => {
        if (!old) return [updated];
        return old.map(t => t.id === updated.id ? { ...updated } : t);
      });
    },
  });
}

export function useDeleteTask() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: (taskID: string) => todoApi.deleteTask(taskID),
    onMutate: async (id) => {
      await queryClient.cancelQueries({ queryKey: ['todos'] });
      const previousTodos = queryClient.getQueryData<Task[]>(['todos']);
      if (previousTodos) {
        queryClient.setQueryData<Task[]>(
          ['todos'],
          previousTodos.filter(todo => todo.id !== id)
        );
      }
      return { previousTodos };
    },
    // onError: (err, id, context) => {
    //   if (context?.previousTodos) {
    //     queryClient.setQueryData(['todos'], context.previousTodos);
    //   }
    //   console.error('Ошибка при удалении todo:', err.message);
    // },
    onSettled: () => {
      queryClient.invalidateQueries({ queryKey: ['todos'] });
    },
  });
}