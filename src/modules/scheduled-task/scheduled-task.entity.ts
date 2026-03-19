import { Entity, Column } from 'typeorm';
import { BaseEntity } from '../../common/abstract/base.entity';

@Entity()
export class ScheduledTask extends BaseEntity {

    @Column()
    name: string;

    @Column()
    type: string;

    @Column()
    month: string;

    @Column()
    weekDay: string;

    @Column()
    day: string;

    @Column()
    hour: string;

    @Column()
    minute: string;

    @Column()
    second: string;

    @Column({ default: false })
    runOnStartup: boolean;

}
