import { Controller, Get, Post, Body, UseGuards } from '@nestjs/common';
import { ReceitasService } from './receitas.service';
import { CreateReceitaDto } from './dto/create-receita.dto';
import { JwtAuthGuard } from '../auth/guards/jwt-auth.guard';
import { RolesGuard } from '../auth/guards/roles.guard';
import { Roles } from '../auth/decorators/roles.decorator';
import { UserRole } from '../users/entities/user.entity';
import { ApiBearerAuth, ApiTags } from '@nestjs/swagger';

@ApiTags('receitas')
@ApiBearerAuth()
@UseGuards(JwtAuthGuard, RolesGuard)
@Controller('receitas')
export class ReceitasController {
  constructor(private readonly service: ReceitasService) { }

  @Roles(UserRole.ROOT, UserRole.ADMINISTRADOR)
  @Post()
  create(@Body() dto: CreateReceitaDto) {
    return this.service.create(dto);
  }

  @Roles(UserRole.ROOT, UserRole.ADMINISTRADOR, UserRole.GERENTE)
  @Get()
  findAll() {
    return this.service.findAll();
  }
}