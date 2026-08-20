// src/receitas/entities/receita.entity.ts
// Documentação: Tabela para armazenar as fórmulas dos produtos finais.

import { Entity, Column, PrimaryGeneratedColumn } from 'typeorm';

@Entity('receitas')
export class Receita {
    @PrimaryGeneratedColumn()
    id: number;

    @Column()
    nomeProduto: string;

    @Column()
    descricao: string;

    @Column({ type: 'decimal', precision: 10, scale: 2 })
    rendimento: number;

    @Column()
    unidadeRendimento: string;

    // Documentação: Armazena um array de objetos [{ materiaPrimaId: 1, quantidade: 2.5 }]
    @Column({ type: 'jsonb' })
    ingredientes: { materiaPrimaId: number; quantidade: number }[];
}