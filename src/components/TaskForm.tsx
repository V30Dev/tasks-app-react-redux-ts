import { useEffect, useState } from "react";
import type { Task } from "../features/tasks/tasksSlice";
import { useDispatch, useSelector } from "react-redux";
import { addTask, updateTask } from "../features/tasks/tasksSlice";
import { v4 as uuid } from "uuid";
import { Link, useNavigate, useParams } from "react-router";
import type { RootState } from "../app/store";

const taskTemplate: Task = {
  id: "",
  title: "",
  description: "",
  isCompleted: false,
};

const TaskForm = () => {
  const [task, setTask] = useState<Task>(taskTemplate);
  const tasksList = useSelector((state: RootState) => state.tasks);
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const params = useParams();

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
  ) => {
    setTask({
      ...task,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    if (params.id) {
      dispatch(updateTask(task));
    } else {
      dispatch(
        addTask({
          ...task,
          id: uuid(),
        })
      );
    }

    navigate("/");
  };

  useEffect(() => {
    if (params) {
      const currentTask = tasksList.find((task) => task.id === params.id);
      setTask(currentTask ? currentTask : taskTemplate);
    }
  }, [tasksList, params]);

  return (
    <section className="w-full">
      <div className="max-w-md w-full mx-auto mb-5">
        <Link to="/" className="flex items-center gap-2 w-fit">
          <span className="rotate-180">&#10141;</span>
          <span className="underline">Go to list</span>
        </Link>
      </div>
      <form
        onSubmit={handleSubmit}
        className="bg-zinc-800 rounded-sm p-4 flex flex-col max-w-md w-full mx-auto"
      >
        <h2 className="text-xl text-center font-bold">New Task</h2>
        <label htmlFor="title" className="mb-1">
          Title:
        </label>
        <input
          name="title"
          type="text"
          placeholder="Task"
          className="bg-zinc-700 rounded-sm p-2 mb-4"
          value={task.title}
          onChange={handleChange}
        />
        <label htmlFor="description" className="mb-1">
          Description:
        </label>
        <textarea
          name="description"
          placeholder="Description"
          className="bg-zinc-700 rounded-sm p-2 mb-5 max-h-40 min-h-15"
          value={task.description}
          onChange={handleChange}
        ></textarea>
        {!task.title ? (
          <button
            disabled
            className="cursor-not-allowed text-zinc-700 border border-zinc-700 font-medium rounded-lg text-sm px-5 py-2.5 text-center me-2 mb-2"
          >
            Save
          </button>
        ) : (
          <button className="text-green-700 hover:text-white border border-green-700 hover:bg-green-800 focus:ring-4 focus:outline-none focus:ring-green-300 font-medium rounded-lg text-sm px-5 py-2.5 text-center me-2 mb-2 dark:border-green-500 dark:text-green-500 dark:hover:text-white dark:hover:bg-green-600 dark:focus:ring-green-800">
            Save
          </button>
        )}
      </form>
    </section>
  );
};

export default TaskForm;
