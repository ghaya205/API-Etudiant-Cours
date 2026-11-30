import { Column, Entity, OneToMany, PrimaryGeneratedColumn } from 'typeorm';
import { ApiProperty } from '@nestjs/swagger';
import { Cour } from '../cour/cour.entity';

@Entity()
export class Etudiant {
  @ApiProperty()
  @PrimaryGeneratedColumn()
  id: number;

  @ApiProperty()
  @Column()
  nom: string;

  @ApiProperty()
  @Column()
  prenom: string;

  @OneToMany(() => Cour, (cour) => cour.etudiant)
  cours: Cour[];
}
