import { Prop, Schema, SchemaFactory } from '@nestjs/mongoose';
import { HydratedDocument, Types } from 'mongoose';

export type LogDocument = HydratedDocument<Log>;
export enum LogType {
  Error = 'error',
}
@Schema({ timestamps: true })
export class Log {
  @Prop()
  content: string;
  @Prop()
  type: LogType;
}

export const LogSchema = SchemaFactory.createForClass(Log);
