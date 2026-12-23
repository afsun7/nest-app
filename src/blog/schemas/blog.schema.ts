import { Prop, Schema, SchemaFactory } from '@nestjs/mongoose';
import { HydratedDocument, Types } from 'mongoose';
import { BlogCategory } from './blog.category.js';

export type BlogDocument = HydratedDocument<Blog>;

@Schema({ timestamps: true })
export class Blog {
  //@Prop() مشخص می‌کند که هر property یک فیلد در سند MongoDB است.
  @Prop()
  title: string;

  @Prop()
  content: string;

  @Prop()
  author: string;

  @Prop()
  image: string;

  @Prop({
    type: Types.ObjectId,
    ref: BlogCategory.name,
    required: true,
  })
  category: Types.ObjectId;
}

export const BlogSchema = SchemaFactory.createForClass(Blog);
