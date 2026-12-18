import { IsNotEmpty, IsString, Matches } from 'class-validator';

export class CreateBlogDto {
  @IsString()
  @IsNotEmpty()
  @Matches(/\S/, { message: 'Title cannot contain only spaces' })
  title: string;

  @IsString()
  @IsNotEmpty()
  @Matches(/\S/, { message: 'Title cannot contain only spaces' })
  content: string;

  @IsString()
  @IsNotEmpty()
  @Matches(/\S/, { message: 'Title cannot contain only spaces' })
  author: string;

  @IsString()
  @IsNotEmpty()
  category: string;
}
