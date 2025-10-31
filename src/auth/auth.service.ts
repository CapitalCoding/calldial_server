import { Injectable, UnauthorizedException, ConflictException } from '@nestjs/common';
import { JwtService } from '@nestjs/jwt';
import * as bcrypt from 'bcrypt';
import { UsersService } from '../users/users.service';

@Injectable()
export class AuthService {
  constructor(
    private readonly usersService: UsersService,
    private readonly jwtService: JwtService,
  ) {}

  private async hash(data: string) {
    const salt = await bcrypt.genSalt(10);
    return bcrypt.hash(data, salt);
  }

  private async verifyHash(data: string, hash: string) {
    return bcrypt.compare(data, hash);
  }

  private signTokens(user: { id: number; username: string }) {
    const payload = { sub: user.id, username: user.username };
    const access_token = this.jwtService.sign(payload, {
      secret: process.env.JWT_SECRET || 'dev-secret',
      expiresIn: (process.env.JWT_EXPIRES_IN ?? '15m') as `${number}${'s' | 'm' | 'h' | 'd'}`,
    });
    const refresh_token = this.jwtService.sign(payload, {
      secret: process.env.JWT_REFRESH_SECRET || process.env.JWT_SECRET || 'dev-secret',
      expiresIn: (process.env.JWT_REFRESH_EXPIRES_IN ?? '30d') as `${number}${'s' | 'm' | 'h' | 'd'}`,
    });
    return { access_token, refresh_token, expires_in: 900 };
  }

  async register(input: {
    username: string;
    email: string;
    fullName: string;
    companyName: string;
    password: string;
  }) {
    const existing = await this.usersService.findByUsername(input.username);
    if (existing) throw new ConflictException('username already taken');

    const passwordHash = await this.hash(input.password);
    const user = await this.usersService.create({
      username: input.username,
      email: input.email,
      fullName: input.fullName,
      companyName: input.companyName,
      passwordHash,
    });

    const tokens = this.signTokens({ id: user.id, username: user.username });
    const refreshTokenHash = await this.hash(tokens.refresh_token);
    await this.usersService.setRefreshTokenHash(user.id, refreshTokenHash);

    return { ...tokens, user: { id: user.id, username: user.username, email: user.email, fullName: user.fullName, companyName: user.companyName } };
  }

  async login(username: string, password: string) {
    const user = await this.usersService.findByUsername(username);
    if (!user) throw new UnauthorizedException('invalid credentials');
    const valid = await this.verifyHash(password, user.passwordHash);
    if (!valid) throw new UnauthorizedException('invalid credentials');

    const tokens = this.signTokens({ id: user.id, username: user.username });
    const refreshTokenHash = await this.hash(tokens.refresh_token);
    await this.usersService.setRefreshTokenHash(user.id, refreshTokenHash);

    return { ...tokens, user: { id: user.id, username: user.username, email: user.email, fullName: user.fullName, companyName: user.companyName } };
  }

  async me(userId: number) {
    const user = await this.usersService.findById(userId);
    if (!user) throw new UnauthorizedException();
    return { user: { id: user.id, username: user.username, email: user.email, fullName: user.fullName, companyName: user.companyName } };
  }

  async refresh(userId: number, refreshToken: string) {
    const user = await this.usersService.findById(userId);
    if (!user || !user.refreshTokenHash) throw new UnauthorizedException();
    const ok = await this.verifyHash(refreshToken, user.refreshTokenHash);
    if (!ok) throw new UnauthorizedException();

    const tokens = this.signTokens({ id: user.id, username: user.username });
    const refreshTokenHash = await this.hash(tokens.refresh_token);
    await this.usersService.setRefreshTokenHash(user.id, refreshTokenHash);
    return { ...tokens };
  }

  async logout(userId: number) {
    await this.usersService.setRefreshTokenHash(userId, null);
  }
}


