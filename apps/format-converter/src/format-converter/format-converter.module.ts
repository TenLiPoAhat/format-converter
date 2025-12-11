import { Module } from '@nestjs/common';
import { ProcessModule } from '@format-converter/nest/process.module';
import { FormatConverterController } from './format-converter.controller';
import { FormatConverterService } from './format-converter.service';
import { CONVERSION_STRATEGY_TOKEN, ConversionStrategy } from './format-converter.model';
import { ScriptFormatConverterModule } from './script-format-converter/script-format-converter.module';
import { ScriptFormatConverterService } from './script-format-converter/script-format-converter.service';
import { MulterModule } from '@nestjs/platform-express';
import { diskStorage } from 'multer';

@Module({
  imports: [
    MulterModule.register({
      storage: diskStorage({
        destination: '/tmp',
        filename: (_, file, cb) => {
          cb(null, file.originalname);
        },
      }),
    }),
    ProcessModule,
    ScriptFormatConverterModule,
  ],
  providers: [
    {
      provide: CONVERSION_STRATEGY_TOKEN,
      useFactory: (scriptConverterService: ScriptFormatConverterService): ConversionStrategy => [
        {
          for: [
            {
              from: 'pptx',
              to: 'pdf',
            },
          ],
          converter: scriptConverterService,
        },
      ],
      inject: [ScriptFormatConverterService],
    },
    FormatConverterService,
  ],
  controllers: [FormatConverterController],
  exports: [FormatConverterService],
})
export class FormatConverterModule {}
