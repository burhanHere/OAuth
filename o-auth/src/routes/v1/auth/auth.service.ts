import { Injectable } from '@nestjs/common';
import { CreateAuthDto } from './dto/create-auth.dto';
import { UpdateAuthDto } from './dto/update-auth.dto';
import { HttpService } from '@nestjs/axios';
import { firstValueFrom } from 'rxjs';
import { JwtService } from '@nestjs/jwt';

@Injectable()
export class AuthService {
  constructor(
    private readonly httpService: HttpService,
    private readonly jwtService: JwtService,
  ) {}

  async login(user: any) {
    // eslint-disable-next-line @typescript-eslint/no-unsafe-assignment
    const existingUser = await this.findOrCreateUser(user);

    // eslint-disable-next-line @typescript-eslint/no-unsafe-assignment, @typescript-eslint/no-unsafe-member-access
    const token = this.jwtService.sign({ id: existingUser.id });

    return { token };
  }

  async findOrCreateUser(profile: any) {
    const response$ = this.httpService.get('http://localhost:3001/users');
    const response = await firstValueFrom(response$);

    // eslint-disable-next-line @typescript-eslint/no-unsafe-assignment
    const users = response.data || [];

    // eslint-disable-next-line @typescript-eslint/no-unsafe-assignment, @typescript-eslint/no-unsafe-call, @typescript-eslint/no-unsafe-member-access
    let user = users.find((u: any) => u.email === profile.email);

    if (!user) {
      const newUser$ = this.httpService.post(
        'http://localhost:3001/users',
        profile,
      );
      // eslint-disable-next-line @typescript-eslint/no-unsafe-assignment
      user = (await firstValueFrom(newUser$)).data || {};
    }

    // eslint-disable-next-line @typescript-eslint/no-unsafe-return
    return user;
  }

  create(createAuthDto: CreateAuthDto) {
    return JSON.stringify(createAuthDto);
  }

  findAll() {
    return `This action returns all auth`;
  }

  findOne(id: number) {
    return `This action returns a #${id} auth`;
  }

  update(id: number, updateAuthDto: UpdateAuthDto) {
    return JSON.stringify(updateAuthDto);
  }

  remove(id: number) {
    return `This action removes a #${id} auth`;
  }
}
