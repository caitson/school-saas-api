import {
  Controller,
  Get,
  Post,
  Put,
  Delete,
  Body,
  Param,
  Query,
  ParseIntPipe,
  HttpStatus,
  HttpCode,
} from '@nestjs/common';
import { ApiTags, ApiOperation, ApiResponse } from '@nestjs/swagger';
import { CursoDisciplinaService } from './curso-disciplina.service';
import { CreateCursoDisciplinaDto } from './dto/create-curso-disciplina.dto';
import { UpdateCursoDisciplinaDto } from './dto/update-curso-disciplina.dto';
import { FilterCursoDisciplinaDto } from './dto/FilterCursoDisciplinaDto';

@ApiTags('CursoDisciplina')
@Controller('cursos-disciplinas')
export class CursoDisciplinaController {
  constructor(private readonly service: CursoDisciplinaService) {}

  @Post()
  @ApiOperation({ summary: 'Criar associação curso-disciplina' })
  @ApiResponse({ status: 201, description: 'Associação criada com sucesso' })
  @ApiResponse({ status: 409, description: 'Conflito: já existe' })
  create(@Body() createDto: CreateCursoDisciplinaDto) {
    return this.service.create(createDto);
  }

  @Get()
  @ApiOperation({ summary: 'Listar associações com filtros' })
  @ApiResponse({ status: 200, description: 'Lista paginada' })
  findAll(@Query() filterDto: FilterCursoDisciplinaDto) {
    return this.service.findAll(filterDto);
  }

  @Get('curso/:cursoId')
  @ApiOperation({ summary: 'Listar disciplinas de um curso' })
  @ApiResponse({ status: 200, description: 'Disciplinas do curso' })
  findByCurso(@Param('cursoId', ParseIntPipe) cursoId: number) {
    return this.service.findByCurso(cursoId);
  }

  @Get('disciplina/:disciplinaId')
  @ApiOperation({ summary: 'Listar cursos que têm uma disciplina' })
  @ApiResponse({ status: 200, description: 'Cursos que oferecem a disciplina' })
  findByDisciplina(@Param('disciplinaId', ParseIntPipe) disciplinaId: number) {
    return this.service.findByDisciplina(disciplinaId);
  }

  @Get('grade/:cursoId')
  @ApiOperation({ summary: 'Obter grade curricular completa do curso (agrupada por semestre)' })
  @ApiResponse({ status: 200, description: 'Grade curricular' })
  getGrade(@Param('cursoId', ParseIntPipe) cursoId: number) {
    return this.service.getGradeCurricular(cursoId);
  }

  @Get(':id')
  @ApiOperation({ summary: 'Buscar uma associação por ID' })
  @ApiResponse({ status: 200, description: 'Associação encontrada' })
  @ApiResponse({ status: 404, description: 'Não encontrada' })
  findOne(@Param('id', ParseIntPipe) id: number) {
    return this.service.findOne(id);
  }

  @Put(':id')
  @ApiOperation({ summary: 'Atualizar associação' })
  @ApiResponse({ status: 200, description: 'Atualizada com sucesso' })
  @ApiResponse({ status: 404, description: 'Não encontrada' })
  @ApiResponse({ status: 409, description: 'Conflito de unicidade' })
  update(
    @Param('id', ParseIntPipe) id: number,
    @Body() updateDto: UpdateCursoDisciplinaDto,
  ) {
    return this.service.update(id, updateDto);
  }

  @Delete(':id')
  @HttpCode(HttpStatus.NO_CONTENT)
  @ApiOperation({ summary: 'Remover associação' })
  @ApiResponse({ status: 204, description: 'Removida com sucesso' })
  @ApiResponse({ status: 404, description: 'Não encontrada' })
  async remove(@Param('id', ParseIntPipe) id: number) {
    await this.service.remove(id);
  }
}