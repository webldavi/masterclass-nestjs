import { Module } from '@nestjs/common';
import { UsersService } from './users.service';
import { PrismaService } from '../database/prisma.service';
import { UsersRepository } from './users.repository';
import { UsersController } from './users.controller';

@Module({
    controllers: [UsersController],
    providers: [UsersService, PrismaService, UsersRepository]
})
export class UsersModule { }
