import { Test, TestingModule } from '@nestjs/testing';
import { MateriasPrimasService } from './materias-primas.service';

describe('MateriasPrimasService', () => {
  let service: MateriasPrimasService;

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      providers: [MateriasPrimasService],
    }).compile();

    service = module.get<MateriasPrimasService>(MateriasPrimasService);
  });

  it('should be defined', () => {
    expect(service).toBeDefined();
  });
});
