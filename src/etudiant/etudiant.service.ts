import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Etudiant } from './etudiant.entity';
import { CreateEtudiantDto } from './dto/create-etudiant.dto';
import { UpdateEtudiantDto } from './dto/update-etudiant.dto';

@Injectable()
export class EtudiantService {
  constructor(
    @InjectRepository(Etudiant) private readonly repo: Repository<Etudiant>,
  ) {}

  create(dto: CreateEtudiantDto) {
    return this.repo.save(this.repo.create(dto));
  }

  findAll() {
    return this.repo.find();
  }

  async findOne(id: number) {
    const etudiant = await this.repo.findOne({
      where: { id },
      relations: { cours: { cours: true } },
    });
    if (!etudiant) throw new NotFoundException(`Etudiant ${id} introuvable`);
    return etudiant;
  }

  async update(id: number, dto: UpdateEtudiantDto) {
    const etudiant = await this.findOne(id);
    return this.repo.save(Object.assign(etudiant, dto));
  }

  async remove(id: number) {
    const etudiant = await this.findOne(id);
    await this.repo.remove(etudiant);
  }
}
