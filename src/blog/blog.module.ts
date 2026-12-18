import { Module } from '@nestjs/common';
import { BlogController } from './controller/blog.controller.js';
import { BlogService } from './services/blog.service.js';
import { MongooseModule } from '@nestjs/mongoose';
import { Blog, BlogSchema } from './schemas/blog.schema.js';
import { BlogCategory, BlogCategorySchema } from './schemas/blog.category.js';
import { BlogCategoryController } from './controller/blog-category.controller.js';
import { BlogCategoryService } from './services/blog-category.service.js';

@Module({
  imports: [
    MongooseModule.forFeature([
      {
        name: Blog.name,
        schema: BlogSchema,
      },
      {
        name: BlogCategory.name,
        schema: BlogCategorySchema,
      },
    ]),
  ],
  controllers: [BlogController, BlogCategoryController],
  providers: [BlogService, BlogCategoryService],
})
export class BlogModule {}
