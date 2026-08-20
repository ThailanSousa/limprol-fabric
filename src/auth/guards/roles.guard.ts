// src/auth/guards/roles.guard.ts
// Documentação: Verifica se o papel (role) do usuário logado é permitido na rota solicitada.

import { Injectable, CanActivate, ExecutionContext } from '@nestjs/common';
import { Reflector } from '@nestjs/core';
import { UserRole } from '../../users/entities/user.entity';
import { ROLES_KEY } from '../decorators/roles.decorator';

@Injectable()
export class RolesGuard implements CanActivate {
    constructor(private reflector: Reflector) { }

    canActivate(context: ExecutionContext): boolean {
        // Busca quais papéis foram exigidos na rota usando o nosso decorador @Roles
        const requiredRoles = this.reflector.getAllAndOverride<UserRole[]>(ROLES_KEY, [
            context.getHandler(),
            context.getClass(),
        ]);

        // Se a rota não tiver a etiqueta @Roles, ela é pública para qualquer pessoa logada
        if (!requiredRoles) {
            return true;
        }

        // Pega os dados do usuário que foram decodificados do token JWT
        const { user } = context.switchToHttp().getRequest();

        // Compara se o papel do usuário está dentro dos papéis exigidos pela rota
        return requiredRoles.some((role) => user.role === role);
    }
}