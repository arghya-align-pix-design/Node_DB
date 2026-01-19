// src/config.ts
export type Env = 'development' | 'production' | 'test';
export type LogLevel = 'debug' | 'info' | 'warn' | 'error';

export interface AppConfig {
  port: number;
  logLevel: LogLevel;
  env: Env;
}

const LOG_LEVELS: LogLevel[] = ['debug', 'info', 'warn', 'error'];
const ENVS: Env[] = ['development', 'production', 'test'];

export function loadConfig(): AppConfig {
  const port=parseInt(process.env.PORT || '3000',10)
  
  const logLevel = LOG_LEVELS.includes(process.env.LOG_LEVEL as LogLevel)
    ? (process.env.LOG_LEVEL as LogLevel)
    : 'info';
  

  const env = ENVS.includes(process.env.NODE_ENV as Env)
    ? (process.env.NODE_ENV as Env)
    : 'development';

  return {
    port,
    logLevel,
    env
  };
}