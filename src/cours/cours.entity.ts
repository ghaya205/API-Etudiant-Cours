import { Column, Entity, OneToMany, PrimaryGeneratedColumn } from 'typeorm';
import { ApiProperty } from '@nestjs/swagger';
import { Cour } from '../cour/cour.entity';

@Entity()
export class Cours {
  @ApiProperty()
  @PrimaryGeneratedColumn()
  id: number;

  @ApiProperty()
  @Column()
  titre: string;

  @ApiProperty({ required: false })
  @Column({ nullable: true })
  description?: string;

  @OneToMany(() => Cour, (cour) => cour.cours)
  etudiants: Cour[];
}
