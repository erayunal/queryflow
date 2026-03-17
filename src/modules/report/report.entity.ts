import { Column, Entity, JoinTable, ManyToMany } from 'typeorm';
import { BaseEntity } from '../../common/abstract/base.entity';
import { DatabaseConnection } from "../database/database.entity";

@Entity()
export class Report extends BaseEntity {
    @Column()
    title: string;

    @Column("text")
    query: string;

    @ManyToMany(() => DatabaseConnection, { eager: true })
    @JoinTable()
    targetDatabases: DatabaseConnection[];

    @Column()
    recipientEmail: string;
}
