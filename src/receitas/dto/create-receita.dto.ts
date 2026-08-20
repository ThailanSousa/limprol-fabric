import { ApiProperty } from '@nestjs/swagger';

class IngredienteDto {
    @ApiProperty() materiaPrimaId: number;
    @ApiProperty() quantidade: number;
}

export class CreateReceitaDto {
    @ApiProperty() nomeProduto: string;
    @ApiProperty() descricao: string;
    @ApiProperty() rendimento: number;
    @ApiProperty() unidadeRendimento: string;
    @ApiProperty({ type: [IngredienteDto] }) ingredientes: IngredienteDto[];
}