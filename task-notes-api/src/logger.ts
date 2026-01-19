// src/logger.ts
import type{ AppConfig } from './config.ts';

type LogLevel = 'debug' | 'info' | 'warn' | 'error';

const levels: Record<LogLevel, number> = {
  debug: 10,
  info: 20,
  warn: 30,
  error: 40
};

export interface Logger {
  debug(message: string): void;
  info(message: string): void;
  warn(message: string): void;
  error(message: string): void;
}

export function createLogger(config: AppConfig): Logger {
  const currentLevel = levels[config.logLevel];

  function log(level: LogLevel, message: string) {
    if (levels[level] < currentLevel) return;

    const timestamp = new Date().toISOString();
    const output = `[${timestamp}] [${level.toUpperCase()}] ${message}`;

    if (level === 'error') {
      console.error(output);
    } else {
      console.log(output);
    }
  }

  return {
    debug: (msg) => log('debug', msg),
    info: (msg) => log('info', msg),
    warn: (msg) => log('warn', msg),
    error: (msg) => log('error', msg)
  };
}
