import { Injectable, UnauthorizedException } from '@nestjs/common';
import { PassportStrategy } from '@nestjs/passport';
import { ExtractJwt, Strategy } from 'passport-jwt';
import { ConfigService } from '@nestjs/config';
import { UsersService } from 'src/modules/users/users.service';

@Injectable()
export class JwtStrategy extends PassportStrategy(Strategy) {
  constructor(
    private configService: ConfigService,
    private usersService: UsersService,
  ) {
    super({
      jwtFromRequest: ExtractJwt.fromAuthHeaderAsBearerToken(),
      ignoreExpiration: false,
      secretOrKey: configService.get<string>('JWT_SECRET') || 'default-secret-change-this',
    });
  }

  async validate(payload: any) {

    try {
      const user = await this.usersService.findOne(payload.sub);

      if (!user) {
        throw new UnauthorizedException('Usuário não encontrado');
      }

      if (!user.ativo) {
        throw new UnauthorizedException('Usuário inativo');
      }

      const result = {
        ...user,
        id: payload.sub,
        email: payload.email,
        role: payload.role,
        nome: payload.nome,
      };

      return result;

    } catch (error) {
      console.log('❌ Erro na validação:', error);
      throw new UnauthorizedException('Token inválido ou usuário não encontrado');
    }

  }
}