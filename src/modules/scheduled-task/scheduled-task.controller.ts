import {Controller} from '@nestjs/common';
import {BaseController} from '../../common/abstract/base.controller';
import {ScheduledTask} from './scheduled-task.entity';
import {ScheduledTaskService} from './scheduled-task.service';

@Controller('scheduledTask')
export class ScheduledTaskController extends BaseController<ScheduledTask, any> {
    constructor(private readonly scheduledTaskService: ScheduledTaskService) {
        super(scheduledTaskService);
    }
}
