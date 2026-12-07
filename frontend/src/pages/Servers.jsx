
import { useEffect, useState } from "react";
import ServerTable from "../components/ServerTable";
import api from "../services/api";

function Servers() {
  const [tasks, setTasks] = useState([]);
  const [loading, setLoading] = useState(false);

  const loadTasks = async () => {
    try {
      setLoading(true);
      const response = await api.get("/tasks");
      setTasks(response.data);
    } catch (error) {
      console.error("Gagal mengambil data:", error);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadTasks();
  }, []);

  return (
    <div>
      <h2>Daftar Server</h2>

      <ServerTable
        tasks={tasks}
        loading={loading}
        onEdit={() => {}}
        loadTasks={loadTasks}
      />
    </div>
  );
}

export default Servers;
