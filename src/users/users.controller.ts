import { Body, Controller, Post } from "@nestjs/common";
import { CreateUserBody } from "./dtos/create-user.dto";
import { UsersService } from "./users.service";

@Controller('users')
export class UsersController {
    constructor(private readonly usersService: UsersService) { }

    @Post('create')
    async createUser(@Body() data: CreateUserBody) {
        return this.usersService.create(data)
    }
}