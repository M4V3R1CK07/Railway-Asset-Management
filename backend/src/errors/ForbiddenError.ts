import { BaseError } from "./BaseError.js";

export class ForbiddenError extends BaseError {
  constructor(
    message = "You do not have permission to perform this action"
  ) {
    super(message, 403);
    this.name = "ForbiddenError";
  }
}