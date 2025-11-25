const express = require("express");
const router = express.Router();
const controller = require("../controllers/user.controller");
const { createUserSchema, updateUserSchema } = require("../validators/user.validator");

function validate(schema) {
  return (req, res, next) => {
    const validation = schema.safeParse(req.body);
    if (!validation.success) return res.status(400).json(validation.error);
    req.body = validation.data;
    next();
  };
}

router.post("/", validate(createUserSchema), controller.createUser);

router.get("/", controller.getUsers);
router.put("/:id", validate(updateUserSchema), controller.updateUser);
router.delete("/:id", controller.deleteUser);

module.exports = router;
