import { NestFactory } from '@nestjs/core';
import { AppModule } from './app.module.js';
import { DocumentBuilder, SwaggerModule } from '@nestjs/swagger';

async function bootstrap() {
  const app = await NestFactory.create(AppModule);
  app.enableCors();
  // config swagger
  const config = new DocumentBuilder()
    .setTitle('Nest App')
    .setVersion('1.0')
    .addBearerAuth()
    .build();
  const document = SwaggerModule.createDocument(app, config);
  // create address for swagger
  SwaggerModule.setup('/documentation', app, document);
  await app.listen(process.env.PORT ?? 3000);
}
await bootstrap();
