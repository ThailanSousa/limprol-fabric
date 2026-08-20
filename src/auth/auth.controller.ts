// src/auth/auth.controller.ts
import { Controller, Post, Body, HttpCode, HttpStatus } from '@nestjs/common';
import { AuthService } from './auth.service';
import { LoginDto } from './dto/login.dto'; // Importamos o novo DTO

@Controller('auth')
export class AuthController {
    constructor(private authService: AuthService) { }

    // Documentação: Rota POST /auth/login para emissão do token
    @HttpCode(HttpStatus.OK)
    @Post('login')
    signIn(@Body() signInDto: LoginDto) { // Usamos o LoginDto aqui
        return this.authService.login(signInDto.email, signInDto.password);
    }
}