import { Injectable } from '@nestjs/common';
import { BaseService } from "../../common/abstract/base.service";
import { Repository } from "typeorm";
import { InjectRepository } from "@nestjs/typeorm";
import { Users } from "./users.entity";
import * as bcrypt from 'bcrypt';

@Injectable()
export class UsersService extends BaseService<Users> {
    constructor(
        @InjectRepository(Users)
        private userRepository: Repository<Users>
    ) {
        super(userRepository);
    }

    async findByUsername(username: string): Promise<Users | null> {
        return await this.userRepository.findOne({where: {username}});
    }

    async changePassword(userId: string, newPassword: string): Promise<void> {
        const hashedPassword = await bcrypt.hash(newPassword, 10);
        await this.userRepository.update(userId, { password: hashedPassword });
    }
}
