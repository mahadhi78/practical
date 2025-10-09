export interface User {
  id?: number;
  name: string;
  email: string;
  role: 'admin' | 'customer' | 'agent';
  created_at?: string;
  updated_at?: string;
}
