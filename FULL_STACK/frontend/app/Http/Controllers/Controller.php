<?php

namespace App\Http\Controllers;

use Illuminate\Foundation\Auth\Access\AuthorizesRequests;
use Illuminate\Foundation\Validation\ValidatesRequests;
use Illuminate\Routing\Controller as BaseController;

abstract class Controller extends BaseController
{
    use AuthorizesRequests, ValidatesRequests;

    // ✅ Success Codes
    public const SUCCESS = 200;
    public const CREATED = 201;

    // ⚠️ Client Errors
    public const BAD_REQUEST = 400;
    public const UNAUTHORIZED = 401;
    public const FORBIDDEN = 403;
    public const NOT_FOUND = 404;
    public const UNPROCESSABLE_ENTITY = 422;

    // 💀 Server Errors
    public const INTERNAL_SERVER_ERROR = 500;
    public const SERVICE_UNAVAILABLE = 503;

    /**
     * ✅ Standard JSON success response
     */
    protected function responseSuccess($data = null, string $message = 'Success', int $code = self::SUCCESS)
    {
        return response()->json([
            'isSuccess'=>true,
            'status'  => 'success',
            'message' => $message,
            'data'    => $data,
        ], $code);
    }

    /**
     * ⚠️ Standard JSON error response
     */
    protected function responseError(string $message = 'Error', int $code = self::BAD_REQUEST, $errors = null)
    {
        return response()->json([
            'isSuccess'=>false,
            'status'  => 'error',
            'message' => $message,
            'errors'  => $errors,
        ], $code);
    }

    /**
     * ❌ Validation failure response
     */
    protected function responseValidationError($errors, string $message = 'Validation Error', int $code = self::UNPROCESSABLE_ENTITY)
    {
        return response()->json([
            'isSuccess'=>false,
            'status'  => 'fail',
            'message' => $message,
            'errors'  => $errors,
        ], $code);
    }
}
