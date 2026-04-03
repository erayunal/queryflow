import { Column, CreateDateColumn, PrimaryColumn, UpdateDateColumn, VersionColumn } from 'typeorm';

export abstract class BaseEntity {
    @PrimaryColumn({
        type: 'bigint',
        default: () => "nextval('global_id_seq')"
    })
    id!: number;

    @VersionColumn({ default: 0 })
    version!: number;

    @CreateDateColumn()
    createdAt: Date;

    @UpdateDateColumn()
    updatedAt: Date;

    @Column({ default: true })
    isActive: boolean;
}
