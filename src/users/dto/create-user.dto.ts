// src/users/dto/create-user.dto.ts
// Documentação: Define quais dados precisamos receber para criar um novo usuário.

import { UserRole } from '../entities/user.entity';

export class CreateUserDto {
    email: string;
    password: string;
    role?: UserRole; // A interrogação indica que é opcional. Se não for enviado, usará o padrão (CLIENTE).
}