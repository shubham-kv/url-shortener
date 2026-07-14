import { Module } from '@nestjs/common';
import { ConfigModule, ConfigType } from '@nestjs/config';
import { TypeOrmModule } from '@nestjs/typeorm';

import { DbConfig } from './DbConfig';

@Module({
  imports: [
    ConfigModule.forRoot({
      load: [DbConfig],
    }),
    TypeOrmModule.forRootAsync({
      imports: [ConfigModule.forFeature(DbConfig)],
      inject: [DbConfig.KEY],
      useFactory: (dbConfig: ConfigType<typeof DbConfig>) => ({
        type: 'postgres',
        url: dbConfig.url,
        autoLoadEntities: true,
        synchronize: process.env.NODE_ENV !== 'production',
      }),
    }),
  ],
})
export class DbModule {}
