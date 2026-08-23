import { BaseError } from "./BaseError.js";

export class UnauthorizedError extends BaseError {
  constructor(message = "Authentication required") {
    super(message, 401);
    this.name = "UnauthorizedError";
  }
}