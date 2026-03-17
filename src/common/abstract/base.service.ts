import { Repository } from 'typeorm';
import { BaseEntity } from './base.entity';
import { NotFoundException } from '@nestjs/common';

export abstract class BaseService<T extends BaseEntity> {
    constructor(private readonly repository: Repository<T>) {}

    async findAll(): Promise<T[]> {
        return this.repository.find();
    }

    async findOne(id: string): Promise<T> {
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

    async update(id: string, updateDto: any): Promise<T> {
        const entity = await this.findOne(id);
        Object.assign(entity, updateDto);
        return this.repository.save(entity as any);
    }

    async remove(id: string): Promise<void> {
        const entity = await this.findOne(id);
        await this.repository.remove(entity);
    }
}
