import { FormatConverterService } from './format-converter.service';
import { Implement, ORPCGlobalContext } from '@orpc/nest';
import { implement } from '@orpc/server';
import { Controller, UseInterceptors } from '@nestjs/common';
import router from '../app.router';
import { FileInterceptor } from '@nestjs/platform-express';

@Controller()
export class FormatConverterController {
  constructor(private readonly formatConverterService: FormatConverterService) {}

  @UseInterceptors(FileInterceptor('file'))
  @Implement(router.convert)
  async convert() {
    return implement(router.convert)
      .$context<ORPCGlobalContext>()
      .handler(({ input, context }) => {
        return this.formatConverterService.convert({
          ...input,
          file: Bun.file(context.request.file!.path, {
            type: context.request.file!.mimetype,
          }),
        });
      });
  }
}
