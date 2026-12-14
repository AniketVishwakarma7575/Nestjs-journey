import { Injectable } from '@nestjs/common';
import { UserLogger } from './user.logger';

interface User {
    id: number;
    name: string;
    email: string;
}

@Injectable()
export class UserService {

    constructor(private readonly logger: UserLogger) {}

    private users: User[] = [
        { id: 1, name: 'Aniket', email: 'aniket@example.com' },
        { id: 2, name: 'Aniket 2', email: 'vijay@example.com' }
    ];

    findAllUsers(name: string = '') {
        this.logger.log(`Fetching users with name filter: ${name}`);
        return this.users.filter((user) =>
            user.name.toLowerCase().includes(name.toLowerCase())
        );
    }   
}
