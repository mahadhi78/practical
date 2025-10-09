<?php

namespace App\Enum;

enum UserEnum: string
{
    case ROLE_SUPER_ADMINSTRATOR = 'super admininstrator';
    case ROLE_ADMIN = 'admin';
    case ROLE_AGENT = 'agent';
    case ROLE_CUSTOMER = 'customer';


    case STATUS_ACTIVE = 'active';
    case STATUS_INACTIVE = 'inactive';

    //
}
