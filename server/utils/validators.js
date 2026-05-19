const { z } = require("zod");

const categoryValues = [
  "WASTE",
  "POTHOLE",
  "WATERLOGGING",
  "STREETLIGHT",
  "DRAINAGE",
  "OTHER"
];

const statusValues = ["PENDING", "IN_PROGRESS", "RESOLVED"];

const registerSchema = z.object({
  name: z.string().trim().min(2, "Name must be at least 2 characters."),
  email: z.string().trim().email("Enter a valid email address."),
  password: z.string().min(6, "Password must be at least 6 characters."),
  adminCode: z.string().trim().optional()
});

const loginSchema = z.object({
  email: z.string().trim().email("Enter a valid email address."),
  password: z.string().min(1, "Password is required.")
});

const reportCreateSchema = z.object({
  title: z.string().trim().min(4).max(120),
  description: z.string().trim().min(10).max(1200),
  category: z.enum(categoryValues),
  latitude: z.coerce.number().min(-90).max(90),
  longitude: z.coerce.number().min(-180).max(180),
  address: z.string().trim().min(4).max(250)
});

const reportUpdateSchema = z
  .object({
    title: z.string().trim().min(4).max(120).optional(),
    description: z.string().trim().min(10).max(1200).optional(),
    category: z.enum(categoryValues).optional(),
    latitude: z.coerce.number().min(-90).max(90).optional(),
    longitude: z.coerce.number().min(-180).max(180).optional(),
    address: z.string().trim().min(4).max(250).optional(),
    status: z.enum(statusValues).optional()
  })
  .refine((value) => Object.keys(value).length > 0, {
    message: "At least one field is required."
  });

const validateBody = (schema) => (req, res, next) => {
  const parsed = schema.safeParse(req.body);

  if (!parsed.success) {
    return res.status(400).json({
      message: "Validation failed.",
      errors: parsed.error.flatten().fieldErrors
    });
  }

  req.body = parsed.data;
  return next();
};

module.exports = {
  categoryValues,
  statusValues,
  registerSchema,
  loginSchema,
  reportCreateSchema,
  reportUpdateSchema,
  validateBody
};
