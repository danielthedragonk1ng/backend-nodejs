const { z } = require("zod");

const createProductSchema = z.object({
  name: z.string().min(1),
  price: z.preprocess((val) => {
    if (typeof val === 'string' && val.trim() !== '') return parseInt(val);
    return val;
  }, z.number().int().nonnegative()),
  stock: z.preprocess((val) => {
    if (typeof val === 'string' && val.trim() !== '') return parseInt(val);
    return val;
  }, z.number().int().nonnegative()).optional(),
});

const updateProductSchema = createProductSchema.partial();

module.exports = { createProductSchema, updateProductSchema };
