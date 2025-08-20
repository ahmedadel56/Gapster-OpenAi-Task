export class AppError extends Error {
  public statusCode: number;

  constructor(statusCode: number, message: string) {
    super(message);
    this.statusCode = statusCode;
    // Ensure the name of this error is the same as the class name
    this.name = this.constructor.name;
    // Capturing stack trace (only available on V8 engines)
    if (Error.captureStackTrace) {
      Error.captureStackTrace(this, this.constructor);
    }
  }
}

export class ErrorFactory {
  /**
   * Creates a bad request error (400)
   * @param message 
   * @returns AppError with status code 400
   */
  static badRequest(message: string = 'Bad Request'): AppError {
    return new AppError(400, message);
  }

  /**
   * Creates an unauthorized error (401)
   * @param message 
   * @returns AppError with status code 401
   */
  static unauthorized(message: string = 'Unauthorized'): AppError {
    return new AppError(401, message);
  }

  /**
   * Creates a payment required error (402)
   * @param message 
   * @returns AppError with status code 402
   */
  static paymentRequired(message: string = 'Payment Required'): AppError {
    return new AppError(402, message);
  }

  /**
   * Creates a forbidden error (403)
   * @param message 
   * @returns AppError with status code 403
   */
  static forbidden(message: string = 'Forbidden'): AppError {
    return new AppError(403, message);
  }

  /**
   * Creates a not found error (404)
   * @param message 
   * @returns AppError with status code 404
   */
  static notFound(message: string = 'Not Found'): AppError {
    return new AppError(404, message);
  }

  /**
   * Creates a method not allowed error (405)
   * @param message 
   * @returns AppError with status code 405
   */
  static methodNotAllowed(message: string = 'Method Not Allowed'): AppError {
    return new AppError(405, message);
  }

  /**
   * Creates a not acceptable error (406)
   * @param message 
   * @returns AppError with status code 406
   */
  static notAcceptable(message: string = 'Not Acceptable'): AppError {
    return new AppError(406, message);
  }

  /**
   * Creates a proxy authentication required error (407)
   * @param message 
   * @returns AppError with status code 407
   */
  static proxyAuthRequired(message: string = 'Proxy Authentication Required'): AppError {
    return new AppError(407, message);
  }

  /**
   * Creates a request timeout error (408)
   * @param message 
   * @returns AppError with status code 408
   */
  static requestTimeout(message: string = 'Request Timeout'): AppError {
    return new AppError(408, message);
  }

  /**
   * Creates a conflict error (409)
   * @param message 
   * @returns AppError with status code 409
   */
  static conflict(message: string = 'Conflict'): AppError {
    return new AppError(409, message);
  }

  /**
   * Creates a gone error (410)
   * @param message 
   * @returns AppError with status code 410
   */
  static gone(message: string = 'Gone'): AppError {
    return new AppError(410, message);
  }

  /**
   * Creates a length required error (411)
   * @param message 
   * @returns AppError with status code 411
   */
  static lengthRequired(message: string = 'Length Required'): AppError {
    return new AppError(411, message);
  }

  /**
   * Creates a precondition failed error (412)
   * @param message 
   * @returns AppError with status code 412
   */
  static preconditionFailed(message: string = 'Precondition Failed'): AppError {
    return new AppError(412, message);
  }

  /**
   * Creates a payload too large error (413)
   * @param message 
   * @returns AppError with status code 413
   */
  static payloadTooLarge(message: string = 'Payload Too Large'): AppError {
    return new AppError(413, message);
  }

  /**
   * Creates a URI too long error (414)
   * @param message 
   * @returns AppError with status code 414
   */
  static uriTooLong(message: string = 'URI Too Long'): AppError {
    return new AppError(414, message);
  }

  /**
   * Creates an unsupported media type error (415)
   * @param message 
   * @returns AppError with status code 415
   */
  static unsupportedMediaType(message: string = 'Unsupported Media Type'): AppError {
    return new AppError(415, message);
  }

  /**
   * Creates a range not satisfiable error (416)
   * @param message 
   * @returns AppError with status code 416
   */
  static rangeNotSatisfiable(message: string = 'Range Not Satisfiable'): AppError {
    return new AppError(416, message);
  }

  /**
   * Creates an expectation failed error (417)
   * @param message 
   * @returns AppError with status code 417
   */
  static expectationFailed(message: string = 'Expectation Failed'): AppError {
    return new AppError(417, message);
  }

  /**
   * Creates an I'm a teapot error (418)
   * @param message 
   * @returns AppError with status code 418
   */
  static imATeapot(message: string = "I'm a teapot"): AppError {
    return new AppError(418, message);
  }

  /**
   * Creates a misdirected request error (421)
   * @param message 
   * @returns AppError with status code 421
   */
  static misdirectedRequest(message: string = 'Misdirected Request'): AppError {
    return new AppError(421, message);
  }

  /**
   * Creates an unprocessable entity error (422)
   * @param message 
   * @returns AppError with status code 422
   */
  static unprocessableEntity(message: string = 'Unprocessable Entity'): AppError {
    return new AppError(422, message);
  }

  /**
   * Creates a locked error (423)
   * @param message 
   * @returns AppError with status code 423
   */
  static locked(message: string = 'Locked'): AppError {
    return new AppError(423, message);
  }

  /**
   * Creates a failed dependency error (424)
   * @param message 
   * @returns AppError with status code 424
   */
  static failedDependency(message: string = 'Failed Dependency'): AppError {
    return new AppError(424, message);
  }

  /**
   * Creates a too early error (425)
   * @param message 
   * @returns AppError with status code 425
   */
  static tooEarly(message: string = 'Too Early'): AppError {
    return new AppError(425, message);
  }

  /**
   * Creates an upgrade required error (426)
   * @param message 
   * @returns AppError with status code 426
   */
  static upgradeRequired(message: string = 'Upgrade Required'): AppError {
    return new AppError(426, message);
  }

  /**
   * Creates a precondition required error (428)
   * @param message 
   * @returns AppError with status code 428
   */
  static preconditionRequired(message: string = 'Precondition Required'): AppError {
    return new AppError(428, message);
  }

  /**
   * Creates a too many requests error (429)
   * @param message 
   * @returns AppError with status code 429
   */
  static tooManyRequests(message: string = 'Too Many Requests'): AppError {
    return new AppError(429, message);
  }

  /**
   * Creates a request header fields too large error (431)
   * @param message 
   * @returns AppError with status code 431
   */
  static requestHeaderFieldsTooLarge(
    message: string = 'Request Header Fields Too Large',
  ): AppError {
    return new AppError(431, message);
  }

  /**
   * Creates an unavailable for legal reasons error (451)
   * @param message 
   * @returns AppError with status code 451
   */
  static unavailableForLegalReasons(message: string = 'Unavailable For Legal Reasons'): AppError {
    return new AppError(451, message);
  }

  /**
   * Creates an internal server error (500)
   * @param message 
   * @returns AppError with status code 500
   */
  static internal(message: string = 'Internal Server Error'): AppError {
    return new AppError(500, message);
  }

  /**
   * Creates a not implemented error (501)
   * @param message 
   * @returns AppError with status code 501
   */
  static notImplemented(message: string = 'Not Implemented'): AppError {
    return new AppError(501, message);
  }

  /**
   * Creates a bad gateway error (502)
   * @param message 
   * @returns AppError with status code 502
   */
  static badGateway(message: string = 'Bad Gateway'): AppError {
    return new AppError(502, message);
  }

  /**
   * Creates a service unavailable error (503)
   * @param message 
   * @returns AppError with status code 503
   */
  static serviceUnavailable(message: string = 'Service Unavailable'): AppError {
    return new AppError(503, message);
  }

  /**
   * Creates a gateway timeout error (504)
   * @param message 
   * @returns AppError with status code 504
   */
  static gatewayTimeout(message: string = 'Gateway Timeout'): AppError {
    return new AppError(504, message);
  }

  /**
   * Creates an HTTP version not supported error (505)
   * @param message 
   * @returns AppError with status code 505
   */
  static httpVersionNotSupported(message: string = 'HTTP Version Not Supported'): AppError {
    return new AppError(505, message);
  }

  /**
   * Creates a variant also negotiates error (506)
   * @param message 
   * @returns AppError with status code 506
   */
  static variantAlsoNegotiates(message: string = 'Variant Also Negotiates'): AppError {
    return new AppError(506, message);
  }

  /**
   * Creates an insufficient storage error (507)
   * @param message 
   * @returns AppError with status code 507
   */
  static insufficientStorage(message: string = 'Insufficient Storage'): AppError {
    return new AppError(507, message);
  }

  /**
   * Creates a loop detected error (508)
   * @param message 
   * @returns AppError with status code 508
   */
  static loopDetected(message: string = 'Loop Detected'): AppError {
    return new AppError(508, message);
  }

  /**
   * Creates a not extended error (510)
   * @param message 
   * @returns AppError with status code 510
   */
  static notExtended(message: string = 'Not Extended'): AppError {
    return new AppError(510, message);
  }

  /**
   * Creates a network authentication required error (511)
   * @param message 
   * @returns AppError with status code 511
   */
  static networkAuthenticationRequired(
    message: string = 'Network Authentication Required',
  ): AppError {
    return new AppError(511, message);
  }
}

