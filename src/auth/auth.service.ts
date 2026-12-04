
import {
  BadRequestException,
  ConflictException,
  ForbiddenException,
  Injectable,
  UnauthorizedException,
} from '@nestjs/common';
import { LoginDto } from './dto/login.dto.js';
import { User } from '../database/entities/user.entity.js';

import { JwtService } from '@nestjs/jwt';
import { QueryFailedError } from 'typeorm';
import { compare, hash } from 'bcrypt';

import { UsersService } from '../users/users.service.js';
import type { RegisterDto } from './dto/register.dto.js';

@Injectable()
export class AuthService {
  constructor(
    private readonly usersService: UsersService,
    private readonly jwtService: JwtService,
  ) {}

  async register(dto: RegisterDto) {
    const email = dto.email.trim().toLowerCase();

    if (Buffer.byteLength(dto.password, 'utf8') > 72) {
      throw new BadRequestException(
        'Password must not exceed 72 bytes when UTF-8 encoded.',
      );
    }

    const existingUser = await this.usersService.findByEmail(email);

    if (existingUser) {
      throw new ConflictException(
        'An account with this email already exists.',
      );
    }

    const passwordHash = await hash(dto.password, 12);

    try {
      const user = await this.usersService.create({
        firstName: dto.firstName.trim(),
        lastName: dto.lastName.trim(),
        email,
        passwordHash,
      });

      const accessToken = await this.jwtService.signAsync({
        sub: user.id,
        role: user.role,
      });

      return {
        accessToken,
        user: {
          id: user.id,
          firstName: user.firstName,
          lastName: user.lastName,
          email: user.email,
          role: user.role,
          isActive: user.isActive,
          createdAt: user.createdAt,
        },
      };
    } catch (error) {
      if (
        error instanceof QueryFailedError &&
        (error.driverError as { code?: string }).code === '23505'
      ) {
        throw new ConflictException(
          'An account with this email already exists.',
        );
      }

      throw error;
    }
  }


  
async login(dto: LoginDto) {
  const email = dto.email.trim().toLowerCase();

  if (Buffer.byteLength(dto.password, 'utf8') > 72) {
    throw new UnauthorizedException('Invalid email or password.');
  }

  const user = await this.usersService.findByEmailWithPasswordHash(
    email,
  );

  if (!user || !user.passwordHash) {
    throw new UnauthorizedException('Invalid email or password.');
  }

  const passwordMatches = await compare(
    dto.password,
    user.passwordHash,
  );

  if (!passwordMatches) {
    throw new UnauthorizedException('Invalid email or password.');
  }

  if (!user.isActive) {
    throw new ForbiddenException('This account is inactive.');
  }

  const accessToken = await this.jwtService.signAsync({
    sub: user.id,
    role: user.role,
  });

  return {
    accessToken,
    user: {
      id: user.id,
      firstName: user.firstName,
      lastName: user.lastName,
      email: user.email,
      role: user.role,
      isActive: user.isActive,
      createdAt: user.createdAt,
    },
  };
}

}
