import {
  ArgumentsHost,
  Catch,
  ExceptionFilter,
  HttpException,
} from '@nestjs/common';
import { Response } from 'express';
import { AppService } from '../../app.service.js';
import { LogType } from '../schema/log.schema.js';

@Catch(HttpException)
export class LogFilter<T extends HttpException> implements ExceptionFilter {
  constructor(private readonly appService: AppService) {}
  async catch(exception: T, host: ArgumentsHost) {
    const response = host.switchToHttp().getResponse<Response>();
    const status = exception.getStatus();

    if (status === 404) {
      response.status(404).send({ statusCode: status, message: 'not found' });
    } else {
      response.send(exception.getResponse());
    }
    await this.appService.log({
      type: LogType.Error,
      content: JSON.stringify(exception.getResponse()),
    });
  }
}
