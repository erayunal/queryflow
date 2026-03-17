import { Get, Post, Body, Param, Put, Delete, UsePipes, ValidationPipe } from '@nestjs/common';
import { BaseService } from './base.service';
import { BaseEntity } from './base.entity';
import { BaseDto } from './base.dto';

export abstract class BaseController<T extends BaseEntity, Dto extends BaseDto> {
    constructor(private readonly baseService: BaseService<T>) {}

    @Get()
    async findAll(): Promise<T[]> {
        return this.baseService.findAll();
    }

    @Get(':id')
    async findOne(@Param('id') id: string): Promise<T> {
        return this.baseService.findOne(id);
    }

    @Post()
    @UsePipes(new ValidationPipe({ transform: true, whitelist: true }))
    async create(@Body() createDto: Dto): Promise<T> {
        return this.baseService.create(createDto);
    }

    @Put(':id')
    @UsePipes(new ValidationPipe({ transform: true, whitelist: true }))
    async update(@Param('id') id: string, @Body() updateDto: Dto): Promise<T> {
        return this.baseService.update(id, updateDto);
    }

    @Delete(':id')
    async remove(@Param('id') id: string): Promise<void> {
        return this.baseService.remove(id);
    }
}
