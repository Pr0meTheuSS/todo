import type { Task } from "@/types/task";
import { BaseTaskForm } from "./BaseTaskForm";
import { useUpdateTask } from "@/hooks/useTodos";

type Props = {
  task: Task;
  onSuccess: () => void;
  onCancel: () => void;
};

export function UpdateTaskForm({ task, onSuccess, onCancel }: Props) {
  const { mutate: updateTask } = useUpdateTask();

  return (
    <BaseTaskForm
      initial={task}
      onSubmit={(data) => {
        updateTask({ ...task, ...data });
        onSuccess();
      }}
      onCancel={onCancel}
    />
  );
}
