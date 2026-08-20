// src/app.module.ts
import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { ConfigModule } from '@nestjs/config';
import { UsersModule } from './users/users.module';
import { AuthModule } from './auth/auth.module';
import { MateriasPrimasModule } from './materias-primas/materias-primas.module';
import { ReceitasModule } from './receitas/receitas.module';

@Module({
  imports: [
    // Torna as variáveis de ambiente disponíveis globalmente
    ConfigModule.forRoot({
      isGlobal: true,
    }),

    // Conecta ao PostgreSQL utilizando a URL do arquivo .env
    TypeOrmModule.forRoot({
      type: 'postgres',
      url: process.env.DATABASE_URL,
      autoLoadEntities: true, // Registra as tabelas automaticamente
      synchronize: true,      // Sincroniza o código com as tabelas (uso em desenvolvimento)
      ssl: {
        rejectUnauthorized: false, // Obrigatório para conexões seguras externas no Supabase
      },
    }),

    UsersModule,

    AuthModule,

    MateriasPrimasModule,

    ReceitasModule,
  ],
})
export class AppModule { }