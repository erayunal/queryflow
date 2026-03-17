import { Injectable, Logger } from '@nestjs/common';
import { ScheduledTask } from '../../modules/scheduled-task/scheduled-task.entity';
import { NullPointerExceptionReportExecutor } from "../null-pointer-exception-report.executor";
import { ITaskExecutor } from "../../common/interface/task-executor.interface";


@Injectable()
export class TaskExecutorFactory {
    private readonly logger = new Logger(TaskExecutorFactory.name);

    constructor(
        private readonly nullPointerExceptionReport: NullPointerExceptionReportExecutor
    ) {}

    getExecutor(task: ScheduledTask): ITaskExecutor {
        const type = task.type;
        
        this.logger.debug(`Getting executor for task type: ${type}`);

        switch (type) {
            case "NULL_POINTER_EXCEPTION_REPORT":
                return this.nullPointerExceptionReport;
            default:
                this.logger.error(`Unknown task type: ${type}`);
                throw new Error(`Executor not found for task type: ${type}`);
        }
    }
}
