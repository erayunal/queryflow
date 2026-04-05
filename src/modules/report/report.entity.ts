import { Column, Entity } from 'typeorm';
import { BaseEntity } from '../../common/abstract/base.entity';

@Entity()
export class Report extends BaseEntity {
    @Column()
    title: string;

    @Column("text")
    query: string;

    @Column()
    recipientEmail: string;
}
