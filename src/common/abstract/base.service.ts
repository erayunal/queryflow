import { FindOptionsWhere, Repository } from 'typeorm';
import { BaseEntity } from './base.entity';
import { NotFoundException } from '@nestjs/common';

export abstract class BaseService<T extends BaseEntity> {
    constructor(private readonly repository: Repository<T>) {}

    async findAll(options?: FindOptionsWhere<T>): Promise<T[]> {
        return this.repository.find({
            where: { ...options, isActive: true } as FindOptionsWhere<T>,
        });
    }

    async findOne(id: number): Promise<T> {
        const entity = await this.repository.findOne({ where: { id } as any });
        if (!entity) {
            throw new NotFoundException(`Entity with id ${id} not found`);
        }
        return entity;
    }

    async create(createDto: any): Promise<T> {
        const entity = this.repository.create(createDto);
        return this.repository.save(entity as any);
    }

    async update(id: number, updateDto: any): Promise<T> {
        const entity = await this.findOne(id);
        Object.assign(entity, updateDto);
        return this.repository.save(entity as any);
    }

    async remove(id: number): Promise<void> {
        const entity = await this.findOne(id);
        await this.repository.remove(entity);
    }
}
