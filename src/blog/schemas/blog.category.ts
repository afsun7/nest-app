import { Prop, Schema, SchemaFactory } from '@nestjs/mongoose';
import { HydratedDocument } from 'mongoose';

export type BlogDocument = HydratedDocument<BlogCategory>;

@Schema({ timestamps: true })
export class BlogCategory {
  @Prop()
  title: string;

  @Prop()
  content: string;

  @Prop()
  image: string;
}

export const BlogCategorySchema = SchemaFactory.createForClass(BlogCategory);
