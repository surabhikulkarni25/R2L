function evaluateRecoveryResult(actualRTO, actualRPO, targetRTO, targetRPO) {
  const rtoPassed = actualRTO <= targetRTO;
  const rpoPassed = actualRPO <= targetRPO;

  return {
    rtoPassed,
    rpoPassed,
    overallPassed: rtoPassed && rpoPassed,
    rtoDeviation: actualRTO - targetRTO,
    rpoDeviation: actualRPO - targetRPO,
  };
}

module.exports = { evaluateRecoveryResult };
