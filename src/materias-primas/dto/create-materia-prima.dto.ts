import { ApiProperty } from '@nestjs/swagger';

export class CreateMateriaPrimaDto {
  @ApiProperty() nome: string;
  @ApiProperty() lote: string;
  @ApiProperty() fornecedor: string;
  @ApiProperty() dataCompra: Date;
  @ApiProperty() dataValidade: Date;
  @ApiProperty() quantidadeAdquirida: number;
  @ApiProperty() quantidadeMinima: number;
}