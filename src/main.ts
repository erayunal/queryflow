import { NestFactory } from '@nestjs/core';
import { AppModule } from './app.module';
import { DataSource } from 'typeorm';

async function bootstrap() {
  const app = await NestFactory.create(AppModule);
  
  // Sequence'i oluştur ve veritabanını senkronize et
  const dataSource = app.get(DataSource);
  await dataSource.query(`CREATE SEQUENCE IF NOT EXISTS global_id_seq START 1;`);

  if (process.env.NODE_ENV !== 'production') {
    await dataSource.synchronize();
    console.log('Database synchronized.');
  }

  await app.listen(process.env.PORT ?? 3000);
}
bootstrap();
