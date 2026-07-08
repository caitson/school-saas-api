import { LocalStrategy } from 'src/config/auth/local.strategy';
import { JwtStrategy } from 'src/config/auth/jwt.strategy';
import { AuthController } from './auth.controller';
import { Module } from '@nestjs/common';
import { JwtModule, JwtModuleOptions } from '@nestjs/jwt';
import { PassportModule } from '@nestjs/passport';
import { ConfigModule, ConfigService } from '@nestjs/config';
import { UsersModule } from 'src/modules/users/users.module';
import { AuthService } from './auth.service';

@Module({
  imports: [
    UsersModule,
    PassportModule,
    JwtModule.registerAsync({
      imports: [ConfigModule],
      useFactory: (configService: ConfigService): JwtModuleOptions => ({
        secret: configService.get<string>('JWT_SECRET') || 'default-secret-change-this',
        signOptions: {
          expiresIn: (configService.get<string>('JWT_EXPIRES_IN') as any) || '7d',
        },
      }),
      inject: [ConfigService],
    }),
  ],
  controllers: [AuthController],
  providers: [
      AuthService, 
      JwtStrategy, 
      LocalStrategy
    ],
  exports: [
    AuthService, 
    JwtModule
  ],
})
export class AuthModule {}