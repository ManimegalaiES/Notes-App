export class ErrorResponseDto {
  constructor(message, statusCode = 400) {
    this.success = false;
    this.message = message;
    this.statusCode = statusCode;
  }
}
