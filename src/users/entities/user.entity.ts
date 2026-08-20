// src/users/entities/user.entity.ts
// Documentação: Define a tabela 'users' e esconde a senha nas respostas da API.

import { Entity, Column, PrimaryGeneratedColumn } from 'typeorm';
import { Exclude } from 'class-transformer'; // Importamos a ferramenta que esconde dados

export enum UserRole {
    ROOT = 'root',
    GERENTE = 'gerente',
    ADMINISTRADOR = 'administrador',
    VENDEDOR = 'vendedor',
    CLIENTE = 'cliente',
}

@Entity('users')
export class User {
    @PrimaryGeneratedColumn()
    id: number;

    @Column({ unique: true })
    email: string;

    @Exclude() // Esta etiqueta garante que a senha nunca seja enviada no JSON de resposta
    @Column()
    password: string;

    @Column({
        type: 'enum',
        enum: UserRole,
        default: UserRole.CLIENTE,
    })
    role: UserRole;
}