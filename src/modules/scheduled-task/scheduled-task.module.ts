import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { ScheduledTaskService } from './scheduled-task.service';
import { ScheduledTaskController } from './scheduled-task.controller';
import { ScheduledTask } from './scheduled-task.entity';
import { DynamicSchedulerService } from '../../common/scheduler/scheduler.service';
import { TaskExecutorFactory } from "../../tasks/executors/task-executor.factory";
import { NullPointerExceptionReportExecutor } from "../../tasks/null-pointer-exception-report.executor";
import { SchedulerRegistry } from "@nestjs/schedule";

@Module({
    imports: [
        TypeOrmModule.forFeature([ScheduledTask])
    ],
    controllers: [ScheduledTaskController],
    providers: [
        ScheduledTaskService,
        TaskExecutorFactory,
        DynamicSchedulerService,
        NullPointerExceptionReportExecutor,
        SchedulerRegistry
    ],
    exports: [ScheduledTaskService]
})
export class ScheduledTaskModule {}
