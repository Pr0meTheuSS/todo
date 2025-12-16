import { TaskList } from "@/components/custom/TaskList";

export function MainPage() {
  return (
    <div className="flex flex-col gap-[5vh] items-center justify-center pb-[5vh]">
      <TaskList />
    </div>
  );
}
