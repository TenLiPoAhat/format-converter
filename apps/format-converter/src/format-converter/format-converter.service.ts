import type { FileExtension } from '@format-converter/types/file';
import { mimeTypeToExtension } from '@format-converter/types/file';
import { Inject, Injectable, Logger } from '@nestjs/common';
import { type ConversionStrategy } from './format-converter.model';
import { CONVERSION_STRATEGY_TOKEN } from './format-converter.model';
import { ConvertDocumentInput } from '../app.router.schema';
import path from 'path';
@Injectable()
export class FormatConverterService {
  constructor(@Inject(CONVERSION_STRATEGY_TOKEN) private readonly conversionStrategies: ConversionStrategy) {}

  public async convert({ file, to }: ConvertDocumentInput): Promise<File> {
    const fromFileExtention = mimeTypeToExtension(file.type);
    const strategy = this.conversionStrategies.find(strategy =>
      strategy.for.find(pair => pair.from === fromFileExtention && pair.to === to),
    );

    if (!strategy) {
      throw new Error(`No conversion strategy found for ${fromFileExtention} to ${to}`);
    }

    const convertedFile = await strategy.converter.convert(file, to);
    const filename = path.basename(convertedFile.name!);
    return new File([convertedFile], filename, {
      type: convertedFile.type,
    });
  }
}
