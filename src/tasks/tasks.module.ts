import { Module } from '@nestjs/common';
import { TaskExecutorFactory } from './executors/task-executor.factory';
import { NullPointerExceptionReportExecutor } from './null-pointer-exception-report.executor';

@Module({
  providers: [
    TaskExecutorFactory,
    NullPointerExceptionReportExecutor
    // Gelecekte eklenecek diğer executor'lar buraya gelecek
  ],
  exports: [TaskExecutorFactory],
})
export class TasksModule {}
