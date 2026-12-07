
import { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import api from "../services/api";

function EditServer() {
  const { id } = useParams();
  const navigate = useNavigate();

  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");

  useEffect(() => {
    loadTask();
  }, [id]);

  const loadTask = async () => {
    try {
      const response = await api.get(`/tasks/${id}`);
      setTitle(response.data.title);
      setDescription(response.data.description);
    } catch (error) {
      console.error("Gagal mengambil task:", error);
      alert("Data task tidak ditemukan!");
    }
  };

  const updateTask = async (e) => {
    e.preventDefault();

    try {
      await api.put(`/tasks/${id}`, {
        title,
        description,
      });

      alert("Task berhasil diperbarui!");
      navigate("/");
    } catch (error) {
      console.error("Gagal memperbarui task:", error);
      alert("Gagal memperbarui task!");
    }
  };

  return (
    <div className="card shadow">
      <div className="card-header">
        <h5>Edit Task</h5>
      </div>

      <div className="card-body">
        <form onSubmit={updateTask}>
          <div className="mb-3">
            <label>Title</label>
            <input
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

          <button type="submit" className="btn btn-primary">
            Update
          </button>

          <button
            type="button"
            className="btn btn-secondary ms-2"
            onClick={() => navigate("/")}
          >
            Batal
          </button>
        </form>
      </div>
    </div>
  );
}

export default EditServer;
