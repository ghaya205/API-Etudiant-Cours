import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Cours } from './cours.entity';
import { CreateCoursDto } from './dto/create-cours.dto';
import { UpdateCoursDto } from './dto/update-cours.dto';

@Injectable()
export class CoursService {
  constructor(
    @InjectRepository(Cours) private readonly repo: Repository<Cours>,
  ) {}

  create(dto: CreateCoursDto) {
    return this.repo.save(this.repo.create(dto));
  }

  findAll() {
    return this.repo.find();
  }

  async findOne(id: number) {
    const cours = await this.repo.findOne({
      where: { id },
      relations: { etudiants: { etudiant: true } },
    });
    if (!cours) throw new NotFoundException(`Cours ${id} introuvable`);
    return cours;
  }

  async update(id: number, dto: UpdateCoursDto) {
    const cours = await this.findOne(id);
    return this.repo.save(Object.assign(cours, dto));
  }

  async remove(id: number) {
    const cours = await this.findOne(id);
    await this.repo.remove(cours);
  }
}
