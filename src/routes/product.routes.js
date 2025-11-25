const express = require("express");
const router = express.Router();
const controller = require("../controllers/product.controller");
const { createProductSchema, updateProductSchema } = require("../validators/product.validator");

function validate(schema) {
	return (req, res, next) => {
		const result = schema.safeParse(req.body);
		if (!result.success) return res.status(400).json(result.error);
		req.body = result.data;
		next();
	};
}

router.get("/", controller.getProducts);
router.post("/", validate(createProductSchema), controller.createProduct);
router.put("/:id", validate(updateProductSchema), controller.updateProduct);
router.delete("/:id", controller.deleteProduct);

module.exports = router;
