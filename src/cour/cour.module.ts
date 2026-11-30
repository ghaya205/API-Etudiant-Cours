import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { Cour } from './cour.entity';
import { Etudiant } from '../etudiant/etudiant.entity';
import { Cours } from '../cours/cours.entity';
import { CourService } from './cour.service';
import { CourController } from './cour.controller';

@Module({
  imports: [TypeOrmModule.forFeature([Cour, Etudiant, Cours])],
  controllers: [CourController],
  providers: [CourService],
})
export class CourModule {}
