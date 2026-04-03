import { Module, OnModuleInit } from '@nestjs/common';
import { AppController } from './app.controller';
import { AppService } from './app.service';
import { ConfigModule, ConfigService } from "@nestjs/config";
import { TypeOrmModule } from "@nestjs/typeorm";
import databaseConfig from "./config/database.config";
import { ModulesModule } from './modules/modules.module';
import { APP_GUARD } from '@nestjs/core';
import { JwtAuthGuard } from './modules/auth/jwt-auth.guard';
import { DataSource } from 'typeorm';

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

        ModulesModule
    ],
    controllers: [AppController],
    providers: [
        AppService,
        {
            provide: APP_GUARD,
            useClass: JwtAuthGuard,
        },
    ],
})
export class AppModule implements OnModuleInit {
    constructor(private dataSource: DataSource) {}

    async onModuleInit() {
        await this.dataSource.query(`CREATE SEQUENCE IF NOT EXISTS global_id_seq START 1;`);
        console.log("Global sequence 'global_id_seq' ensured.");
    }
}
