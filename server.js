const express = require("express");
const cors = require("cors");
const helmet = require("helmet");
const rateLimit = require("express-rate-limit");
const sanitize = require("./src/middlewares/sanitize");
const userRoutes = require("./src/routes/user.routes");
const productRoutes = require("./src/routes/product.routes");
const logger = require("./src/utils/logger");

const app = express();

app.use(express.json());
app.use(helmet());
app.use(cors({ origin: ["http://localhost:3000"] }));

app.use(rateLimit({
  windowMs: 1 * 60 * 1000,
  max: 20,
}));

app.use(sanitize);

// ROUTES HARUS DITARUH SEBELUM app.listen
app.use("/users", userRoutes);
app.use("/products", productRoutes);


// ROUTE HOME
app.get("/", (req, res) => {
  res.json({ message: "Backend Node.js siap digunakan 🚀" });
});

// LISTEN
const server = app.listen(4000, () => {
  logger.info("Server berjalan di http://localhost:4000");
});

// GRACEFUL SHUTDOWN
process.on("SIGINT", () => {
  logger.info("Menutup server...");
  server.close(() => {
    logger.info("Server ditutup. Semua koneksi aman.");
    process.exit(0);
  });
});
