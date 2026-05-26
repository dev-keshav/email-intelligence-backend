const dns = require('dns').promises;

exports.validateSyntax = (email) => {
  const regex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  return regex.test(email);
};

exports.getDomain = (email) => {
  return email.split('@')[1];
};

exports.checkMX = async (domain) => {
  try {
    const records = await dns.resolveMx(domain);
    return records && records.length > 0;
  } catch (err) {
    return false;
  }
};