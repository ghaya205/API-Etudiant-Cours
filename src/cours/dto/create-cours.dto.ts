import { ApiProperty, ApiPropertyOptional } from '@nestjs/swagger';
import { IsNotEmpty, IsOptional, IsString } from 'class-validator';

export class CreateCoursDto {
  @ApiProperty({ example: 'Base de données' })
  @IsString()
  @IsNotEmpty()
  titre: string;

  @ApiPropertyOptional({ example: 'Modèle relationnel et SQL' })
  @IsOptional()
  @IsString()
  description?: string;
}
