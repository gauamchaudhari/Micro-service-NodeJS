const yup = require("yup");

const createProductSchema = yup.object({
  name: yup.string().required("Product Name is required"),
  price: yup.number().required("Price is required"),
  stock: yup.number().required("Stock is required").min(0),
  description: yup.string().optional(),
});

const updateProductSchema = yup.object({
  name: yup.string().optional(),
  price: yup.number().optional().min(1),
  stock: yup.number().optional().min(0),
  description: yup.string().optional(),
});

module.exports = { createProductSchema, updateProductSchema };
