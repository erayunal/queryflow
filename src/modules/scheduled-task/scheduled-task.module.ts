import { Module } from '@nestjs/common';
import { ScheduledTaskService } from './scheduled-task.service';
import { ScheduledTaskController } from './scheduled-task.controller';
import { DynamicSchedulerService } from '../../common/scheduler/scheduler.service';
import { TasksModule } from '../../tasks/tasks.module';
import { ScheduledTask } from "./scheduled-task.entity";
import { TypeOrmModule } from "@nestjs/typeorm";
import { SchedulerRegistry } from "@nestjs/schedule";

@Module({
    imports: [
        TypeOrmModule.forFeature([ScheduledTask]),
        TasksModule
    ],
    controllers: [ScheduledTaskController],
    providers: [
        ScheduledTaskService,
        DynamicSchedulerService,
        SchedulerRegistry
    ],
    exports: [ScheduledTaskService]
})
export class ScheduledTaskModule {}
