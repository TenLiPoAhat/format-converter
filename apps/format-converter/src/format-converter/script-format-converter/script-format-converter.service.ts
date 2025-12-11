import { Inject, Injectable } from '@nestjs/common';
import { ProcessService } from '@format-converter/nest/process.service';
import type { FileExtension } from '@format-converter/types/file';
import { mimeTypeToExtension } from '@format-converter/types/file';
import { SCRIPT_FORMAT_CONVERTER_SCRIPTS_PATH } from './script-format-converter.model';
import { IFormatConverter } from '../format-converter.model';
import { readdir } from 'fs/promises';
import path from 'path';
import { $ } from 'bun';

@Injectable()
export class ScriptFormatConverterService implements IFormatConverter {
  constructor(
    @Inject(SCRIPT_FORMAT_CONVERTER_SCRIPTS_PATH)
    private readonly scriptPath: string,
  ) {}

  async convert(file: Bun.BunFile, to: FileExtension): Promise<Bun.BunFile> {
    const from = mimeTypeToExtension(file.type);
    const scriptPath = await this.findScript(from, to);

    if (scriptPath === undefined) {
      throw new Error(`No matching sciprt found for converting ${from} to ${to}`);
    }

    const scriptFullPath = path.join(this.scriptPath, scriptPath);
    const convertedFile = await this.runScript(file, scriptFullPath);
    return convertedFile;
  }

  private async runScript(file: Bun.BunFile, scriptPath: string): Promise<Bun.BunFile> {
    const filePath = file.name!;
    try {
      const convertedFilePath = await $`${scriptPath} ${filePath}`.text();
      const convertedFile = Bun.file(convertedFilePath);
      return convertedFile;
    } catch (error) {
      throw new Error(`Error converting file using - ${scriptPath}:\n${error}`);
    }
  }

  private async findScript(from: FileExtension, to: FileExtension): Promise<string | undefined> {
    const pattern = `${from}-to-${to}.`;
    const files = await readdir(this.scriptPath);
    return files.find(file => file.startsWith(pattern));
  }
}
