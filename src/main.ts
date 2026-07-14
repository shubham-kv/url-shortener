import { NestFactory } from '@nestjs/core';
import { ConfigType } from '@nestjs/config';

import { AppConfig } from '@config/app';
import { AppModule } from '@modules/app';
import { Logger } from '@nestjs/common';

async function bootstrap() {
  const app = await NestFactory.create(AppModule);
  const appConfig: ConfigType<typeof AppConfig> = app.get(AppConfig.KEY);

  const host = 'localhost';
  const port = appConfig.port;
  const logger = new Logger('Main');

  await app.listen(port, () => {
    logger.log(`Server running on http://${host}:${port}/`);
  });
}

bootstrap().catch(console.error);
