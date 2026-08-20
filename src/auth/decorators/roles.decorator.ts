// src/auth/decorators/roles.decorator.ts
// Documentação: Cria a anotação @Roles() para definirmos quem pode acessar cada rota.

import { SetMetadata } from '@nestjs/common';
import { UserRole } from '../../users/entities/user.entity';

export const ROLES_KEY = 'roles';
export const Roles = (...roles: UserRole[]) => SetMetadata(ROLES_KEY, roles);