import { IsEnum, IsNotEmpty, IsString } from 'class-validator';
import { LogType } from '../../schema/log.schema.js';

export class LogDto {
  @IsNotEmpty()
  @IsString()
  content: string;

  @IsNotEmpty()
  @IsEnum(LogType)
  type: LogType;
}
