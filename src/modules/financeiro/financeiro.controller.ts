import {
  Controller, Get, Post, Body, Patch, Param, Delete, UseGuards,
  ParseIntPipe, Query, Put
} from '@nestjs/common';
import { FinanceiroService } from './financeiro.service';
import { CreateTransacaoDto } from './dto/create-transacao.dto';
import { UpdateTransacaoDto } from './dto/update-transacao.dto';
import { FilterTransacaoDto } from './dto/filter-transacao.dto';
import { JwtAuthGuard } from '../../common/guards/jwt-auth.guard';
import { RolesGuard } from '../../common/guards/roles.guard';
import { Roles } from '../../common/decorators/roles.decorator';
import { ApiTags, ApiBearerAuth, ApiOperation, ApiParam, ApiQuery } from '@nestjs/swagger';
import { UserRole, StatusTransacao } from '@prisma/client';

@ApiTags('financeiro')
@Controller('financeiro')
@UseGuards(JwtAuthGuard, RolesGuard)
@ApiBearerAuth()
export class FinanceiroController {
  constructor(private readonly financeiroService: FinanceiroService) {}

  @Post('transacoes')
  @Roles(UserRole.admin, UserRole.financeiro)
  @ApiOperation({ summary: 'Criar nova transação' })
  create(@Body() createTransacaoDto: CreateTransacaoDto) {
    return this.financeiroService.create(createTransacaoDto);
  }

  @Get('transacoes')
  @Roles(UserRole.admin, UserRole.financeiro, UserRole.secretaria)
  @ApiOperation({ summary: 'Listar transações com paginação e filtros' })
  findAll(@Query() filterDto: FilterTransacaoDto) {
    return this.financeiroService.findAll(filterDto);
  }

  @Get('transacoes/all')
  @Roles(UserRole.admin, UserRole.financeiro)
  @ApiOperation({ summary: 'Listar todas as transações (sem paginação)' })
  findAllWithoutPagination() {
    return this.financeiroService.findAllWithoutPagination();
  }

  @Get('transacoes/:id')
  @Roles(UserRole.admin, UserRole.financeiro, UserRole.secretaria)
  @ApiParam({ name: 'id', description: 'ID da transação', type: 'number' })
  findOne(@Param('id', ParseIntPipe) id: number) {
    return this.financeiroService.findOne(id);
  }

  @Patch('transacoes/:id')
  @Roles(UserRole.admin, UserRole.financeiro)
  @ApiParam({ name: 'id', description: 'ID da transação', type: 'number' })
  update(
    @Param('id', ParseIntPipe) id: number,
    @Body() updateTransacaoDto: UpdateTransacaoDto,
  ) {
    return this.financeiroService.update(id, updateTransacaoDto);
  }

  @Put('transacoes/:id/status')
  @Roles(UserRole.admin, UserRole.financeiro)
  @ApiParam({ name: 'id', description: 'ID da transação', type: 'number' })
  changeStatus(
    @Param('id', ParseIntPipe) id: number,
    @Body('status') status: StatusTransacao,
  ) {
    return this.financeiroService.changeStatus(id, status);
  }

  @Delete('transacoes/:id')
  @Roles(UserRole.admin)
  @ApiParam({ name: 'id', description: 'ID da transação', type: 'number' })
  remove(@Param('id', ParseIntPipe) id: number) {
    return this.financeiroService.remove(id);
  }

  @Get('resumo')
  @Roles(UserRole.admin, UserRole.financeiro)
  @ApiOperation({ summary: 'Obter resumo financeiro' })
  @ApiQuery({ name: 'ano', required: false, type: 'number' })
  @ApiQuery({ name: 'mes', required: false, type: 'number' })
  getResumo(
    @Query('ano') ano?: number,
    @Query('mes') mes?: number,
  ) {
    return this.financeiroService.getResumo(ano, mes);
  }

  @Get('aluno/:alunoId/saldo')
  @Roles(UserRole.admin, UserRole.financeiro, UserRole.secretaria)
  @ApiParam({ name: 'alunoId', description: 'ID do aluno', type: 'number' })
  @ApiOperation({ summary: 'Obter saldo do aluno' })
  getSaldoAluno(@Param('alunoId', ParseIntPipe) alunoId: number) {
    return this.financeiroService.getSaldoAluno(alunoId);
  }
}