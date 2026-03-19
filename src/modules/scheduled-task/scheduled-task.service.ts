import { Injectable, Logger } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { BaseService } from '../../common/abstract/base.service';
import { ScheduledTask } from './scheduled-task.entity';

import { TaskExecutorFactory } from '../../tasks/executors/task-executor.factory';
import { DynamicSchedulerService } from "../../common/scheduler/scheduler.service";

@Injectable()
export class ScheduledTaskService extends BaseService<ScheduledTask> {
    private readonly logger = new Logger(ScheduledTaskService.name);

    constructor(
        @InjectRepository(ScheduledTask)
        private readonly scheduledTaskRepository: Repository<ScheduledTask>,
        private readonly schedulerService: DynamicSchedulerService,
        private readonly taskExecutorFactory: TaskExecutorFactory
    ) {
        super(scheduledTaskRepository);
    }

    async onModuleInit() {
        this.logger.log('Initializing scheduled tasks...');
        const tasks = await this.findAll({ isActive: true, runOnStartup: true });
        tasks.forEach(task => {
            if (task.isActive && task.runOnStartup) {
                this.runTask(task);
            }
        });
        await Promise.resolve();
    }

    async remove(id: number): Promise<void> {
        this.unscheduleTask(id);
        return super.remove(id);
    }

    runTask(task: ScheduledTask) {
        const job = async () => {
            this.logger.log(`Executing task: ${task.name}_${task.id}`);
            const executor = this.taskExecutorFactory.getExecutor(task);
            await executor.execute(task);
        };

        const cronExpression = [task.second, task.minute, task.hour, task.day, task.weekDay, task.month].join(" ");
        this.schedulerService.addCronJob(`task_${task.id}`, cronExpression, job);
    }

    async startTask(taskId: number) {
        const task = await this.findOne(taskId);
        this.runTask(task);
    }

    unscheduleTask(taskId: number) {
        this.schedulerService.deleteCronJob(`task_${taskId}`);
    }

    // Override update to handle rescheduling
    async update(id: number, updateDto: any): Promise<ScheduledTask> {
        const updatedTask = await super.update(id, updateDto);
        if (updatedTask.isActive) {
            this.unscheduleTask(updatedTask.id);
            this.runTask(updatedTask);
        } else {
            this.unscheduleTask(updatedTask.id);
        }
        return updatedTask;
    }
    
    async getTimeout(id: number){
        const scheduledTask = await this.findOne(id);
        const timeout = this.schedulerService.getTimeout(`task_${scheduledTask.id}`);
        return Promise.resolve(timeout);
    }

}
