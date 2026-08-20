import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { CreateReceitaDto } from './dto/create-receita.dto';
import { Receita } from './entities/receita.entity';

@Injectable()
export class ReceitasService {
  constructor(
    @InjectRepository(Receita)
    private repo: Repository<Receita>,
  ) {}

  create(dto: CreateReceitaDto) {
    const receita = this.repo.create(dto);
    return this.repo.save(receita);
  }

  findAll() {
    return this.repo.find();
  }
}