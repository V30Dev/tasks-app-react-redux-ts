import { createBrowserRouter } from "react-router";
import TasksList from "../components/TasksList";
import TaskForm from "../components/TaskForm";

export const router = createBrowserRouter([
  {
    path: "/",
    element: <TasksList />,
  },
  {
    path: "/create-task",
    element: <TaskForm />,
  },
  {
    path: "/edit-task/:id",
    element: <TaskForm />,
  },
]);
