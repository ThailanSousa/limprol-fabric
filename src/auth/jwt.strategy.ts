// src/auth/jwt.strategy.ts
// Documentação: Valida o token JWT nas requisições. Erro de tipagem corrigido.

import { ExtractJwt, Strategy } from 'passport-jwt';
import { PassportStrategy } from '@nestjs/passport';
import { Injectable } from '@nestjs/common';
import { ConfigService } from '@nestjs/config';

@Injectable()
export class JwtStrategy extends PassportStrategy(Strategy) {
    constructor(private configService: ConfigService) {
        super({
            // Extrai o token do cabeçalho "Authorization: Bearer <token>"
            jwtFromRequest: ExtractJwt.fromAuthHeaderAsBearerToken(),
            ignoreExpiration: false,
            // 'as string' garante ao TypeScript que o valor não será undefined
            secretOrKey: configService.get<string>('JWT_SECRET') as string,
        });
    }

    // Documentação: Valida o token e anexa as informações na requisição (req.user)
    async validate(payload: any) {
        return { userId: payload.sub, email: payload.email, role: payload.role };
    }
}