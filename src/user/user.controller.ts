import { Controller, Get, Query } from '@nestjs/common';

@Controller('user')
export class UserController {
    //  @Get(all)       -------       /user/all
    //  @Get(:id)       -------       /user/:id  -> ddynamic segment
    //  @Post()         -------       /user
    //  @Put(id)        -------       /user/:id
    //  @Delete(id)     -------       /user/:id


    @Get()
    //query parameters
    getUsers(@Query('name') name:string) {
        return [
            { id: 1, name: 'Aniket' },
            { id: 2, name: 'Aniket' }
        ]
    }
}
