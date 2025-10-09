<?php

namespace App\Repository;

use App\Enum\UserEnum;
use App\Models\User;

class AuthRepository
{
    protected $model;

    public function __construct(User $user)
    {
        $this->model = $user;
    }

    public function create(array $data)
    {
        return $this->model->create($data);
    }

    public function findByEmail(string $email)
    {
        return $this->model->where('email', $email)->first();
    }

    public function getDetails(){
        return $this->model->where('role',UserEnum::ROLE_ADMIN)->get();
    }
}
