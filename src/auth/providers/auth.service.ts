import { UserService } from './../../user/providers/user.service';
import { BadRequestException, ConflictException, Injectable, NotFoundException, UnauthorizedException } from '@nestjs/common';
import { RegisterUserDto } from '../dto/registerUser.dto';
import { InjectRepository } from '@nestjs/typeorm';
import { User } from 'src/user/entity/user.entity';
import { Repository } from 'typeorm';
import * as bcrypt from 'bcrypt'
import { LoginUserDto } from '../dto/login.dto';
import { JwtService } from '@nestjs/jwt';
import { Response } from 'express';

@Injectable()
export class AuthService {

  constructor(
    @InjectRepository(User)
    private readonly userRepository: Repository<User>,
    private userService: UserService,
    private jwtService: JwtService
  ) { }

  async register(userDto: RegisterUserDto) {

    const { email, password } = userDto;

    const ifUserExists = await this.userService.findOne(email)

    if (ifUserExists) {
      throw new ConflictException("User Already exists")
    }

    // const hashedPassword = await bcrypt.hash(password, 10)

    // const user = this.userRepository.create({
    //   ...userDto,
    //   password: hashedPassword,
    // });

    // const newUser = await this.userRepository.save(user);

    // return newUser;

  }

  async signIn(credentials: LoginUserDto, response:Response) {

    const { email, password } = credentials;

    const ifUserExists = await this.userService.findOne(email)

    if (!ifUserExists) {
      throw new NotFoundException("No User exists with this email")
    }

    const correctPassword = await bcrypt.compare(password, ifUserExists.password)

    if (!correctPassword)
      throw new BadRequestException("Passeord is not Correct")

    const payload = {
      sub: ifUserExists.id,
      email: ifUserExists.email,
    };

    const token = this.jwtService.sign(payload)

    response.cookie("access_token", token, {
      httpOnly: true,
      secure: false, // set true in production
      sameSite: "lax",
      maxAge: 24 * 60 * 60 * 1000, // 1 day
    });

    return {
      message: "Login successful",
      token: token,
      user: {
        id: ifUserExists.id,
        email: ifUserExists.email,
      },
    }


  }

  async getProfile(userId: number) {

  }

}
