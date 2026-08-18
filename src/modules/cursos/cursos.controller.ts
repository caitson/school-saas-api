import {
  Controller,
  Get,
  Post,
  Body,
  Patch,
  Param,
  Delete,
  UseGuards,
  ParseIntPipe,
  Query,
} from '@nestjs/common';
import { JwtAuthGuard } from '../../common/guards/jwt-auth.guard';
import { RolesGuard } from '../../common/guards/roles.guard';
import { Roles } from '../../common/decorators/roles.decorator';
import { ApiTags, ApiBearerAuth, ApiOperation, ApiParam, ApiQuery } from '@nestjs/swagger';
import { UserRole } from '@prisma/client';
import { CreateNiveisDto } from './dto/create-niveis.dto';
import { CursosService } from './cursos.service';
import { CreatePrecoCursoDto } from './dto/create-preco-curso.dto';
import { FilterPrecoDto } from './dto/filter-preco.dto';
import { UpdatePrecoCursoDto } from './dto/update-preco-curso.dto';
import { CreateCursoDto } from './dto/create-curso.dto';
import { UpdateCursoDto } from './dto/update-curso.dto';
import { UpdateNiveisDto } from './dto/update-niveis.dto';
import { FilterCursoDto } from './dto/filter-curso.dto';
import { FilterNivelDto } from './dto/filter-nivel.dto';

@ApiTags('cursos')
@Controller('cursos')
@UseGuards(JwtAuthGuard, RolesGuard)
@ApiBearerAuth()
export class CursosController {
  constructor(private readonly cursosService: CursosService) { }

  @Post()
  @Roles(UserRole.admin, UserRole.secretaria)
  @ApiOperation({ summary: 'Criar novo curso de ensino' })
  createCurso(@Body() createNivelDto: CreateCursoDto) {
    return this.cursosService.createCurso(createNivelDto);
  }

  @Get()
  @Roles(UserRole.admin, UserRole.secretaria, UserRole.professor)
  @ApiOperation({ summary: 'Listar cursos com paginação e filtros' })
  findAllCursos(@Query() filterDto: FilterCursoDto) {
    return this.cursosService.findAllWithPagination(filterDto);
  }

  @Get('all')
  @Roles(UserRole.admin, UserRole.secretaria, UserRole.professor)
  @ApiOperation({ summary: 'Listar todos os cursos (sem paginação)' })
  findAllCursosWithoutPagination() {
    return this.cursosService.findAllCursos();
  }

  @Post('niveis')
  @Roles(UserRole.admin, UserRole.secretaria)
  @ApiOperation({ summary: 'Criar novo nível de ensino' })
  createNivel(@Body() createNivelDto: CreateNiveisDto) {
    return this.cursosService.createNivel(createNivelDto);
  }

  @Get('niveis')
  @Roles(UserRole.admin, UserRole.secretaria, UserRole.professor)
  @ApiOperation({ summary: 'Listar níveis de ensino com paginação e filtros' })
  findAllNiveis(@Query() filterDto: FilterNivelDto) {
    console.log("Listar níveis de ensino com paginação ::: >>>>");
    return this.cursosService.findAllNiveisWithPagination(filterDto);
  }

  @Get('niveis/all')
  @Roles(UserRole.admin, UserRole.secretaria, UserRole.professor)
  @ApiOperation({ summary: 'Listar todos os níveis de ensino (sem paginação)' })
  findAllNiveisWithoutPagination() {
    console.log("Listar todos os níveis de ensino ::: >>>>");
    return this.cursosService.findAllNiveis();
  }

  @Get('niveis/:id')
  @Roles(UserRole.admin, UserRole.secretaria, UserRole.professor)
  @ApiParam({ name: 'id', description: 'ID do nível', type: 'number' })
  findOneNivel(@Param('id', ParseIntPipe) id: number) {
    return this.cursosService.findOneNivel(id);
  }

  @Patch('niveis/:id')
  @Roles(UserRole.admin)
  @ApiParam({ name: 'id', description: 'ID do nível', type: 'number' })
  updateNivel(
    @Param('id', ParseIntPipe) id: number,
    @Body() updateNivelDto: UpdateNiveisDto,
  ) {
    return this.cursosService.updateNivel(id, updateNivelDto);
  }

  @Delete('niveis/:id')
  @Roles(UserRole.admin)
  @ApiParam({ name: 'id', description: 'ID do nível', type: 'number' })
  removeNivel(@Param('id', ParseIntPipe) id: number) {
    return this.cursosService.removeNivel(id);
  }

  @Post('precos')
  @Roles(UserRole.admin, UserRole.financeiro)
  @ApiOperation({ summary: 'Definir preço de curso para um nível e ano' })
  createPreco(@Body() createPrecoDto: CreatePrecoCursoDto) {
    return this.cursosService.createPreco(createPrecoDto);
  }

  @Get('precos')
  @Roles(UserRole.admin, UserRole.financeiro, UserRole.secretaria)
  @ApiOperation({ summary: 'Listar preços com paginação e filtros' })
  findAllPrecos(@Query() filterDto: FilterPrecoDto) {
    return this.cursosService.findAllPrecos(filterDto);
  }

  @Get('precos/:id')
  @Roles(UserRole.admin, UserRole.financeiro, UserRole.secretaria)
  @ApiParam({ name: 'id', description: 'ID do preço', type: 'number' })
  findOnePreco(@Param('id', ParseIntPipe) id: number) {
    return this.cursosService.findOnePreco(id);
  }

  @Get('precos/cursos/:cursoId')
  @Roles(UserRole.admin, UserRole.financeiro, UserRole.secretaria)
  @ApiOperation({ summary: 'Buscar preço de um nível em um ano específico' })
  @ApiParam({ name: 'cursoId', description: 'ID do nível', type: 'number' })
  @ApiQuery({ name: 'ano', description: 'Ano letivo', type: 'number' })
  findPrecoByNivelAndAno(
    @Param('cursoId', ParseIntPipe) cursoId: number,
    @Query('ano', ParseIntPipe) ano: number,
  ) {
    return this.cursosService.findPrecoByCursoAndAno(cursoId, ano);
  }

  @Patch('precos/:id')
  @Roles(UserRole.admin, UserRole.financeiro)
  @ApiParam({ name: 'id', description: 'ID do preço', type: 'number' })
  updatePreco(
    @Param('id', ParseIntPipe) id: number,
    @Body() updatePrecoDto: UpdatePrecoCursoDto,
  ) {
    return this.cursosService.updatePreco(id, updatePrecoDto);
  }

  @Delete('precos/:id')
  @Roles(UserRole.admin)
  @ApiParam({ name: 'id', description: 'ID do preço', type: 'number' })
  removePreco(@Param('id', ParseIntPipe) id: number) {
    return this.cursosService.removePreco(id);
  }

  @Get(':id')
  @Roles(UserRole.admin, UserRole.secretaria, UserRole.professor)
  @ApiParam({ name: 'id', description: 'ID do curso', type: 'number' })
  findOneCurso(@Param('id', ParseIntPipe) id: number) {
    return this.cursosService.findOneCurso(id);
  }

  @Patch(':id')
  @Roles(UserRole.admin)
  @ApiParam({ name: 'id', description: 'ID do curso', type: 'number' })
  updateCurso(
    @Param('id', ParseIntPipe) id: number,
    @Body() updateNivelDto: UpdateCursoDto,
  ) {
    return this.cursosService.updateCurso(id, updateNivelDto);
  }

  @Delete(':id')
  @Roles(UserRole.admin)
  @ApiParam({ name: 'id', description: 'ID do curso', type: 'number' })
  removeCurso(@Param('id', ParseIntPipe) id: number) {
    return this.cursosService.removeCurso(id);
  }
}