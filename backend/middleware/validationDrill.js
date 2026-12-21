const { z } = require("zod");

const drillSchema = z.object({
  service: z.string().regex(/^[0-9a-fA-F]{24}$/, "Service must be a valid MongoDB ObjectId"),
  name: z.string().trim().min(1, "Name is required"),
  type: z.enum(["Disaster Recovery", "Backup Recovery", "Failover"]),
  scheduledAt: z.iso.datetime().transform((value) => new Date(value)),
  description: z.string().optional(),
});

const drillStatusSchema = z
  .object({
    status: z.enum(["Scheduled", "In Progress", "Completed", "Cancelled"]),
  })
  .strict();

function validateDrill(req, res, next) {
  const result = drillSchema.safeParse(req.body);

  if (!result.success) {
    const details = result.error.issues.map((issue) => ({
      field: issue.path.length > 0 ? issue.path.join(".") : "body",
      message: issue.message,
    }));

    return res.status(400).json({
      success: false,
      message: "Invalid recovery drill data",
      details,
    });
  }

  req.body = result.data;
  next();
}

function validateDrillStatus(req, res, next) {
  const result = drillStatusSchema.safeParse(req.body);

  if (!result.success) {
    const details = result.error.issues.map((issue) => ({
      field: issue.path.length > 0 ? issue.path.join(".") : "body",
      message: issue.message,
    }));

    return res.status(400).json({
      success: false,
      message: "Invalid recovery drill status",
      details,
    });
  }

  req.body = result.data;
  next();
}

module.exports = { validateDrill, validateDrillStatus };
