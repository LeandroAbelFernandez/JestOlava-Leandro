import { Test } from '@nestjs/testing';
import { INestApplication } from '@nestjs/common';
import * as request from 'supertest';
import { AppModule } from './../src/app.module';

describe('App E2E', () => {
  let app: INestApplication;

  beforeAll(async () => {
    const moduleFixture = await Test.createTestingModule({
      imports: [AppModule],
    }).compile();

    app = moduleFixture.createNestApplication();
    await app.init();
  });

  it('/GET notebooks (debería responder 200)', async () => {
    const response = await request(app.getHttpServer()).get('/notebooks');
    expect(response.status).toBe(200);
  });

  it('/POST notebooks (debería responder 201 o 400 si falla)', async () => {
    const response = await request(app.getHttpServer())
      .post('/notebooks')
      .send({ title: 'Test', content: 'Contenido' });
    expect([201, 400]).toContain(response.status);
  });

  afterAll(async () => {
    await app.close();
  });
});

