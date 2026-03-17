import { Controller } from '@nestjs/common';
import { BaseController } from '../../common/abstract/base.controller';
import { Report } from './report.entity';
import { ReportService } from './report.service';

@Controller('report')
export class ReportController extends BaseController<Report, any> { // DTO olarak 'any' kullandım, projenize göre özelleştirebilirsiniz
    constructor(private readonly reportService: ReportService) {
        super(reportService);
    }
}
