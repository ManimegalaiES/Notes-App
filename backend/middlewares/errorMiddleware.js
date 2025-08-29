import { ErrorResponseDto } from "../dtos/errorResponseDto.js";

export const errorHandler = (err, req, res, next) => {
  console.error(err);

  const statusCode = err.statusCode || 500;
  const message = err.message || "Internal Server Error";

  const errorResponse = new ErrorResponseDto(message, statusCode);

  res.status(statusCode).json(errorResponse);
};
