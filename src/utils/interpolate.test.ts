import { interpolate } from './interpolate';

describe('interpolate', () => {
  it('should replace a simple token with its value', () => {
    expect(interpolate('Hello [name]', { name: 'Jim' })).toBe('Hello Jim');
  });

  it('should handle escaped brackets correctly', () => {
    expect(interpolate('Hello [name] [[author]]', { name: 'Jim' })).toBe('Hello Jim [author]');
  });

  it('should handle multiple tokens', () => {
    expect(interpolate('[greeting] [name]', { greeting: 'Hello', name: 'World' })).toBe('Hello World');
  });

  it('should handle escaped opening bracket', () => {
    expect(interpolate('[[token]]', {})).toBe('[token]');
  });

  it('should handle text with no tokens', () => {
    expect(interpolate('Hello World', {})).toBe('Hello World');
  });

  it('should handle empty template', () => {
    expect(interpolate('', {})).toBe('');
  });

  it('should handle missing keys by keeping original token', () => {
    expect(interpolate('Hello [name]', {})).toBe('Hello [name]');
  });

  it('should handle multiple occurrences of same token', () => {
    expect(interpolate('[name] likes [food]', { name: 'Alice', food: 'pizza' })).toBe('Alice likes pizza');
  });

  it('should handle consecutive escaped brackets', () => {
    expect(interpolate('[[[[', {})).toBe('[[');
  });

  it('should handle mixed escaped and regular brackets', () => {
    expect(interpolate('[[a]] [b] [[c]]', { b: 'B' })).toBe('[a] B [c]');
  });

  it('should handle unmatched opening bracket', () => {
    expect(interpolate('Hello [name', { name: 'Jim' })).toBe('Hello [name');
  });

  it('should handle empty token', () => {
    expect(interpolate('Hello []', { '': 'Jim' })).toBe('Hello Jim');
  });

  it('should handle special characters in values', () => {
    expect(interpolate('Message: [msg]', { msg: 'Hello [world]!' })).toBe('Message: Hello [world]!');
  });
});
