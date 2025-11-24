import { Injectable, UnauthorizedException } from '@nestjs/common';

@Injectable()
export class AuthService {
 
  async register(username: string, password: string) {

  }

  async login(username: string, password: string) {

  }

  async getProfile(userId: number) {

}

}
