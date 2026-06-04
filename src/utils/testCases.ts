export interface TestCase {
  name: string;
  template: string;
  values: Record<string, string>;
  expected: string;
}

export const TEST_CASES: TestCase[] = [
  {
    name: 'Basic substitution',
    template: 'Hello [name]',
    values: { name: 'Jim' },
    expected: 'Hello Jim',
  },
  {
    name: 'Escaped brackets',
    template: 'Hello [name] [[author]]',
    values: { name: 'Jim' },
    expected: 'Hello Jim [author]',
  },
  {
    name: 'Multiple tokens',
    template: '[greeting] [name]!',
    values: { greeting: 'Hello', name: 'World' },
    expected: 'Hello World!',
  },
  {
    name: 'Missing key preserves token',
    template: 'Hello [name] [unknown]',
    values: { name: 'Jim' },
    expected: 'Hello Jim [unknown]',
  },
  {
    name: 'Only escaped brackets',
    template: '[[test]]',
    values: {},
    expected: '[test]',
  },
];
