const { z } = require("zod");

const serviceSchema = z.object({
  name: z.string().trim().min(1, "Name is required"),
  owner: z.string().trim().min(1, "Owner is required"),
  criticality: z.enum(["Critical", "High", "Medium", "Low"]),
  rto: z.number().min(0, "RTO must be at least 0"),
  rpo: z.number().min(0, "RPO must be at least 0"),
  description: z.string().optional(),
});

const updateServiceSchema = serviceSchema
  .partial()
  .refine((data) => Object.keys(data).length > 0, {
    message: "At least one field must be provided",
  });

function validateService(req, res, next) {
  const result = serviceSchema.safeParse(req.body);

  if (!result.success) {
    const details = result.error.issues.map((issue) => ({
      field: issue.path.length > 0 ? issue.path.join(".") : "body",
      message: issue.message,
    }));

    return res.status(400).json({
      success: false,
      message: "Invalid service data",
      details,
    });
  }

  req.body = result.data;
  next();
}

function validateServiceUpdate(req, res, next) {
  const result = updateServiceSchema.safeParse(req.body);

  if (!result.success) {
    const details = result.error.issues.map((issue) => ({
      field: issue.path.length > 0 ? issue.path.join(".") : "body",
      message: issue.message,
    }));

    return res.status(400).json({
      success: false,
      message: "Invalid service data",
      details,
    });
  }

  req.body = result.data;
  next();
}

module.exports = { validateService, validateServiceUpdate };