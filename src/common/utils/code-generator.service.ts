import { Injectable } from '@nestjs/common';
import { randomInt } from 'crypto';

@Injectable()
export class CodeGeneratorService {
  /**
   * Gera um código aleatório no formato PREFIXO-NNNN
   * @param prefix Letra ou string que antecede o número (ex: 'D', 'A')
   * @param length Quantidade de dígitos do número (padrão: 4)
   * @param min Mínimo valor (padrão: 0)
   * @param max Máximo valor (padrão: 9999)
   */
  generateCode(prefix: string, length: number = 4, min: number = 0, max: number = 9999): string {
    const randomNumber = randomInt(min, max + 1); // randomInt é exclusivo do limite superior
    const padded = randomNumber.toString().padStart(length, '0');
    return `${prefix}-${padded}`;
  }
}