// src/auth/dto/login.dto.ts
// Documentação: Define o formato esperado dos dados para o login e informa o Swagger.

import { ApiProperty } from '@nestjs/swagger';

export class LoginDto {
    @ApiProperty({
        example: 'thailan@limprol.com',
        description: 'Email cadastrado no sistema'
    })
    email: string;

    @ApiProperty({
        example: '123',
        description: 'Senha do usuário'
    })
    password: string;
}