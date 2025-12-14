import { FormatConverterService } from './format-converter.service';
import { Implement, ORPCGlobalContext } from '@orpc/nest';
import { implement } from '@orpc/server';
import { Controller, UploadedFile, UseInterceptors } from '@nestjs/common';
import router from '../app.router';
import { FileInterceptor } from '@nestjs/platform-express';

@Controller()
export class FormatConverterController {
  constructor(private readonly formatConverterService: FormatConverterService) {}

  @UseInterceptors(FileInterceptor('file'))
  @Implement(router.convert)
  async convert(@UploadedFile() file: Express.Multer.File) {
    return implement(router.convert)
      .$context<ORPCGlobalContext>()
      .handler(({ input }) => {
        return this.formatConverterService.convert({
          ...input,
          file: Bun.file(file.path, {
            type: file.mimetype,
          }),
        });
      });
  }
}
