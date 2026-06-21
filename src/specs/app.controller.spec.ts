import { Test, TestingModule } from '@nestjs/testing'
import { AppController } from '../app.controller'
import { AppService } from '../app.service'

describe('AppController', () => {
  let appController: AppController

  beforeEach(async () => {
    const app: TestingModule = await Test.createTestingModule({
      controllers: [AppController],
      providers: [AppService],
    }).compile()

    appController = await app.resolve<AppController>(AppController)
  })

  describe('root', () => {
    it('should return {"message":"OK"}', async () => {
      expect(await appController.health()).toStrictEqual({ message: 'OK' })
    })
  })
})
