const { PrismaClient } = require("@prisma/client");
const prisma = new PrismaClient();
const logger = require("../utils/logger");

exports.createUser = async (req, res) => {
  try {
    const user = await prisma.user.create({
      data: req.body,
    });

    logger.info("User created");
    res.json(user);
  } catch (error) {
    logger.error(error);
    res.status(500).json({ error: "Terjadi kesalahan" });
  }
};

exports.getUsers = async (_, res) => {
  const users = await prisma.user.findMany();
  res.json(users);
};

exports.updateUser = async (req, res) => {
  const { id } = req.params;
  const userId = Number(id);
  if (!Number.isInteger(userId) || userId <= 0) {
    return res.status(400).json({ error: 'ID tidak valid' });
  }

  try {
    const updated = await prisma.user.update({
      where: { id: userId },
      data: req.body,
    });
    res.json(updated);
  } catch (error) {
    logger.error(error, 'Error saat update user');

    // Prisma not found error
    if (error?.code === 'P2025') {
      return res.status(404).json({ error: 'User tidak ditemukan' });
    }

    // Unique constraint (e.g., duplicate email)
    if (error?.code === 'P2002') {
      return res.status(409).json({ error: 'Nilai unik sudah ada', target: error.meta?.target });
    }

    res.status(500).json({ error: 'Gagal update' });
  }
};

exports.deleteUser = async (req, res) => {
  const { id } = req.params;
  const userId = Number(id);
  if (!Number.isInteger(userId) || userId <= 0) {
    return res.status(400).json({ error: 'ID tidak valid' });
  }

  try {
    await prisma.user.delete({ where: { id: userId } });
    res.json({ message: "User dihapus" });
  } catch (error) {
    logger.error(error, 'Error saat delete user');
    if (error?.code === 'P2025') return res.status(404).json({ error: 'User tidak ditemukan' });
    res.status(500).json({ error: 'Gagal menghapus user' });
  }
};
