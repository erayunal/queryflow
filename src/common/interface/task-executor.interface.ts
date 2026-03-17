import { ScheduledTask } from "../../modules/scheduled-task/scheduled-task.entity";


export interface ITaskExecutor {
    execute(task: ScheduledTask): Promise<void>;
}
