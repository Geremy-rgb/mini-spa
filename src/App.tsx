import { useEffect, useState } from "react";
import { db } from "./firebaseConfig";
import {
  collection,
  addDoc,
  getDocs,
  doc,
  updateDoc,
} from "firebase/firestore";

type Task = {
  id: string;
  title: string;
  completed: boolean;
};

function App() {
  const [task, setTask] = useState("");
  const [tasks, setTasks] = useState<Task[]>([]);
  const [loading, setLoading] = useState(true);

  // GET tasks
  const fetchTasks = async () => {
    setLoading(true);
    const querySnapshot = await getDocs(collection(db, "tasks"));
    const tasksData = querySnapshot.docs.map((doc) => ({
      id: doc.id,
      ...doc.data(),
    })) as Task[];
    setTasks(tasksData);
    setLoading(false);
  };

  // POST task
  const addTask = async () => {
    if (task.trim() === "") return;
    await addDoc(collection(db, "tasks"), { title: task, completed: false });
    setTask("");
    fetchTasks();
    alert("✅ Tarea agregada correctamente"); // Mensaje de éxito
  };

  // UPDATE task (toggle completed)
  const toggleTask = async (id: string, completed: boolean) => {
    const taskRef = doc(db, "tasks", id);
    await updateDoc(taskRef, { completed: !completed });
    fetchTasks();
  };

  useEffect(() => {
    fetchTasks();
  }, []);

  return (
    <div className="min-h-screen flex flex-col items-center bg-gray-100 p-6">
      <h1 className="text-3xl font-bold mb-6">📝 TODO LIST</h1>

      <div className="flex gap-2 mb-6">
        <input
          className="border p-2 rounded w-64"
          type="text"
          value={task}
          onChange={(e) => setTask(e.target.value)}
          placeholder="Nueva tarea..."
        />
        <button
          className="bg-blue-500 text-white px-4 py-2 rounded hover:bg-blue-600"
          onClick={addTask}
        >
          Agregar
        </button>
      </div>

      {loading ? (
        <p className="text-gray-500">Cargando tareas...</p>
      ) : tasks.length === 0 ? (
        <p className="text-gray-500">No hay tareas aún.</p>
      ) : (
        <ul className="w-80">
          {tasks.map((t) => (
            <li
              key={t.id}
              className="bg-white p-3 mb-2 rounded shadow flex justify-between cursor-pointer"
              onClick={() => toggleTask(t.id, t.completed)}
            >
              <span>{t.title}</span>
              <span>{t.completed ? "✅" : "❌"}</span>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}

export default App;
