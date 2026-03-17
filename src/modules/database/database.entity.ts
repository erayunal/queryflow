import { Entity, Column } from 'typeorm';
import { BaseEntity } from '../../common/abstract/base.entity';

@Entity()
export class DatabaseConnection extends BaseEntity {
    @Column()
    name: string; // Örn: "Prod DB", "Log DB"

    @Column()
    type: string; // 'postgres', 'mysql', 'mssql', 'oracle'

    @Column({ type: 'jsonb' })
    config: any; // { host, port, username, password, database }
}
