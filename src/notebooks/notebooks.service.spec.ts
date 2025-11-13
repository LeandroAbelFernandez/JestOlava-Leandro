import { Test, TestingModule } from '@nestjs/testing';
import { NotebooksService } from './notebooks.service';
import { getRepositoryToken } from '@nestjs/typeorm';
import { Notebook } from './entities/notebook.entity';
import { Repository } from 'typeorm';

describe('NotebooksService', () => {
  let service: NotebooksService;
  let repo: Repository<Notebook>;

  // Mock de los métodos del repositorio
  const mockNotebookRepo = {
    find: jest.fn(),
    create: jest.fn(),
    save: jest.fn(),
  };

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      providers: [
        NotebooksService,
        {
          // En lugar del repositorio real de TypeORM, usamos el mock
          provide: getRepositoryToken(Notebook),
          useValue: mockNotebookRepo,
        },
      ],
    }).compile();

    service = module.get<NotebooksService>(NotebooksService);
    repo = module.get<Repository<Notebook>>(getRepositoryToken(Notebook));
  });

  // el servicio debería existir
  it('should be defined', () => {
    expect(service).toBeDefined();
  });

  // findAll debería devolver una lista de notebooks
  it('findAll debería devolver un array de notebooks', async () => {
    const notebooks = [{ id: 1, title: 'Test', content: 'Contenido' }];
    mockNotebookRepo.find.mockResolvedValue(notebooks);

    expect(await service.findAll()).toBe(notebooks);
  });

  //create debería crear y guardar una notebook
  it('create debería crear una nueva notebook', async () => {
    const dto = { title: 'Nueva', content: 'Contenido de prueba' };
    const notebook = { id: 1, ...dto };

    // mockeamos el comportamiento del repositorio
    mockNotebookRepo.create.mockReturnValue(notebook);
    mockNotebookRepo.save.mockResolvedValue(notebook);

    expect(await service.create(dto)).toBe(notebook);
    expect(mockNotebookRepo.create).toHaveBeenCalledWith(dto);
    expect(mockNotebookRepo.save).toHaveBeenCalledWith(notebook);
  });
});
