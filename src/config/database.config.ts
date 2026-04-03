import { registerAs } from '@nestjs/config';
import { join } from 'path';
import { SnakeNamingStrategy } from 'typeorm-naming-strategies';

/**
 * Veritabanı yapılandırma ayarları
 * Çevresel değişkenlerden PostgreSQL bağlantı bilgilerini alır
 */
export default registerAs('database', () => ({
  type: 'postgres',
  host: process.env.DB_HOST || 'localhost',
  port: parseInt(process.env.DB_PORT || '5432', 10),
  username: process.env.DB_USERNAME || 'postgres',
  password: process.env.DB_PASSWORD || 'Qa130859',
  database: process.env.DB_NAME || 'queryflow',
  entities: [ join(__dirname, '..', 'modules', '**', '*.entity.{ts,js}') ],
  synchronize: false, // Manuel senkronizasyon yapılacak
  logging: process.env.NODE_ENV !== 'production',
  namingStrategy: new SnakeNamingStrategy()
}));
