import { ApiProperty } from '@nestjs/swagger';
import { Allow, IsOptional, IsString } from 'class-validator';

export class UploadFileDto {
  @ApiProperty({
    type: 'string',
    format: 'binary',
    required: true,
  })
  @Allow() // فقط برای اینکه ValidationPipe به این فیلد ایراد نگیرد
  file: any;

  @IsOptional()
  @IsString()
  folder?: string;
}
