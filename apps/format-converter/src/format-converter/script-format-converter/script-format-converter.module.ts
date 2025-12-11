import { ProcessService } from '@format-converter/nest/process.service';
import { ScriptFormatConverterService } from './script-format-converter.service';
import { ProcessModule } from '@format-converter/nest/process.module';
import { Module } from '@nestjs/common';
import { ConfigService } from '@nestjs/config';
import { Config } from 'src/config';
import { SCRIPT_FORMAT_CONVERTER_SCRIPTS_PATH } from './script-format-converter.model';

@Module({
  imports: [ProcessModule],
  providers: [
    ScriptFormatConverterService,
    {
      provide: SCRIPT_FORMAT_CONVERTER_SCRIPTS_PATH,
      useFactory: (configService: ConfigService<Config>) => configService.get('pythonFormatConverter').scriptPath,
      inject: [ConfigService],
    },
  ],
  exports: [ScriptFormatConverterService],
})
export class ScriptFormatConverterModule {}
