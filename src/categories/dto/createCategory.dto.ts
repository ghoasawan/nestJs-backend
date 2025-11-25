import { IsString, IsOptional, IsBoolean } from "class-validator";

export class CreateCategoryDto {
  @IsString()
  name: string;

  @IsString()
  slug: string;

}
