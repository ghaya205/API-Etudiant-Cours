import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Cour } from './cour.entity';
import { Etudiant } from '../etudiant/etudiant.entity';
import { Cours } from '../cours/cours.entity';
import { CreateCourDto } from './dto/create-cour.dto';
import { UpdateCourDto } from './dto/update-cour.dto';

@Injectable()
export class CourService {
  constructor(
    @InjectRepository(Cour) private readonly repo: Repository<Cour>,
    @InjectRepository(Etudiant) private readonly etudiants: Repository<Etudiant>,
    @InjectRepository(Cours) private readonly coursRepo: Repository<Cours>,
  ) {}

  private async check(etudiantId?: number, coursId?: number) {
    if (etudiantId !== undefined && !(await this.etudiants.existsBy({ id: etudiantId })))
      throw new NotFoundException(`Etudiant ${etudiantId} introuvable`);
    if (coursId !== undefined && !(await this.coursRepo.existsBy({ id: coursId })))
      throw new NotFoundException(`Cours ${coursId} introuvable`);
  }

  async create(dto: CreateCourDto) {
    await this.check(dto.etudiantId, dto.coursId);
    const cour = this.repo.create({
      date: dto.date,
      etudiant: { id: dto.etudiantId },
      cours: { id: dto.coursId },
    });
    const saved = await this.repo.save(cour);
    return this.findOne(saved.id);
  }

  findAll() {
    return this.repo.find({ relations: { etudiant: true, cours: true } });
  }

  async findOne(id: number) {
    const cour = await this.repo.findOne({
      where: { id },
      relations: { etudiant: true, cours: true },
    });
    if (!cour) throw new NotFoundException(`Cour ${id} introuvable`);
    return cour;
  }

  async update(id: number, dto: UpdateCourDto) {
    const cour = await this.findOne(id);
    await this.check(dto.etudiantId, dto.coursId);
    if (dto.date) cour.date = dto.date;
    if (dto.etudiantId) cour.etudiant = { id: dto.etudiantId } as Etudiant;
    if (dto.coursId) cour.cours = { id: dto.coursId } as Cours;
    await this.repo.save(cour);
    return this.findOne(id);
  }

  async remove(id: number) {
    const cour = await this.findOne(id);
    await this.repo.remove(cour);
  }
}
