import { Controller, Get, Post, Body, UseGuards } from '@nestjs/common';
import { MateriasPrimasService } from './materias-primas.service';
import { CreateMateriaPrimaDto } from './dto/create-materia-prima.dto';
import { JwtAuthGuard } from '../auth/guards/jwt-auth.guard';
import { RolesGuard } from '../auth/guards/roles.guard';
import { Roles } from '../auth/decorators/roles.decorator';
import { UserRole } from '../users/entities/user.entity';
import { ApiBearerAuth, ApiTags } from '@nestjs/swagger';

@ApiTags('materias-primas')
@ApiBearerAuth()
@UseGuards(JwtAuthGuard, RolesGuard)
@Controller('materias-primas')
export class MateriasPrimasController {
  constructor(private readonly service: MateriasPrimasService) { }

  // Apenas ROOT e ADMINISTRADOR podem criar
  @Roles(UserRole.ROOT, UserRole.ADMINISTRADOR)
  @Post()
  create(@Body() dto: CreateMateriaPrimaDto) {
    return this.service.create(dto);
  }

  // ROOT, GERENTE, ADMINISTRADOR e VENDEDOR podem listar
  @Roles(UserRole.ROOT, UserRole.GERENTE, UserRole.ADMINISTRADOR, UserRole.VENDEDOR)
  @Get()
  findAll() {
    return this.service.findAll();
  }
}