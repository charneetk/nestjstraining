import { ConflictException, Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { User } from 'src/entities/users.entity';
import { Repository } from 'typeorm';

@Injectable()
export class UsersService {

    constructor(
        @InjectRepository(User)
        private userRepository: Repository<User>
      ) { }
      

    async findOne(username: string): Promise<User | undefined> {
    return this.userRepository.findOne({
      where: { username: username },
    })
  }

  async create(data: { username: string; email: string; password: string }): Promise<User> {
    const existingUser = await this.userRepository.findOne({
      where: [{ username: data.username }, { email: data.email }],
    });

    if (existingUser) {
      throw new ConflictException('Username or email already exists');
    }

    const newUser = this.userRepository.create({
      username: data.username,
      email: data.email,
      password: data.password,
    });

    return this.userRepository.save(newUser);
  }
}
