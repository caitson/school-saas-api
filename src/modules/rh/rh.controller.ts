import {
  Controller, Get, Post, Body, Patch, Param, Delete, UseGuards,
  ParseIntPipe, Query, Put
} from '@nestjs/common';
import { RhService } from './rh.service';
import { CreateFuncionarioDto } from './dto/create-funcionario.dto';
import { UpdateFuncionarioDto } from './dto/update-funcionario.dto';
import { FilterFuncionarioDto } from './dto/filter-funcionario.dto';
import { JwtAuthGuard } from '../../common/guards/jwt-auth.guard';
import { RolesGuard } from '../../common/guards/roles.guard';
import { Roles } from '../../common/decorators/roles.decorator';
import { ApiTags, ApiBearerAuth, ApiOperation, ApiParam } from '@nestjs/swagger';
import { UserRole } from '@prisma/client';

@ApiTags('rh')
@Controller('rh')
@UseGuards(JwtAuthGuard, RolesGuard)
@ApiBearerAuth()
export class RhController {
  constructor(private readonly rhService: RhService) {}

  @Post('funcionarios')
  @Roles(UserRole.admin, UserRole.rh)
  @ApiOperation({ summary: 'Criar novo funcionário' })
  create(@Body() createFuncionarioDto: CreateFuncionarioDto) {
    return this.rhService.create(createFuncionarioDto);
  }

  @Get('funcionarios')
  @Roles(UserRole.admin, UserRole.rh, UserRole.secretaria)
  @ApiOperation({ summary: 'Listar funcionários com paginação e filtros' })
  findAll(@Query() filterDto: FilterFuncionarioDto) {
    return this.rhService.findAll(filterDto);
  }

  @Get('funcionarios/all')
  @Roles(UserRole.admin, UserRole.rh)
  @ApiOperation({ summary: 'Listar todos os funcionários (sem paginação)' })
  findAllWithoutPagination() {
    return this.rhService.findAllWithoutPagination();
  }

  @Get('funcionarios/:id')
  @Roles(UserRole.admin, UserRole.rh, UserRole.secretaria)
  @ApiParam({ name: 'id', description: 'ID do funcionário', type: 'number' })
  findOne(@Param('id', ParseIntPipe) id: number) {
    return this.rhService.findOne(id);
  }

  @Patch('funcionarios/:id')
  @Roles(UserRole.admin, UserRole.rh)
  @ApiParam({ name: 'id', description: 'ID do funcionário', type: 'number' })
  update(
    @Param('id', ParseIntPipe) id: number,
    @Body() updateFuncionarioDto: UpdateFuncionarioDto,
  ) {
    return this.rhService.update(id, updateFuncionarioDto);
  }

  @Put('funcionarios/:id/status')
  @Roles(UserRole.admin, UserRole.rh)
  @ApiParam({ name: 'id', description: 'ID do funcionário', type: 'number' })
  changeStatus(
    @Param('id', ParseIntPipe) id: number,
    @Body('ativo') ativo: boolean,
  ) {
    return this.rhService.changeStatus(id, ativo);
  }

  @Delete('funcionarios/:id')
  @Roles(UserRole.admin)
  @ApiParam({ name: 'id', description: 'ID do funcionário', type: 'number' })
  remove(@Param('id', ParseIntPipe) id: number) {
    return this.rhService.remove(id);
  }
}