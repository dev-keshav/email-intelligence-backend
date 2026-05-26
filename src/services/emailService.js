const validator = require('../utils/validator');

exports.validate = async (email) => {
  const syntaxValid = validator.validateSyntax(email);

  if (!syntaxValid) {
    return {
      email,
      status: 'invalid',
      reason: 'Invalid syntax'
    };
  }

  const domain = validator.getDomain(email);

  // 🔥 Check MX record
  const hasMX = await validator.checkMX(domain);

  return {
    email,
    syntaxValid,
    domain,
    hasMX,
    status: hasMX ? 'valid' : 'invalid'
  };
};