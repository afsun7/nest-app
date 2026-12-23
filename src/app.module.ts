import { Module } from '@nestjs/common';
import { AppController } from './app.controller.js';
import { AppService } from './app.service.js';
import { BlogModule } from './blog/blog.module.js';
import { MongooseModule } from '@nestjs/mongoose';
import { ServeStaticModule } from '@nestjs/serve-static';
import { join } from 'node:path';

@Module({
  imports: [
    BlogModule,
    MongooseModule.forRoot('mongodb://localhost:27017/nest-app'),
    ServeStaticModule.forRoot({
      //process.cwd() مسیر اصلی پروژه را برمی‌گرداند.
      rootPath: join(process.cwd(), 'files'),
      serveRoot: '/files',
    }),
  ],
  controllers: [AppController],
  providers: [AppService],
})
export class AppModule {}
