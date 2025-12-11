import { z } from 'zod';
import { config as loadDotenv } from 'dotenv';
import packageJson from '../package.json';
import { ServerConfig } from '@format-converter/server/server';

loadDotenv();

export const configSchema = z.object({
  server: z.object({
    port: z.coerce.number(),
  }),
  openAPI: z.object({
    info: z.object({
      title: z.string(),
      version: z.string(),
      description: z.string(),
    }),
  }),
  pythonFormatConverter: z.object({
    scriptPath: z.string(),
  }),
  logger: z.object({
    elasticsearch: z.object({
      url: z.string(),
      username: z.string(),
      password: z.string(),
      sslRejectUnauthorized: z.boolean(),
      index: z.string(),
    }),
  }),
});

const templatedConfig: z.infer<typeof configSchema> = {
  server: {
    port: Number(process.env.PORT!),
  },
  openAPI: {
    info: {
      title: packageJson.name,
      version: packageJson.version,
      description: packageJson.description,
    },
  },
  pythonFormatConverter: {
    scriptPath: process.env.PYTHON_FORMAT_CONVERTER_SCRIPT_PATH!,
  },
  logger: {
    elasticsearch: {
      url: process.env.ELASTICSEARCH_URL!,
      username: process.env.ELASTICSEARCH_USERNAME!,
      password: process.env.ELASTICSEARCH_PASSWORD!,
      sslRejectUnauthorized: process.env.ELASTICSEARCH_SSL_REJECT_UNAUTHORIZED === 'true',
      index: process.env.ELASTICSEARCH_INDEX!,
    },
  },
};
export const config = configSchema.parse(templatedConfig);
export type Config = z.infer<typeof configSchema>;
