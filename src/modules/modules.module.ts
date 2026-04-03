import { Module } from '@nestjs/common';
import { AuthModule } from './auth/auth.module';
import { UsersModule } from './users/users.module';
import { ScheduledTaskModule } from './scheduled-task/scheduled-task.module';
import { ReportModule } from "./report/report.module";

const modules = [
    AuthModule,
    UsersModule,
    ScheduledTaskModule,
    ReportModule
]

@Module({
    imports: [...modules],
    exports: [...modules]
})
export class ModulesModule {}
