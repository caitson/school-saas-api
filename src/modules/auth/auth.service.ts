import { Injectable, UnauthorizedException, ConflictException } from '@nestjs/common';
import { JwtService } from '@nestjs/jwt';
import * as bcrypt from 'bcrypt';
import { UsersService } from 'src/modules/users/users.service';
import { RegisterDto } from './dto/registrar.dto';
import { AuthenticatedUser, JwtUser } from 'src/shared/models/models';


@Injectable()
export class AuthService {
  constructor(
    private usersService: UsersService,
    private jwtService: JwtService,
  ) {}

  async validateUser(email: string, password: string): Promise<AuthenticatedUser> {
    const user = (await this.usersService.findByEmail(email)) as AuthenticatedUser | null;

    if (!user) {
      throw new UnauthorizedException('Email não encontrado');
    }

    const isPasswordValid = await bcrypt.compare(password, user.senha);

    if (!isPasswordValid) {
      throw new UnauthorizedException('Senha incorreta');
    }

    if (!user.ativo) {
      throw new UnauthorizedException('Usuário inativo. Contate o administrador.');
    }

    const result = { ...user };
    delete (result as Partial<AuthenticatedUser>).senha;
    return result;
  }

  async login(user: AuthenticatedUser) {
    const payload = {
      sub: user.id,
      email: user.email,
      role: user.role,
      nome: user.nome,
    };

    return {
      access_token: this.jwtService.sign(payload),
      refresh_token: this.jwtService.sign(payload, { expiresIn: '30d' }),
      user: {
        id: user.id,
        nome: user.nome,
        apelido: user.apelido,
        email: user.email,
        role: user.role,
        ativo: user.ativo,
      },
      expires_in: process.env.JWT_EXPIRES_IN || '7d',
    };
  }

  async register(registerDto: RegisterDto) {
    const existingUser = await this.usersService.findByEmail(registerDto.email);
    
    if (existingUser) {
      throw new ConflictException('Email já cadastrado');
    }

    const hashedPassword = await bcrypt.hash(registerDto.senha, 10);

    const user = await this.usersService.create({
      ...registerDto,
      senha: hashedPassword,
    });

    return {
      message: 'Usuário registrado com sucesso',
      user,
    };
  }

  async getProfile(userId: number) {
    return this.usersService.findOne(userId);
  }

  async refreshToken(user: JwtUser) {
    const payload: JwtUser = {
      sub: user.sub,
      email: user.email,
      role: user.role,
      nome: user.nome,
    };

    return {
      access_token: this.jwtService.sign(payload),
      refresh_token: this.jwtService.sign(payload, { expiresIn: '30d' }),
    };
  }

  async validateToken(token: string): Promise<JwtUser> {
    try {
      return this.jwtService.verify<JwtUser>(token);
    } catch {
      throw new UnauthorizedException('Token inválido ou expirado');
    }
  }
}