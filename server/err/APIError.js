/*------------------------------------------------------------------
 * API Error class. Has static method to raise custom API errors
 *------------------------------------------------------------------*/
class APIError {
  constructor(code, message) {
    this.code = code;
    this.message = message;
  }

  static authFailed(message) {
    console.log(message);      
    return new APIError(401, message);
  }

  static badRequest(message) {
    console.log(message);    
    return new APIError(400, message);
  }

  static badRequest(message, error) {
    console.log(error);
    return new APIError(400, message);
  }

  static internal(message) {
    console.log(error);    
    return new APIError(500, message);
  }
}

module.exports = APIError;
