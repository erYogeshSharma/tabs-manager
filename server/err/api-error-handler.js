// const { res } = require("date-and-time");
const { errorHandler } = require("./dbErrorHandler");
const APIError = require("./APIError");

/*--------------------------------------------------------
 * Middleware to handle custom API Errors
 *--------------------------------------------------------*/
function apiErrorHandler(err, req, res, next) {
  //If error is a known API error
  if (err instanceof APIError) {
    res.status(err.code).json({
      error: err.message,
    });
    return;
  }
  console.log(err);
  //Else handle it as Unhandled Operational error
  res.status(500).json({
    error: errorHandler(err) || "Something went wrong!",
  });
}

module.exports = apiErrorHandler;
