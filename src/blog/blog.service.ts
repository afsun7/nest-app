import { Injectable, NotFoundException } from '@nestjs/common';
import { CreateBlogDto } from './dtos/blog.dto.js';
import { InjectModel } from '@nestjs/mongoose';
import { Blog } from './schemas/blog.schema.js';
import { Model } from 'mongoose';
import { BlogQueryDto } from './dtos/bloq-query.dto.js';

@Injectable()
export class BlogService {
  constructor(
    @InjectModel(Blog.name) private readonly blogModel: Model<Blog>,
  ) {}

  async findAll(queryParams: BlogQueryDto) {
    const { limit = 5, page = 1, title } = queryParams;
    //$regex: جستجوی بخشی از متن را انجام می‌دهد.
    //$options: 'i': جستجو را به حروف بزرگ و کوچک حساس نمی‌کند (Case Insensitive).
    const filter = title ? { title: { $regex: title, $options: 'i' } } : {};
    const blogs = await this.blogModel
      .find(filter)
      .skip((page - 1) * limit)
      .limit(limit!)
      .exec();

    const count = await this.blogModel.countDocuments();
    return { count, blogs };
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
