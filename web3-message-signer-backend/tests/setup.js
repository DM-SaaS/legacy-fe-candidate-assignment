process.env.NODE_ENV = 'test';
process.env.PORT = 5001;

if (process.env.SHOW_LOGS !== 'true') {
  global.console = {
    ...console,
    log: jest.fn(),
    info: jest.fn(),
    warn: jest.fn(),
    error: jest.fn(),
  };
}

jest.setTimeout(10000); 