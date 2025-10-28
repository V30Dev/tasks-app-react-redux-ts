import { useDispatch, useSelector } from "react-redux";
import type { RootState } from "../app/store";
import {
  deleteTask,
  updateTaskStatus,
  type Task,
} from "../features/tasks/tasksSlice";
import { Link } from "react-router";

const TasksList = () => {
  const tasksState = useSelector((state: RootState) => state.tasks);
  const dispatch = useDispatch();

  const handleDelete = (id: string) => {
    dispatch(deleteTask(id));
  };

  const handleUpdateStatus = (task: Task) => {
    dispatch(updateTaskStatus(task));
  };

  return (
    <section className="sm:w-4/6 w-full">
      <header className="flex items-center justify-between gap-4 py-5">
        <h1 className="text-3xl font-bold dark:text-white">
          Tasks: {tasksState.length}
        </h1>
        <Link
          to="/create-task"
          className="bg-green-100 text-green-800 text-sm font-medium me-2 px-2.5 py-0.5 rounded-sm dark:bg-green-900 dark:text-green-300"
        >
          Create Task &#10011;
        </Link>
      </header>

      <div className="grid lg:grid-cols-3 md:grid-cols-2 grid-cols-1 gap-4">
        {tasksState.map((task) => (
          <div key={task.id} className="bg-zinc-800 rounded-sm p-3">
            <header className="flex justify-between mb-4 gap-2">
              <h3 className="font-bold">{task.title}</h3>
              <div className="flex gap-2 items-center">
                <Link
                  className="min-w-fit bg-blue-100 text-blue-800 text-sm font-medium px-2.5 py-0.5 rounded-sm dark:bg-blue-900 dark:text-blue-300"
                  to={`/edit-task/${task.id}`}
                >
                  Edit &#9998;
                </Link>
                <button
                  onClick={() => handleDelete(task.id)}
                  className="bg-red-100 text-red-800 cursor-pointer text-sm font-medium px-1.5 py-0.5 rounded-sm dark:bg-red-900 dark:text-red-300"
                >
                  &#10005;
                </button>
              </div>
            </header>
            <p>{task.description}</p>
            <div className="mt-4 flex items-center gap-2">
              <span>Completed:</span>
              <input
                type="checkbox"
                checked={task.isCompleted}
                onChange={() => handleUpdateStatus(task)}
              />
            </div>
          </div>
        ))}
      </div>
    </section>
  );
};

export default TasksList;
