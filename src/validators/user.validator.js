const { z } = require("zod");

const createUserSchema = z.object({
  name: z.string().min(3),
  email: z.string().email(),
  phoneNumbers: z.string().min(3).optional(),
});
const updateUserSchema = createUserSchema.partial();

module.exports = {
  createUserSchema,
  updateUserSchema,
};
