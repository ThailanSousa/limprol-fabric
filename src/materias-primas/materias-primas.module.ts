// src/materias-primas/materias-primas.module.ts
// Documentação: Registra a entidade MateriaPrima e disponibiliza os serviços do módulo.

import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { MateriasPrimasService } from './materias-primas.service';
import { MateriasPrimasController } from './materias-primas.controller';
import { MateriaPrima } from './entities/materia-prima.entity';

@Module({
  imports: [TypeOrmModule.forFeature([MateriaPrima])],
  controllers: [MateriasPrimasController],
  providers: [MateriasPrimasService],
  exports: [MateriasPrimasService],
})
export class MateriasPrimasModule { }