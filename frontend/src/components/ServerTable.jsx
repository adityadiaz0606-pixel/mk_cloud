
import api from "../services/api";

function ServerTable({ tasks, loading, onEdit, loadTasks }) {
  const deleteTask = async (id) => {
    const confirmDelete = window.confirm(
      "Apakah kamu yakin ingin menghapus data ini?"
    );

    if (!confirmDelete) return;

    try {
      await api.delete(`/tasks/${id}`);
      alert("Data berhasil dihapus!");
      await loadTasks();
    } catch (error) {
      console.error("Gagal menghapus data:", error);
      alert("Gagal menghapus data!");
    }
  };

  return (
    <div className="card shadow mt-4">
      <div className="card-header">
        <h5>Task List</h5>
      </div>

      <div className="card-body">
        {loading ? (
          <p>Memuat data...</p>
        ) : tasks.length === 0 ? (
          <p>Belum ada data tersedia.</p>
        ) : (
          <div className="table-responsive">
            <table className="table table-striped table-bordered">
              <thead>
                <tr>
                  <th>ID</th>
                  <th>Title</th>
                  <th>Description</th>
                  <th>Aksi</th>
                </tr>
              </thead>

              <tbody>
                {tasks.map((task) => (
                  <tr key={task.id}>
                    <td>{task.id}</td>
                    <td>{task.title}</td>
                    <td>{task.description}</td>
                    <td>
                      <button
                        className="btn btn-warning btn-sm me-2"
                        onClick={() => onEdit(task)}
                      >
                        Edit
                      </button>

                      <button
                        className="btn btn-danger btn-sm"
                        onClick={() => deleteTask(task.id)}
                      >
                        Delete
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>
    </div>
  );
}

export default ServerTable;

