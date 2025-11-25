import { Body, Controller, Get, Param, Post, Res } from '@nestjs/common';
import type { Response } from 'express';
import { AuthService } from './providers/auth.service';
import { RegisterUserDto } from './dto/registerUser.dto';
import { LoginUserDto } from './dto/login.dto';


@Controller('auth')
export class AuthController {
  constructor(private readonly authService: AuthService) { }

  @Post('register')
  async register(@Body() userDto: RegisterUserDto) {

    console.log("userDto",userDto)
    return this.authService.register(userDto);
  }

  @Post('signIn')
  async signIn(@Body() credentials: LoginUserDto, @Res({ passthrough: true }) response: Response) {
    return this.authService.signIn(credentials, response);
  }

  @Get('profile/:id')
  async getProfile(@Param('id') id: string) {
    return this.authService.getProfile(Number(id));
  }
}
