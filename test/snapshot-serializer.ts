export = {
  test: (val: unknown) => typeof val === 'string',
  print: (val: unknown) => {
    const newVal = (val as string).replace(/[0-9A-Fa-f]{64}\.zip/, '[HASH REMOVED]');
    return `"${newVal}"`;
  },
}
