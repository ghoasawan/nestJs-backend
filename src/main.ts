import { NestFactory } from '@nestjs/core';
import { AppModule } from './app.module';
<<<<<<< HEAD
import cookieParser from 'cookie-parser';
=======
const cookieParser = require('cookie-parser');
>>>>>>> e99e4d8 (product categories features added)
import { ValidationPipe } from '@nestjs/common';

async function bootstrap() {
  const app = await NestFactory.create(AppModule);

<<<<<<< HEAD
  app.use(cookieParser());

=======

  app.use(cookieParser());


>>>>>>> e99e4d8 (product categories features added)
  app.useGlobalPipes(
    new ValidationPipe({
      whitelist: true,
      forbidNonWhitelisted: false,
      transform: true,
    }),
  );

<<<<<<< HEAD
=======
  
>>>>>>> e99e4d8 (product categories features added)
  await app.listen(process.env.PORT ?? 3000);
}
bootstrap();
