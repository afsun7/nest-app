import { Injectable, NotFoundException } from '@nestjs/common';
import { CreateBlogDto } from './dtos/blog.dto.js';

@Injectable()
export class BlogService {
  private blogs = [
    { _id: 1, title: 'title1', content: 'content1', author: 'author1' },
    { _id: 2, title: 'title2', content: 'content2', author: 'author2' },
    { _id: 3, title: 'title3', content: 'content3', author: 'author3' },
  ];

  findAll() {
    return this.blogs;
  }
  findOne(id: string) {
    const blog = this.blogs.find((item) => item._id.toString() == id);
    if (blog) return blog;
    else throw new NotFoundException();
  }

  create(body: CreateBlogDto) {
    const newBlog = {
      _id: this.blogs.length + 1,
      ...body,
    };
    this.blogs.push(newBlog);
    return newBlog;
  }

  update(id: string, body: CreateBlogDto) {
    const blog = this.findOne(id);
    Object.assign(blog, body);
    return blog;
  }

  delete(id: string) {
    this.findOne(id);

    this.blogs = this.blogs.filter((item) => item._id.toString() !== id);

    return { message: 'Blog deleted successfully' };
  }
}
