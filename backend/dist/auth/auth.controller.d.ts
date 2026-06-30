import { AuthService } from './auth.service';
import { UsersService } from '../users/users.service';
export declare class AuthController {
    private readonly authService;
    private readonly usersService;
    constructor(authService: AuthService, usersService: UsersService);
    login(body: {
        email: string;
        password: string;
    }): unknown;
    register(body: {
        name: string;
        email: string;
        password: string;
        role?: 'admin' | 'user';
    }): unknown;
    me(req: any): unknown;
}
