import { Injectable, UnauthorizedException } from '@nestjs/common';
import { RegisterDto } from './dto/register.dto';
import * as bcrypt from 'bcryptjs';
import { LoginDto } from './dto/login.dto';
import { JwtService } from '@nestjs/jwt';
import { UserService } from 'src/users/users.service';
import { User } from 'generated/prisma/client';

@Injectable()
export class AuthService {
  constructor(
    private readonly jwtService: JwtService,
    private readonly userService: UserService,
  ) {}

  async registerUser(dto: RegisterDto): Promise<User> {
    const hashedPassword = await bcrypt.hash(dto.password, 10);

    const user = await this.userService.create({
      name: dto.name,
      email: dto.email,
      hashedPassword,
    });

    return user;
  }

  async loginUser(dto: LoginDto): Promise<{
    accessToken: string;
    user: Omit<User, 'passwordHash' | 'createdAt'>;
  }> {
    const { email, password } = dto;

    const userRegistered = await this.userService.findByEmail(email);

    if (!userRegistered || !userRegistered.passwordHash)
      throw new UnauthorizedException('Credenciales invalidas');

    const passwordCompare = await bcrypt.compare(
      password,
      userRegistered.passwordHash,
    );

    if (!passwordCompare)
      throw new UnauthorizedException('Credenciales invalidas');

    const { passwordHash: _, ...user } = userRegistered;
    const payload = { sub: userRegistered.id, email: userRegistered.email };

    return { accessToken: this.jwtService.sign(payload), user };
  }
}
