// src/users/users.module.ts
// Documentação: Agrupa os controladores, serviços e entidades do domínio de usuários.

import { Module } from '@nestjs/common';
import { UsersService } from './users.service';
import { UsersController } from './users.controller';
import { TypeOrmModule } from '@nestjs/typeorm';
import { User } from './entities/user.entity';

@Module({
  // Importa a entidade User para que possamos interagir com o banco de dados
  imports: [TypeOrmModule.forFeature([User])],
  controllers: [UsersController],
  providers: [UsersService],
  // Exportamos o UsersService para que o módulo de Autenticação (que faremos depois) possa usá-lo
  exports: [UsersService],
})
export class UsersModule { }