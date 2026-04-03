import { Body, Controller, Post, Request } from "@nestjs/common";
import { BaseController } from "../../common/abstract/base.controller";
import { UsersService } from "./users.service";
import { Users } from "./users.entity";

@Controller('users')
export class UsersController extends BaseController<Users, any> {
    constructor(private readonly usersService: UsersService) {
        super(usersService);
    }

    @Post('change-password')
    async changePassword(@Request() req, @Body('password') password: string) {
        if(!req.user.userId){
            throw new Error('User not found! Please login again.');
        }
        // req.user.userId jwt token'dan gelir.
        return this.usersService.changePassword(req.user.userId, password);
    }
}
