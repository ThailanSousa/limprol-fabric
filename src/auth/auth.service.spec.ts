// src/auth/auth.service.ts
import { Injectable, UnauthorizedException } from '@nestjs/common';
import { UsersService } from '../users/users.service';
import { JwtService } from '@nestjs/jwt';
import * as bcrypt from 'bcrypt';

@Injectable()
export class AuthService {
  constructor(
    private usersService: UsersService,
    private jwtService: JwtService,
  ) { }

  // Documentação: Valida credenciais e retorna o token JWT
  async login(email: string, pass: string) {
    const user = await this.usersService.findByEmail(email);

    // Verifica se o usuário existe
    if (!user) {
      throw new UnauthorizedException('Email ou senha incorretos.');
    }

    // Compara a senha enviada com o hash criptografado no Supabase
    const isMatch = await bcrypt.compare(pass, user.password);
    if (!isMatch) {
      throw new UnauthorizedException('Email ou senha incorretos.');
    }

    // Prepara as informações que ficarão embutidas no token
    const payload = { sub: user.id, email: user.email, role: user.role };

    return {
      access_token: await this.jwtService.signAsync(payload),
    };
  }
}