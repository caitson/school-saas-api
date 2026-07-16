import { 
  Controller, Get, Post, Body, Patch, Param, Delete, UseGuards, 
  ParseIntPipe, Query, Put, Request 
} from '@nestjs/common';
import { CreateComunicadoDto } from './dto/create-comunicado.dto';
import { UpdateComunicadoDto } from './dto/update-comunicado.dto';
import { FilterComunicadoDto } from './dto/filter-comunicado.dto';
import { JwtAuthGuard } from '../../common/guards/jwt-auth.guard';
import { RolesGuard } from '../../common/guards/roles.guard';
import { Roles } from '../../common/decorators/roles.decorator';
import { ApiTags, ApiBearerAuth, ApiOperation, ApiParam } from '@nestjs/swagger';
import { UserRole } from '@prisma/client';
import { ComunicadosService } from './comunicado.service';

@ApiTags('comunicados')
@Controller('comunicados')
@UseGuards(JwtAuthGuard, RolesGuard)
@ApiBearerAuth()
export class ComunicadosController {
  constructor(private readonly comunicadosService: ComunicadosService) {}

  @Post()
  @Roles(UserRole.admin, UserRole.secretaria, UserRole.professor)
  @ApiOperation({ summary: 'Criar novo comunicado' })
  create(@Body() createComunicadoDto: CreateComunicadoDto) {
    return this.comunicadosService.create(createComunicadoDto);
  }

  @Get()
  @Roles(UserRole.admin, UserRole.secretaria, UserRole.professor)
  @ApiOperation({ summary: 'Listar comunicados com paginação e filtros' })
  findAll(@Query() filterDto: FilterComunicadoDto) {
    return this.comunicadosService.findAll(filterDto);
  }

  @Get('all')
  @Roles(UserRole.admin, UserRole.secretaria, UserRole.professor)
  @ApiOperation({ summary: 'Listar todos os comunicados (sem paginação)' })
  findAllWithoutPagination() {
    return this.comunicadosService.findAllWithoutPagination();
  }

  @Get('destinatario/:destinatario')
  @Roles(UserRole.admin, UserRole.secretaria, UserRole.professor)
  @ApiParam({ name: 'destinatario', description: 'Destinatário (todos-alunos, todos-professores, etc)' })
  @ApiOperation({ summary: 'Buscar comunicados por destinatário' })
  getByDestinatario(@Param('destinatario') destinatario: string) {
    return this.comunicadosService.getByDestinatario(destinatario);
  }

  @Get('estatisticas')
  @Roles(UserRole.admin, UserRole.secretaria)
  @ApiOperation({ summary: 'Obter estatísticas de comunicados' })
  getEstatisticas() {
    return this.comunicadosService.getEstatisticas();
  }

  @Get(':id')
  @Roles(UserRole.admin, UserRole.secretaria, UserRole.professor)
  @ApiParam({ name: 'id', description: 'ID do comunicado', type: 'number' })
  findOne(@Param('id', ParseIntPipe) id: number) {
    return this.comunicadosService.findOne(id);
  }

  @Patch(':id')
  @Roles(UserRole.admin, UserRole.secretaria, UserRole.professor)
  @ApiParam({ name: 'id', description: 'ID do comunicado', type: 'number' })
  update(
    @Param('id', ParseIntPipe) id: number,
    @Body() updateComunicadoDto: UpdateComunicadoDto,
  ) {
    return this.comunicadosService.update(id, updateComunicadoDto);
  }

  @Put(':id/enviar')
  @Roles(UserRole.admin, UserRole.secretaria, UserRole.professor)
  @ApiParam({ name: 'id', description: 'ID do comunicado', type: 'number' })
  @ApiOperation({ summary: 'Enviar comunicado' })
  enviar(@Param('id', ParseIntPipe) id: number) {
    return this.comunicadosService.enviar(id);
  }

  @Put(':id/lido')
  @Roles(UserRole.admin, UserRole.secretaria, UserRole.professor, UserRole.aluno)
  @ApiParam({ name: 'id', description: 'ID do comunicado', type: 'number' })
  @ApiOperation({ summary: 'Marcar comunicado como lido' })
  marcarLido(
    @Param('id', ParseIntPipe) id: number,
    @Request() req: any,
  ) {
    const usuarioId = req.user.id;
    return this.comunicadosService.marcarLido(id, usuarioId);
  }

  @Post(':id/respostas')
  @Roles(UserRole.admin, UserRole.secretaria, UserRole.professor, UserRole.aluno)
  @ApiParam({ name: 'id', description: 'ID do comunicado', type: 'number' })
  @ApiOperation({ summary: 'Adicionar resposta a um comunicado' })
  adicionarResposta(
    @Param('id', ParseIntPipe) id: number,
    @Body('mensagem') mensagem: string,
    @Request() req: any,
  ) {
    const usuarioId = req.user.id;
    return this.comunicadosService.adicionarResposta(id, usuarioId, mensagem);
  }

  @Delete(':id')
  @Roles(UserRole.admin)
  @ApiParam({ name: 'id', description: 'ID do comunicado', type: 'number' })
  remove(@Param('id', ParseIntPipe) id: number) {
    return this.comunicadosService.remove(id);
  }
}