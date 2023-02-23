const { validationResult } = require("express-validator");

/*--------------------------------------------------------
 * Middleware to check Validation Errors
 *--------------------------------------------------------*/
exports.requestValidator = (req, res, next) => {
  const errors = validationResult(req);
  if (!errors.isEmpty()) {
    res.status(400).json({ errors: errors.array() });
  } else {
    next();
  }
};
