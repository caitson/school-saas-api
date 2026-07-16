import { Controller, Get, Post, Body, Patch, Param, Delete, UseGuards, ParseIntPipe } from '@nestjs/common';
import { PlanosAulaService } from './planos-aula.service';
import { JwtAuthGuard } from '../../common/guards/jwt-auth.guard';
import { RolesGuard } from '../../common/guards/roles.guard';
import { Roles } from '../../common/decorators/roles.decorator';
import { ApiTags, ApiBearerAuth, ApiOperation, ApiParam } from '@nestjs/swagger';
import { UserRole } from '@prisma/client';
import { CreatePlanoAulaDto } from './dto/create-planos-aula.dto';
import { UpdatePlanosAulaDto } from './dto/update-planos-aula.dto';

@ApiTags('planos-aula')
@Controller('planos-aula')
@UseGuards(JwtAuthGuard, RolesGuard)
@ApiBearerAuth()
export class PlanosAulaController {
  constructor(private readonly planosAulaService: PlanosAulaService) {}

  @Post()
  @Roles(UserRole.admin, UserRole.secretaria, UserRole.professor)
  @ApiOperation({ summary: 'Criar plano de aula' })
  create(@Body() createPlanoAulaDto: CreatePlanoAulaDto) {
    return this.planosAulaService.create(createPlanoAulaDto);
  }

  @Get()
  @Roles(UserRole.admin, UserRole.secretaria, UserRole.professor)
  @ApiOperation({ summary: 'Listar todos os planos de aula' })
  findAll() {
    return this.planosAulaService.findAll();
  }

  @Get(':id')
  @Roles(UserRole.admin, UserRole.secretaria, UserRole.professor)
  @ApiParam({ name: 'id', description: 'ID do plano de aula', type: 'number' })
  findOne(@Param('id', ParseIntPipe) id: number) {
    return this.planosAulaService.findOne(id);
  }

  @Get('planejamento/:planejamentoId')
  @Roles(UserRole.admin, UserRole.secretaria, UserRole.professor)
  @ApiParam({ name: 'planejamentoId', description: 'ID do planejamento', type: 'number' })
  getByPlanejamento(@Param('planejamentoId', ParseIntPipe) planejamentoId: number) {
    return this.planosAulaService.getPlanosByPlanejamento(planejamentoId);
  }

  @Patch(':id')
  @Roles(UserRole.admin, UserRole.secretaria, UserRole.professor)
  @ApiParam({ name: 'id', description: 'ID do plano de aula', type: 'number' })
  update(
    @Param('id', ParseIntPipe) id: number,
    @Body() updatePlanoAulaDto: UpdatePlanosAulaDto,
  ) {
    return this.planosAulaService.update(id, updatePlanoAulaDto);
  }

  @Delete(':id')
  @Roles(UserRole.admin)
  @ApiParam({ name: 'id', description: 'ID do plano de aula', type: 'number' })
  remove(@Param('id', ParseIntPipe) id: number) {
    return this.planosAulaService.remove(id);
  }
}