const mongoose = require("mongoose");

const recoveryResultSchema = new mongoose.Schema(
  {
    drill: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "RecoveryDrill",
      required: true,
    },
    service: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Service",
      required: true,
    },
    actualRTO: {
      type: Number,
      required: true,
      min: 0,
    },
    actualRPO: {
      type: Number,
      required: true,
      min: 0,
    },
    targetRTO: {
      type: Number,
      required: true,
      min: 0,
    },
    targetRPO: {
      type: Number,
      required: true,
      min: 0,
    },
    rtoPassed: {
      type: Boolean,
      required: true,
    },
    rpoPassed: {
      type: Boolean,
      required: true,
    },
    overallPassed: {
      type: Boolean,
      required: true,
    },
    rtoDeviation: {
      type: Number,
      required: true,
    },
    rpoDeviation: {
      type: Number,
      required: true,
    },
    notes: {
      type: String,
      default: "",
    },
  },
  {
    timestamps: true,
  },
);

recoveryResultSchema.index({ drill: 1 }, { unique: true });

const RecoveryResult = mongoose.model("RecoveryResult", recoveryResultSchema);

module.exports = RecoveryResult;
