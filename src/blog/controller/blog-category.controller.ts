import {
  Body,
  Controller,
  Delete,
  Get,
  Param,
  Post,
  Put,
  Query,
} from '@nestjs/common';
import { ApiTags } from '@nestjs/swagger';
import { BlogCategoryService } from '../services/blog-category.service.js';
import { BlogCategoryQuery } from '../dtos/blog-category-query.js';
import { CreateCategoryDto } from '../dtos/blog-category.dto.js';

@ApiTags('BlogCategory')
@Controller('blog-category')
export class BlogCategoryController {
  constructor(private readonly blogCategoryService: BlogCategoryService) {}
  @Get()
  findAll(@Query() queryParams: BlogCategoryQuery) {
    return this.blogCategoryService.findAll(queryParams);
  }

  @Post()
  create(@Body() body: CreateCategoryDto) {
    return this.blogCategoryService.create(body);
  }

  @Get(':id')
  findOne(@Param('id') id: string) {
    return this.blogCategoryService.findOne(id);
  }

  @Put(':id')
  update(@Param('id') id: string, @Body() body: CreateCategoryDto) {
    return this.blogCategoryService.update(id, body);
  }

  @Delete(':id')
  delete(@Param('id') id: string) {
    return this.blogCategoryService.delete(id);
  }
}
