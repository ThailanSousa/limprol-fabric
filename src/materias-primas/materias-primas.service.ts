import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { CreateMateriaPrimaDto } from './dto/create-materia-prima.dto';
import { MateriaPrima } from './entities/materia-prima.entity';

@Injectable()
export class MateriasPrimasService {
  constructor(
    @InjectRepository(MateriaPrima)
    private repo: Repository<MateriaPrima>,
  ) { }

  create(dto: CreateMateriaPrimaDto) {
    const item = this.repo.create(dto);
    return this.repo.save(item);
  }

  findAll() {
    return this.repo.find();
  }
}