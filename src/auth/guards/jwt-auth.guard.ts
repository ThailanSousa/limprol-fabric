// src/auth/guards/jwt-auth.guard.ts
// Documentação: Protege a rota garantindo que apenas usuários com token JWT válido acessem.

import { Injectable } from '@nestjs/common';
import { AuthGuard } from '@nestjs/passport';

@Injectable()
export class JwtAuthGuard extends AuthGuard('jwt') {}