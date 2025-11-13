import { Test, TestingModule } from '@nestjs/testing';
import { NotebooksController } from './notebooks.controller';
import { NotebooksService } from './notebooks.service';
import { getRepositoryToken } from '@nestjs/typeorm';
import { Notebook } from './entities/notebook.entity';

describe('Integración Notebooks (Controller + Service)', () => {
  let controller: NotebooksController;
  let service: NotebooksService;

  // Mock del repositorio (como antes)
  const mockRepo = {
    find: jest.fn(),
    create: jest.fn(),
    save: jest.fn(),
  };

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      controllers: [NotebooksController],
      providers: [
        NotebooksService,
        { provide: getRepositoryToken(Notebook), useValue: mockRepo },
      ],
    }).compile();

    controller = module.get<NotebooksController>(NotebooksController);
    service = module.get<NotebooksService>(NotebooksService);
  });

  it('debería devolver notebooks desde el controlador usando el servicio', async () => {
    const notebooks = [{ id: 1, title: 'Test', content: 'Contenido' }];
    mockRepo.find.mockResolvedValue(notebooks);

    const result = await controller.findAll();
    expect(result).toEqual(notebooks);
  });

  it('debería crear una notebook desde el controlador', async () => {
    const dto = { title: 'Nueva', content: 'Contenido' };
    const notebook = { id: 1, ...dto };
    mockRepo.create.mockReturnValue(notebook);
    mockRepo.save.mockResolvedValue(notebook);

    const result = await controller.create(dto);
    expect(result).toEqual(notebook);
  });
});
