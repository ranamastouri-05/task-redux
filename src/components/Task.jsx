import ListTask  from "./ListTask";
import AddTask from "./AddTask";

function Task() {
  return (
    <div>
      <h1>Task List</h1>
      <AddTask />
      <ListTask />
    </div>
  );
}

export default Task;