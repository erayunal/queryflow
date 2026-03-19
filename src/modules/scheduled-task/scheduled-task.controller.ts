import { Controller, Get, Param, Post } from '@nestjs/common';
import {BaseController} from '../../common/abstract/base.controller';
import {ScheduledTask} from './scheduled-task.entity';
import {ScheduledTaskService} from './scheduled-task.service';

@Controller('scheduledTask')
export class ScheduledTaskController extends BaseController<ScheduledTask, any> {
    constructor(private readonly scheduledTaskService: ScheduledTaskService) {
        super(scheduledTaskService);
    }

    @Post('start/:id')
    async runTask(@Param('id') id: number): Promise<string> {
        await this.scheduledTaskService.startTask(id);
        return Promise.resolve('Task unscheduled successfully');
    }

    @Post('stop/:id')
    async unscheduleTask(@Param('id') id: number): Promise<string> {
        this.scheduledTaskService.unscheduleTask(id);
        return Promise.resolve('Task unscheduled successfully');
    }

    @Get('getTimeout/:id')
    async getTimeout(@Param('id') id: number): Promise<any> {
        const timeout = this.scheduledTaskService.getTimeout(id);
        return Promise.resolve(timeout);
    }

}
