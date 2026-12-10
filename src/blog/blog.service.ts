import { Injectable, NotFoundException } from '@nestjs/common';
import { CreateBlogDto } from './dtos/blog.dto.js';
import { InjectModel } from '@nestjs/mongoose';
import { Blog } from './schemas/blog.schema.js';
import { Model } from 'mongoose';

@Injectable()
export class BlogService {
  constructor(
    @InjectModel(Blog.name) private readonly blogModel: Model<Blog>,
  ) {}
  private blogs = [
    { _id: 1, title: 'title1', content: 'content1', author: 'author1' },
    { _id: 2, title: 'title2', content: 'content2', author: 'author2' },
    { _id: 3, title: 'title3', content: 'content3', author: 'author3' },
  ];

  async findAll() {
    return await this.blogModel.find().exec();
  }
  async findOne(id: string) {
    const blog = await this.blogModel.findOne({ _id: id }).exec();
    if (blog) return blog;
    else throw new NotFoundException();
  }

  async create(body: CreateBlogDto) {
    return this.blogModel.create(body);
  }

  async update(id: string, body: CreateBlogDto) {
    // const blog = await this.findOne(id);
    // Object.assign(blog, body);
    // return blog.save();
    const blog = await this.blogModel.findByIdAndUpdate(id, body, {
      new: true,
    });
    if (!blog) throw new NotFoundException();
    return blog;
  }

  async delete(id: string) {
    const blog = await this.findOne(id);
    await blog.deleteOne();
    return { message: 'Blog deleted successfully' };
  }
}
