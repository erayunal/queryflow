import {
    PrimaryGeneratedColumn,
    CreateDateColumn,
    UpdateDateColumn,
    Column,
    PrimaryColumn,
    VersionColumn
} from 'typeorm';

export abstract class BaseEntity {
    @PrimaryGeneratedColumn("increment")
    @PrimaryColumn({ type: 'bigint' })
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
