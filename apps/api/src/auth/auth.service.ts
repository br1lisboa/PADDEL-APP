import {
  ConflictException,
  Injectable,
  UnauthorizedException,
} from '@nestjs/common';
import { RegisterDto } from './dto/register.dto';
import { PrismaService } from 'src/prisma/prisma.service';
import * as bcrypt from 'bcryptjs';
import { LoginDto } from './dto/login.dto';
import { JwtService } from '@nestjs/jwt';

@Injectable()
export class AuthService {
  constructor(
    private prisma: PrismaService,
    private jwtService: JwtService,
  ) {}

  async registerUser(dto: RegisterDto) {
    const emailExists = await this.prisma.user.findUnique({
      where: { email: dto.email },
    });

    if (emailExists) throw new ConflictException('El email ya esta en uso');

    const hashedPassword = await bcrypt.hash(dto.password, 10);

    const user = await this.prisma.user.create({
      data: { email: dto.email, name: dto.name, passwordHash: hashedPassword },
      select: {
        id: true,
        email: true,
        name: true,
        avatarUrl: true,
        createdAt: true,
      },
    });

    return user;
  }

  async loginUser(dto: LoginDto) {
    const { email, password } = dto;

    const userRegistered = await this.prisma.user.findUnique({
      where: {
        email,
      },
    });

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
