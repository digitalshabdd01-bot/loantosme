const getPasswordValidationError = (password) => {
  if (typeof password !== "string") {
    return "Please enter a valid password";
  }

  if (password.length < 12) {
    return "Password must contain at least 12 characters";
  }

  if (Buffer.byteLength(password, "utf8") > 72) {
    return "Password is too long";
  }

  if (
    !/[A-Z]/.test(password) ||
    !/[a-z]/.test(password) ||
    !/[0-9]/.test(password) ||
    !/[^A-Za-z0-9\s]/.test(password)
  ) {
    return "Password must contain uppercase, lowercase, number and special character";
  }

  return null;
};

module.exports = { getPasswordValidationError };
