// src/materias-primas/entities/materia-prima.entity.ts
// Documentação: Define a tabela de matérias-primas no PostgreSQL.

import { Entity, Column, PrimaryGeneratedColumn } from 'typeorm';

@Entity('materias_primas')
export class MateriaPrima {
    @PrimaryGeneratedColumn()
    id: number;

    @Column()
    nome: string;

    @Column()
    lote: string;

    @Column()
    fornecedor: string;

    @Column({ type: 'date' })
    dataCompra: Date;

    @Column({ type: 'date' })
    dataValidade: Date;

    @Column({ type: 'decimal', precision: 10, scale: 2 })
    quantidadeAdquirida: number;

    @Column({ type: 'decimal', precision: 10, scale: 2 })
    quantidadeMinima: number;
}