import { Module } from '@nestjs/common';
import { AppController } from './app.controller';
import { AppService } from './app.service';
import { ScheduledTaskModule } from "./modules/scheduled-task/scheduled-task.module";
import { ConfigModule, ConfigService } from "@nestjs/config";
import { TypeOrmModule } from "@nestjs/typeorm";
import databaseConfig from "./config/database.config";

@Module({
    imports: [
        // Yapılandırma modülü
        ConfigModule.forRoot({
            isGlobal: true,
            load: [databaseConfig],
        }),

        // TypeORM yapılandırması
        TypeOrmModule.forRootAsync({
            imports: [ConfigModule],
            useFactory: (configService: ConfigService) => {
                const dbConfig = configService.get('database');
                console.log(dbConfig)
                return {...dbConfig};
            },
            inject: [ConfigService],
        }),

        ScheduledTaskModule
    ],
    controllers: [AppController],
    providers: [AppService],
})
export class AppModule {
}
