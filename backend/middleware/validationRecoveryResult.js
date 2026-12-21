const { z } = require("zod");

const recoveryResultSchema = z
  .object({
    drill: z
      .string()
      .regex(/^[0-9a-fA-F]{24}$/, "Drill must be a valid MongoDB ObjectId"),
    actualRTO: z.number().finite().min(0, "Actual RTO must be at least 0"),
    actualRPO: z.number().finite().min(0, "Actual RPO must be at least 0"),
    notes: z.string().optional(),
  })
  .strict();

function validateRecoveryResult(req, res, next) {
  const result = recoveryResultSchema.safeParse(req.body);

  if (!result.success) {
    const details = result.error.issues.map((issue) => ({
      field: issue.path.length > 0 ? issue.path.join(".") : "body",
      message: issue.message,
    }));

    return res.status(400).json({
      success: false,
      message: "Invalid recovery result data",
      details,
    });
  }

  req.body = result.data;
  next();
}

module.exports = { validateRecoveryResult };
