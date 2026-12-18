import { IsNotEmpty, IsString, Matches } from 'class-validator';

export class CreateCategoryDto {
  @IsString()
  @IsNotEmpty()
  @Matches(/\S/, { message: 'Title cannot contain only spaces' })
  title: string;

  @IsString()
  @IsNotEmpty()
  @Matches(/\S/, { message: 'Title cannot contain only spaces' })
  content: string;
}
