import { Module } from '@nestjs/common';
import { FormatConverterModule } from './format-converter/format-converter.module';
import { ConfigModule, ConfigService } from '@nestjs/config';
import { ORPCModule, onError, onStart } from '@orpc/nest';
import { config } from './config';
import { REQUEST } from '@nestjs/core';
import { Request } from 'express'; // if you use express adapter
import path from 'path';
import { ServeStaticModule } from '@nestjs/serve-static';

// extend oRPC global context to make it type-safe inside your handlers/middlewares
declare module '@orpc/nest' {
  interface ORPCGlobalContext {
    request: Request;
  }
}

@Module({
  imports: [
    FormatConverterModule,
    ConfigModule.forRoot({
      isGlobal: true,
      load: [() => config],
    }),
    ServeStaticModule.forRoot({
      rootPath: path.join(__dirname, '..', 'public'),
    }),

    ORPCModule.forRootAsync({
      useFactory: (request: Request) => ({
        interceptors: [
          onError(error => {
            console.error(error);
          }),
        ],
        context: { request },
      }),
      inject: [REQUEST],
    }),
  ],
})
export class AppModule {}
