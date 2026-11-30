import { ApiProperty } from '@nestjs/swagger';
import { IsDateString, IsInt, Min } from 'class-validator';

export class CreateCourDto {
  @ApiProperty({ example: '2026-12-01' })
  @IsDateString()
  date: string;

  @ApiProperty({ example: 1 })
  @IsInt()
  @Min(1)
  etudiantId: number;

  @ApiProperty({ example: 1 })
  @IsInt()
  @Min(1)
  coursId: number;
}
