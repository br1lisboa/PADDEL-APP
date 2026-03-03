import { Controller, Get, UseGuards } from '@nestjs/common';
import { UserService } from './users.service';
import { JwtAuthGuard } from 'src/common/guards/jwt.auth-guard';
import { CurrentUser } from 'src/common/decorators/current.user.decorator';

@Controller('users')
export class UsersController {
  constructor(private readonly userService: UserService) {}

  @Get('me')
  @UseGuards(JwtAuthGuard)
  async myProfile(@CurrentUser('userId') userId: string) {
    return await this.userService.findById(userId);
  }
}
