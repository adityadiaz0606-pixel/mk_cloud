
import { useEffect, useState } from "react";
import api from "../services/api";

function ServerForm({ editingTask, setEditingTask, loadTasks }) {
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    if (editingTask) {
      setTitle(editingTask.title);
      setDescription(editingTask.description);
    } else {
      setTitle("");
      setDescription("");
    }
  }, [editingTask]);

  const save = async (e) => {
    e.preventDefault();

    try {
      setLoading(true);

      if (editingTask) {
        await api.put(`/tasks/${editingTask.id}`, {
          title,
          description,
        });
        alert("Data berhasil diperbarui!");
      } else {
        await api.post("/tasks", {
          title,
          description,
        });
        alert("Data berhasil ditambahkan!");
      }

      setTitle("");
      setDescription("");
      setEditingTask(null);
      await loadTasks();
    } catch (error) {
      console.error("Gagal menyimpan data:", error);
      alert("Gagal menyimpan data!");
    } finally {
      setLoading(false);
    }
  };

  const cancelEdit = () => {
    setEditingTask(null);
    setTitle("");
    setDescription("");
  };

  return (
    <div className="card shadow mt-4">
      <div className="card-header">
        <h5>{editingTask ? "Edit Server" : "Tambah Server"}</h5>
      </div>

      <div className="card-body">
        <form onSubmit={save}>
          <div className="mb-3">
            <label>Title</label>
            <input
              type="text"
              className="form-control"
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              required
            />
          </div>

          <div className="mb-3">
            <label>Description</label>
            <textarea
              className="form-control"
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              required
            />
          </div>

          <button
            type="submit"
            className="btn btn-primary me-2"
            disabled={loading}
          >
            {loading ? "Menyimpan..." : editingTask ? "Update" : "Save"}
          </button>

          {editingTask && (
            <button
              type="button"
              className="btn btn-secondary"
              onClick={cancelEdit}
            >
              Batal
            </button>
          )}
        </form>
      </div>
    </div>
  );
}

export default ServerForm;

