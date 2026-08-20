// src/main.ts
// Documentação: Inicialização do servidor com suporte a Bearer Token e Serialização.

import { NestFactory, Reflector } from '@nestjs/core';
import { AppModule } from './app.module';
import { SwaggerModule, DocumentBuilder } from '@nestjs/swagger';
import { ClassSerializerInterceptor } from '@nestjs/common'; // Importamos o interceptor

async function bootstrap() {
  const app = await NestFactory.create(AppModule);

  // Ativa a regra que esconde campos com a etiqueta @Exclude() em toda a aplicação
  app.useGlobalInterceptors(new ClassSerializerInterceptor(app.get(Reflector)));

  const config = new DocumentBuilder()
    .setTitle('limProl API')
    .setDescription('API do sistema de fábrica de produtos de limpeza')
    .setVersion('1.0')
    .addBearerAuth()
    .build();

  const document = SwaggerModule.createDocument(app, config);
  SwaggerModule.setup('api/docs', app, document);

  await app.listen(3000);
}
bootstrap();