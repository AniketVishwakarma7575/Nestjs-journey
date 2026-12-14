import {PartialType} from '@nestjs/mapped-type';
import {CreateUserDto} from './create-user.dto';


export class updateUserDto extends PartialType(CreateUserDto){}