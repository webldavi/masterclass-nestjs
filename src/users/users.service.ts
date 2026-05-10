import { Injectable } from "@nestjs/common";
import { CreateUserData } from "./interfaces/users.interfaces";
import { UsersRepository } from "./users.repository";

@Injectable()
export class UsersService {
    constructor(private readonly userRepository: UsersRepository) { }

    async create(data: CreateUserData) {
        const user = await this.userRepository.create(data)

        return user
    }
}