import { Injectable, Logger } from '@nestjs/common';
import { SchedulerRegistry } from '@nestjs/schedule';
import { CronJob } from 'cron';

@Injectable()
export class DynamicSchedulerService {
    private readonly logger = new Logger(DynamicSchedulerService.name);

    constructor(private readonly schedulerRegistry: SchedulerRegistry) {}

    addCronJob(name: string, cronExpression: string, job: () => void) {
        const cronJob = new CronJob(cronExpression, job);

        this.schedulerRegistry.addCronJob(name, cronJob);
        cronJob.start();

        this.logger.warn(`Job ${name} added with cron expression ${cronExpression}`);
    }

    deleteCronJob(name: string) {
        if (this.schedulerRegistry.doesExist('cron', name)) {
            this.schedulerRegistry.deleteCronJob(name);
            this.logger.warn(`Job ${name} deleted.`);
        } else {
            this.logger.warn(`Job ${name} not found.`);
        }
    }

    getCrons() {
        const jobs = this.schedulerRegistry.getCronJobs();
        jobs.forEach((value, key) => {
            let next;
            try {
                next = value.nextDate().toJSDate();
            } catch (e) {
                next = 'error: next fire date is in the past!';
                this.logger.error(e.message)
            }
            this.logger.log(`job: ${key} -> next: ${next}`);
        });
        return jobs;
    }

    getCron(name: string) {
        return this.schedulerRegistry.getCronJob(name);
    }

    getTimeout(name: string) {
        const cron = this.getCron(name);
        return cron.nextDate().toJSDate();
    }

    updateCronJob(name: string, cronExpression: string, job: () => void) {
        this.deleteCronJob(name);
        this.addCronJob(name, cronExpression, job);
        this.logger.warn(`Job ${name} updated with new cron expression ${cronExpression}`);
    }
}
