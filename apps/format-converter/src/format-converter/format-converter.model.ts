import type { FileExtension } from '@format-converter/types/file';

export type ConversionStrategy = {
  for: {
    from: FileExtension;
    to: FileExtension;
  }[];
  converter: IFormatConverter;
}[];

export interface IFormatConverter {
  convert(file: Bun.BunFile, to: FileExtension): Promise<Bun.BunFile>;
}

export const CONVERSION_STRATEGY_TOKEN = 'CONVERSION_STRATEGY_TOKEN';
