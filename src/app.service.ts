import { Injectable } from '@nestjs/common';

@Injectable()
export class AppService {
  getHello() {
    return {
      nome: 'Lina',
      email: 'lina.amaral@gmail.com',
    };
  }

  findUc() {
    return {
      uc: 123,
    };
  }
}
