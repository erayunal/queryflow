import { BaseEntity } from "../../common/abstract/base.entity";
import { Column, Entity, BeforeInsert } from "typeorm";
import * as bcrypt from 'bcrypt';

@Entity()
export class Users extends BaseEntity {
    @Column()
    username: string;

    @Column()
    firstName: string;

    @Column()
    lastName: string;

    @Column()
    password: string;

    @Column()
    email: string;

    @BeforeInsert()
    async hashPassword() {
        if (this.password) {
            this.password = await bcrypt.hash(this.password, 10);
        }
    }
}
