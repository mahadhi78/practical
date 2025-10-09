export interface ApiResponse {
  isSuccess: boolean;
  status: string;
  message: string;
  data: {};
  errors: {};
}

export interface AuthResponse {
  isSuccess: boolean;
  status: string;
  message: string;
  data: {
    token: string;
    user: {
      name: string;
      email: string;
      role: 'admin' | 'customer' | 'agent';
    };
  };
  errors: {};
}
