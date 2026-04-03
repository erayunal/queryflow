import { Module } from '@nestjs/common';
import { ReportService } from "./report.service";
import { TypeOrmModule } from "@nestjs/typeorm";
import { Report } from "./report.entity";
import { ReportController } from "./report.controller";

@Module({
  imports: [
    TypeOrmModule.forFeature([Report])
  ],
  controllers: [ReportController],
  providers: [ReportService],
  exports: [ReportService],
})
export class ReportModule {}
