import {
  Injectable,
  NotFoundException,
  BadRequestException,
} from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import * as bcrypt from 'bcrypt';

import { User } from '../entity/user.entity';
import { CreateUserDto } from '../dto/createUser.dto';
import { UpdateUserDto } from '../dto/updateUser.dto';

@Injectable()
export class UserService {
  constructor(
    @InjectRepository(User)
    private readonly userRepository: Repository<User>,
  ) {}


  async create(createUserDto: CreateUserDto) {

    console.log('CreateUserDto:', createUserDto); 

    const {email, password}= createUserDto;

    const existingUser = await this.userRepository.findOne({
      where: { email },
    });


    if (existingUser) {
      throw new BadRequestException('User already exists');
    }


    const hashedPassword = await bcrypt.hash(password, 10);

    const user = this.userRepository.create({
      ...createUserDto,
      password: hashedPassword,
    });

    const newUser = await this.userRepository.save(user);

    return newUser;
  }




  async findAll() {
    return this.userRepository.find();
  }

  async findOne(id: string) {
    const user = await this.userRepository.findOne({ where: { id } });

    if (!user) {
      throw new NotFoundException(`User with ID ${id} not found`);
    }

    return user;
  }


  async update(id: string, updateUserDto: UpdateUserDto) {
    const user = await this.findOne(id);


    if (updateUserDto.password) {
      updateUserDto.password = await bcrypt.hash(updateUserDto.password, 10);
    }

    Object.assign(user, updateUserDto);

    return await this.userRepository.save(user);
  }


  async remove(id: string) {
    const user = await this.findOne(id);

    await this.userRepository.remove(user);

    return { message: 'User deleted successfully' };
  }
}
