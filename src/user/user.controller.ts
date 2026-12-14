import { Controller, Get } from '@nestjs/common';

@Controller('user')
export class UserController {
    //  @Get(all)       -------       /user/all
    //  @Get(:id)       -------       /user/:id  -> ddynamic segment
    //  @Post()         -------       /user
    //  @Put(id)        -------       /user/:id
    //  @Delete(id)     -------       /user/:id


    @Get()
    getUsers() {
        return [
            { id: 1, name: 'Aniket' },
            { id: 2, name: 'Aniket' }
        ]
    }
}
