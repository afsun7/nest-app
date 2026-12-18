import { Injectable, NotFoundException } from '@nestjs/common';
import { CreateBlogDto } from '../dtos/blog.dto.js';
import { InjectModel } from '@nestjs/mongoose';
import { Model } from 'mongoose';
import { BlogQueryDto, Sort } from '../dtos/bloq-query.dto.js';
import { BlogCategory } from '../schemas/blog.category.js';
import { BlogCategoryQuery } from '../dtos/blog-category-query.js';
import { CreateCategoryDto } from '../dtos/blog-category.dto.js';

@Injectable()
export class BlogCategoryService {
  constructor(
    @InjectModel(BlogCategory.name)
    private readonly blogCategoryModel: Model<BlogCategory>,
  ) {}

  async findAll(
    queryParams: BlogCategoryQuery,
    selectedObject: any = { __v: 0 },
  ) {
    const { limit = 5, page = 1, title, sort } = queryParams;
    //$regex: جستجوی بخشی از متن را انجام می‌دهد.
    //$options: 'i': جستجو را به حروف بزرگ و کوچک حساس نمی‌کند (Case Insensitive).
    const filter = title ? { title: { $regex: title, $options: 'i' } } : {};

    const sortOptions: Record<Sort, Record<string, 1 | -1>> = {
      [Sort.Title]: { title: 1 },
      [Sort.CreatedAt]: { createdAt: -1 },
      [Sort.UpdatedAt]: { updatedAt: -1 },
    };

    const blogs = await this.blogCategoryModel
      .find(filter)
      .skip((page - 1) * limit)
      .select(selectedObject)
      .sort(sort ? sortOptions[sort] : { createdAt: -1 })
      .limit(limit!)
      .exec();

    const count = await this.blogCategoryModel.countDocuments();
    return { count, blogs };
  }
  async findOne(id: string) {
    const blog = await this.blogCategoryModel
      .findOne({ _id: id })
      .select({ __v: 0 })
      .exec();
    if (blog) return blog;
    else throw new NotFoundException();
  }

  async create(body: CreateCategoryDto) {
    return this.blogCategoryModel.create(body);
  }

  async update(id: string, body: CreateCategoryDto) {
    // const blog = await this.findOne(id);
    // Object.assign(blog, body);
    // return blog.save();
    const blog = await this.blogCategoryModel.findByIdAndUpdate(id, body, {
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
