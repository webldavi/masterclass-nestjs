import { Injectable } from "@nestjs/common";
import { PrismaService } from "../database/prisma.service";
import { CreateUserData } from "./interfaces/users.interfaces";
import { randomUUID } from "crypto";

@Injectable()
export class UsersRepository {
    constructor(private readonly prisma: PrismaService) { }

    async create(data: CreateUserData) {
        return this.prisma.user.create({
            data: {
                id: randomUUID(),
                ...data
            }
        })
    }
}