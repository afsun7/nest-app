import { ApiProperty } from '@nestjs/swagger';
import { Allow, IsOptional, IsString } from 'class-validator';

export class UploadFilesDto {
  @ApiProperty({
    type: 'array',
    required: true,
    items: {
      type: 'string',
      format: 'binary',
    },
  })
  @Allow() // فقط برای اینکه ValidationPipe به این فیلد ایراد نگیرد
  files: any[];

  @IsOptional()
  @IsString()
  folder?: string;
}
