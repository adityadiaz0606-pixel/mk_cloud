const { PrismaClient } = require("@prisma/client");

const prisma = new PrismaClient();

// Mengambil semua task
exports.getAllTasks = async (req, res) => {
  try {
    const tasks = await prisma.task.findMany({
      orderBy: {
        id: "asc",
      },
    });

    res.json(tasks);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// Mengambil task berdasarkan ID
exports.getTaskById = async (req, res) => {
  try {
    const task = await prisma.task.findUnique({
      where: {
        id: Number(req.params.id),
      },
    });

    if (!task) {
      return res.status(404).json({ message: "Task tidak ditemukan" });
    }

    res.json(task);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// Menambahkan task
exports.createTask = async (req, res) => {
  try {
    const { title, description } = req.body;

    if (!title) {
      return res.status(400).json({ message: "Title wajib diisi" });
    }

    const task = await prisma.task.create({
      data: {
        title,
        description: description || "",
      },
    });

    res.status(201).json(task);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// Memperbarui task
exports.updateTask = async (req, res) => {
  try {
    const task = await prisma.task.update({
      where: {
        id: Number(req.params.id),
      },
      data: req.body,
    });

    res.json(task);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// Menghapus task
exports.deleteTask = async (req, res) => {
  try {
    await prisma.task.delete({
      where: {
        id: Number(req.params.id),
      },
    });

    res.json({ message: "Task berhasil dihapus" });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};
