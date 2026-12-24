import { IsArray, IsInt, Min } from 'class-validator';

export class ApiListResponseDto<T> {
  @IsInt()
  @Min(0)
  total: number;

  @IsArray()
  items: T[];
}
