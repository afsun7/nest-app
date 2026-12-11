import { Prop, Schema, SchemaFactory } from '@nestjs/mongoose';
import { HydratedDocument } from 'mongoose';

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
}

export const BlogSchema = SchemaFactory.createForClass(Blog);
