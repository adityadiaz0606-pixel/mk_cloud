
import ServerForm from "../components/ServerForm";

function AddServer() {
  return (
    <div>
      <h2>Tambah Server</h2>
      <ServerForm
        editingTask={null}
        setEditingTask={() => {}}
        loadTasks={async () => {}}
      />
    </div>
  );
}

export default AddServer;
