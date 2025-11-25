const { PrismaClient } = require("@prisma/client");
const prisma = new PrismaClient();

exports.createProduct = async (req, res) => {
  try {
    const product = await prisma.product.create({
      data: req.body,
    });
    res.json(product);
  } catch (error) {
    res.status(500).json({ error: "Gagal membuat product" });
  }
};

exports.getProducts = async (req, res) => {
  const products = await prisma.product.findMany();
  res.json(products);
};

exports.updateProduct = async (req, res) => {
  const { id } = req.params;
  const productId = Number(id);
  if (!Number.isInteger(productId) || productId <= 0) {
    return res.status(400).json({ error: 'ID tidak valid' });
  }

  try {
    const updated = await prisma.product.update({
      where: { id: productId },
      data: req.body,
    });
    res.json(updated);
  } catch (error) {
    console.error(error);

    if (error?.code === 'P2025') {
      return res.status(404).json({ error: 'Produk tidak ditemukan' });
    }

    if (error?.code === 'P2002') {
      return res.status(409).json({ error: 'Nilai unik sudah ada', target: error.meta?.target });
    }

    res.status(500).json({ error: 'Gagal update produk' });
  }
};

exports.deleteProduct = async (req, res) => {
  const { id } = req.params;
  const productId = Number(id);
  if (!Number.isInteger(productId) || productId <= 0) {
    return res.status(400).json({ error: 'ID tidak valid' });
  }

  try {
    await prisma.product.delete({ where: { id: productId } });
    res.json({ message: "Product dihapus" });
  } catch (error) {
    console.error(error);
    if (error?.code === 'P2025') return res.status(404).json({ error: 'Produk tidak ditemukan' });
    res.status(500).json({ error: 'Gagal menghapus produk' });
  }
};
