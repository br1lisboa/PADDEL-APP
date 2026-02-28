import {
  Body,
  Controller,
  // Get,
  Post,
  Request,
  // UseGuards,
} from '@nestjs/common';
import { AuthService } from './auth.service';
import { RegisterDto } from './dto/register.dto';
import { LoginDto } from './dto/login.dto';
// import { JwtAuthGuard } from './jwt.auth-guard';

@Controller('auth')
export class AuthController {
  constructor(private authService: AuthService) {}

  @Post('register')
  async register(@Body() dto: RegisterDto) {
    return await this.authService.registerUser(dto);
  }

  @Post('login')
  async login(@Body() dto: LoginDto) {
    return await this.authService.loginUser(dto);
  }

  // @Get('profile')
  // @UseGuards(JwtAuthGuard)
  // profile(@Request() req) {
  //   return req.user;
  // }
}
