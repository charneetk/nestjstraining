import { ConflictException, Injectable, UnauthorizedException } from '@nestjs/common';
import { UsersService } from '../users/users.service';
import { JwtService } from '@nestjs/jwt';

@Injectable()
export class AuthService {
    constructor(private usersService: UsersService,
        private jwtService: JwtService
    ){}


    async signIn(username: string, pass: string): Promise<any> {
    const user = await this.usersService.findOne(username);
    if (user?.password !== pass) {
      throw new UnauthorizedException();
    }
   const payload = { sub: user.user_id, username: user.username };
    return {
      backendTokens:{
      access_token: await this.jwtService.signAsync(payload, { expiresIn: "15m" }),
      expiresIn: Date.now() + 15 * 60 * 1000,
    },
    user:{
      id:user.user_id,
      name:user.name
    }
  };
  }

  async signUp(username: string, email: string, password: string) {
    // Check if user already exists
    const existingUser = await this.usersService.findOne(username);
    if (existingUser) {
      throw new ConflictException('Username already taken');
    }

    // Create new user
    const newUser = await this.usersService.create({
      username,
      email,
      password,
    });

    return {
      message: 'Signup successful'
    }
  }
}
