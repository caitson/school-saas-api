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
import { NiveisEnsinoService } from './niveis-ensino.service';
import { JwtAuthGuard } from '../../common/guards/jwt-auth.guard';
import { RolesGuard } from '../../common/guards/roles.guard';
import { Roles } from '../../common/decorators/roles.decorator';
import { ApiTags, ApiBearerAuth, ApiOperation, ApiParam, ApiQuery } from '@nestjs/swagger';
import { UserRole } from '@prisma/client';
import { CreateNiveislEnsinoDto } from './dto/create-niveis-ensino.dto';
import { UpdateNiveisEnsinoDto } from './dto/update-niveis-ensino.dto';
import { CreatePrecoMensalidadeDto } from './dto/create-preco-mensalidade.dto';
import { FilterPrecoMensalidadeDto } from './dto/filter-preco-mensalidade.dto';
import { UpdatePrecoMensalidadeDto } from './dto/update-preco-mensalidade.dto';

@ApiTags('niveis-ensino')
@Controller('niveis-ensino')
@UseGuards(JwtAuthGuard, RolesGuard)
@ApiBearerAuth()
export class NiveisEnsinoController {
  constructor(private readonly niveisEnsinoService: NiveisEnsinoService) {}

  @Post()
  @Roles(UserRole.admin, UserRole.secretaria)
  @ApiOperation({ summary: 'Criar novo nível de ensino' })
  createNivel(@Body() createNivelDto: CreateNiveislEnsinoDto) {
    return this.niveisEnsinoService.createNivel(createNivelDto);
  }

  @Get()
  @Roles(UserRole.admin, UserRole.secretaria, UserRole.professor)
  @ApiOperation({ summary: 'Listar todos os níveis de ensino' })
  findAllNiveis() {
    return this.niveisEnsinoService.findAllNiveis();
  }

  @Get(':id')
  @Roles(UserRole.admin, UserRole.secretaria, UserRole.professor)
  @ApiParam({ name: 'id', description: 'ID do nível', type: 'number' })
  findOneNivel(@Param('id', ParseIntPipe) id: number) {
    return this.niveisEnsinoService.findOneNivel(id);
  }

  @Patch(':id')
  @Roles(UserRole.admin)
  @ApiParam({ name: 'id', description: 'ID do nível', type: 'number' })
  updateNivel(
    @Param('id', ParseIntPipe) id: number,
    @Body() updateNivelDto: UpdateNiveisEnsinoDto,
  ) {
    return this.niveisEnsinoService.updateNivel(id, updateNivelDto);
  }

  @Delete(':id')
  @Roles(UserRole.admin)
  @ApiParam({ name: 'id', description: 'ID do nível', type: 'number' })
  removeNivel(@Param('id', ParseIntPipe) id: number) {
    return this.niveisEnsinoService.removeNivel(id);
  }

  @Post('precos')
  @Roles(UserRole.admin, UserRole.financeiro)
  @ApiOperation({ summary: 'Definir preço de mensalidade para um nível e ano' })
  createPreco(@Body() createPrecoDto: CreatePrecoMensalidadeDto) {
    return this.niveisEnsinoService.createPreco(createPrecoDto);
  }

  @Get('preco')
  @Roles(UserRole.admin, UserRole.financeiro, UserRole.secretaria)
  @ApiOperation({ summary: 'Listar preços com paginação e filtros' })
  findAllPrecos(@Query() filterDto: FilterPrecoMensalidadeDto) {
    return this.niveisEnsinoService.findAllPrecos(filterDto);
  }

  @Get('precos/:id')
  @Roles(UserRole.admin, UserRole.financeiro, UserRole.secretaria)
  @ApiParam({ name: 'id', description: 'ID do preço', type: 'number' })
  findOnePreco(@Param('id', ParseIntPipe) id: number) {
    return this.niveisEnsinoService.findOnePreco(id);
  }

  @Get('precos/nivel/:nivelId')
  @Roles(UserRole.admin, UserRole.financeiro, UserRole.secretaria)
  @ApiOperation({ summary: 'Buscar preço de um nível em um ano específico' })
  @ApiParam({ name: 'nivelId', description: 'ID do nível', type: 'number' })
  @ApiQuery({ name: 'ano', description: 'Ano letivo', type: 'number' })
  findPrecoByNivelAndAno(
    @Param('nivelId', ParseIntPipe) nivelId: number,
    @Query('ano', ParseIntPipe) ano: number,
  ) {
    return this.niveisEnsinoService.findPrecoByNivelAndAno(nivelId, ano);
  }

  @Patch('precos/:id')
  @Roles(UserRole.admin, UserRole.financeiro)
  @ApiParam({ name: 'id', description: 'ID do preço', type: 'number' })
  updatePreco(
    @Param('id', ParseIntPipe) id: number,
    @Body() updatePrecoDto: UpdatePrecoMensalidadeDto,
  ) {
    return this.niveisEnsinoService.updatePreco(id, updatePrecoDto);
  }

  @Delete('precos/:id')
  @Roles(UserRole.admin)
  @ApiParam({ name: 'id', description: 'ID do preço', type: 'number' })
  removePreco(@Param('id', ParseIntPipe) id: number) {
    return this.niveisEnsinoService.removePreco(id);
  }
}