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
import { CreateBlogDto } from './dtos/blog.dto.js';

@ApiTags('Blog')
@Controller('blog')
export class BlogController {
  @Get()
  findAll(@Query() queryParams: any) {
    return 'find all';
  }

  @Post()
  create(@Body() body: CreateBlogDto) {
    return body;
  }

  @Get('category')
  findAllCategory() {
    return 'find all category';
  }

  @Get(':id')
  findOne(@Param('id') id: string) {
    return id;
  }

  @Put(':id')
  update(@Param('id') id: string, @Body() body: CreateBlogDto) {
    return 'update';
  }

  @Delete(':id')
  delete(@Param('id') id: string) {
    return 'delete';
  }
}
