import {
  ConflictException,
  Injectable,
  NotFoundException,
} from '@nestjs/common';
import { PrismaService } from 'src/prisma/prisma.service';

type CreateUserData = {
  name: string;
  email: string;
  hashedPassword: string;
};

@Injectable()
export class UserService {
  constructor(private readonly prisma: PrismaService) {}

  private async userByMail(email: string) {
    return await this.prisma.user.findUnique({
      where: { email },
      select: {
        id: true,
        name: true,
        email: true,
        avatarUrl: true,
        passwordHash: true,
        createdAt: true,
      },
    });
  }

  async findById(id: string) {
    const user = await this.prisma.user.findUnique({
      where: { id },
      select: {
        id: true,
        name: true,
        email: true,
        avatarUrl: true,
        createdAt: true,
      },
    });

    if (!user) throw new NotFoundException('El usuario no existe');

    return user;
  }

  async findByEmail(email: string) {
    const user = await this.userByMail(email);

    if (!user) throw new NotFoundException('El usuario no existe');

    return user;
  }

  async create(data: CreateUserData) {
    const user = await this.userByMail(data.email);

    if (user) throw new ConflictException('El email ya esta en uso');

    return await this.prisma.user.create({
      data: {
        email: data.email,
        name: data.name,
        passwordHash: data.hashedPassword,
      },
    });
  }
}
