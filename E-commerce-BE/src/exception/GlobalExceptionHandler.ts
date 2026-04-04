// src/exceptions/GlobalExceptionHandler.ts
import { Request, Response, NextFunction } from "express";
import { ApiException } from "./ApiException";
import ErrorCode from "./ErrorCode";

function GlobalExceptionHandler(err: any, req: Request, res: Response, next: NextFunction): Response {
	console.error(err); // log ra console để debug

	if (err instanceof ApiException) {
		return res.status(err.statusCode).json({
			success: false,
			...err.toJSON(),
		});
	}

	// Lỗi không xác định
	return res.status(500).json({
		success: false,
		errorCode: ErrorCode.INTERNAL_ERROR.code,
		message: ErrorCode.INTERNAL_ERROR.message,
		statusCode: ErrorCode.INTERNAL_ERROR.status,
	});
}

export default GlobalExceptionHandler;
