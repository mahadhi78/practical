<?php

namespace App\Http\Controllers\V1;

use Illuminate\Http\Request;
use App\Services\AuthService;
use App\Http\Controllers\Controller;
use App\Http\Requests\Auth\LoginRequest;
use App\Http\Requests\Auth\RegisterRequest;


class AuthController extends Controller
{
    protected $authService;
    public function __construct(AuthService $authService)
    {
        $this->authService = $authService;
    }

    public function loginApi(LoginRequest $request)
    {
        $validated = $request->validated();
        try {
            $response = $this->authService->login($validated);
            if (!$response) {
                return $this->responseError("These credential does not exits");
            }
            return $this->responseSuccess(
                $response,
                "Login Successfully"
            );
            //code...
        } catch (\Exception $e) {
            //throw $th;
            return $this->responseError(
                "Server Error: ",
                self::BAD_REQUEST,
                $e->getMessage()
            );
        }
    }

    /**
     * REgistration Api Request
     * @param \App\Http\Requests\Auth\RegisterRequest $request
     * @return \Illuminate\Http\JsonResponse
     */
    public function registerApi(RegisterRequest $request)
    {
        $validated = $request->validated();
        try {
            $response = $this->authService->register($validated);
            if (!$response) {
                return $this->responseError("Registration Failed");
            }
            return $this->responseSuccess(
                $response,
                "You have Registred Successfully"
            );
            //code...
        } catch (\Exception $e) {
            //throw $th;
            return $this->responseError(
                "Something went Wrong: ",
                self::BAD_REQUEST,
                $e->getMessage()
            );
        }
    }
    /**
     * Summary of logoutApi
     * @param \Illuminate\Http\Request $request
     * @return \Illuminate\Http\JsonResponse
     */
    public function logoutApi(Request $request)
    {
        return $this->responseSuccess(
            $this->authService->logout($request),
            "You have beeen Logout Successfully",
            self::SUCCESS
        );
    }
}
