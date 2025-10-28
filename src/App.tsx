import "./App.css";
import TaskForm from "./components/TaskForm";
import TasksList from "./components/TasksList";

function App() {
  //const dispatch = useDispatch();

  return (
    <main>
      <TaskForm />
      <TasksList />
    </main>
  );
}

export default App;
