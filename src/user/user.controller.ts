import { Controller, Get, Post, Put, Body, Param, Query, NotFoundException } from '@nestjs/common';
import { CreateUserDto } from './dto/create-user.dto';
import { updateUserDto } from './dto/update-user.dto';
import { UserService } from './user.service';

@Controller('user')
export class UserController {
    constructor(private readonly userService: UserService) {}

    //  @Get(all)       -------       /user/all
    //  @Get(:id)       -------       /user/:id  -> ddynamic segment
    //  @Post()         -------       /user
    //  @Put(id)        -------       /user/:id
    //  @Delete(id)     -------       /user/:id


    @Get()                                                      //GET /user
    //query parameters
    getUsers(@Query('name') name: string) {
        return this.userService.findAllUsers(name);
    }

    @Get(':id')                                                 //GET /user/:id
    getUserById(@Param('id') id: string) {
        const users = [
            { id: 1, name: 'Aniket' },
            { id: 2, name: 'Aniket 2' }
        ];

        const user = users.find((user) => user.id === Number(id));

        if (!user) {
            throw new NotFoundException('User not found');
        }

        return user;
    }

    @Post()                                                     //POST /user
    createUser(@Body() CreateUserDto: CreateUserDto) {
        return { 
            data: CreateUserDto, 
            message: 'User created successfully' 
        };
    }



    @Put(':id')                                                 //PUT /user/:id
    updateUser(@Param('id') id: string, @Body() updateUserDto: updateUserDto) {
        return { 
            data: updateUserDto, 
            message: 'User updated successfully' 
        };
    }

}
