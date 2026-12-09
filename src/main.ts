import { NestFactory } from '@nestjs/core';
import { AppModule } from './app.module.js';
import { DocumentBuilder, SwaggerModule } from '@nestjs/swagger';
import { ValidationPipe } from '@nestjs/common';

async function bootstrap() {
  const app = await NestFactory.create(AppModule);
  app.enableCors();
  app.useGlobalPipes(
    new ValidationPipe({
      //این گزینه باعث می‌شود اطلاعات ورودی بر اساس تایپ تعریف‌شده در دی تی او به کلاس موردنظر تبدیل شوند.
      // body instanceof CreateBlogDto
      transform: true,
      // اگر کاربر اطلاعات اضافه تر ارسال کند با استفاده از پروپرتی زیر ان را حذف میکند
      whitelist: true,
      //وجود فیلد غیرمجاز باعث خطا می‌شود.
      forbidNonWhitelisted: true,
      //تبدیل ضمنی مقادیر به Type تعریف‌شده را فعال می‌کند
      transformOptions: { enableImplicitConversion: true },
    }),
  );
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
