import { ApiProperty } from '@nestjs/swagger';
import { IsNotEmpty, IsString } from 'class-validator';

export class CreateEtudiantDto {
  @ApiProperty({ example: 'Ben Ali' })
  @IsString()
  @IsNotEmpty()
  nom: string;

  @ApiProperty({ example: 'Sami' })
  @IsString()
  @IsNotEmpty()
  prenom: string;
}
