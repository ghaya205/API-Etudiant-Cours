import { Column, Entity, ManyToOne, PrimaryGeneratedColumn } from 'typeorm';
import { ApiProperty } from '@nestjs/swagger';
import { Etudiant } from '../etudiant/etudiant.entity';
import { Cours } from '../cours/cours.entity';

// Classe d'association "cour" : etudiant 1 — * cour * — 1 cours
@Entity()
export class Cour {
  @ApiProperty()
  @PrimaryGeneratedColumn()
  id: number;

  @ApiProperty()
  @Column({ type: 'date' })
  date: string;

  @ManyToOne(() => Etudiant, (e) => e.cours, { nullable: false, onDelete: 'CASCADE' })
  etudiant: Etudiant;

  @ManyToOne(() => Cours, (c) => c.etudiants, { nullable: false, onDelete: 'CASCADE' })
  cours: Cours;
}
