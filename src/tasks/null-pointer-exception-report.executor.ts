import { Injectable, Logger } from '@nestjs/common';
import { ITaskExecutor } from "../common/interface/task-executor.interface";
import { ScheduledTask } from "../modules/scheduled-task/scheduled-task.entity";

@Injectable()
export class NullPointerExceptionReportExecutor implements ITaskExecutor {
    private readonly logger = new Logger(NullPointerExceptionReportExecutor.name);

    async execute(task: ScheduledTask): Promise<void> {
        this.logger.log(`Executing SQL Query Task: ${task.name}`);
        return await Promise.resolve();
    }
}
