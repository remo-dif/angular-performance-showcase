module.exports = {
  ci: {
    collect: {
      startServerCommand: 'pnpm preview',
      startServerReadyPattern: 'Preview listening',
      url: ['/dashboard', '/products', '/analytics'].map(path => `http://127.0.0.1:4300${path}`),
      numberOfRuns: 7,
      settings: {
        onlyCategories: ['performance'],
        formFactor: 'mobile',
        throttlingMethod: 'simulate',
      },
    },
  },
};
