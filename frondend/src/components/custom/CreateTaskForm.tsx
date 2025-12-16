// CreateTaskForm.tsx
import { BaseTaskForm } from "./BaseTaskForm";
import { useCreateTask } from "@/hooks/useTodos";

type Props = {
  onSuccess: () => void;
  onCancel: () => void;
};

export function CreateTaskForm({ onSuccess, onCancel }: Props) {
  const { mutate: createTask } = useCreateTask();

  return (
    <BaseTaskForm
      onSubmit={(data) => {
        createTask(data);
        onSuccess();
      }}
      onCancel={onCancel}
    />
  );
}
