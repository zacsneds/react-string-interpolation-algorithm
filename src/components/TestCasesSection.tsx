import React from 'react';
import { interpolate } from '../utils/interpolate';
import { TEST_CASES, TestCase } from '../utils/testCases';

interface TestCasesSectionProps {
  onLoadExample: (testCase: TestCase) => void;
}

export const TestCasesSection = ({ onLoadExample }: TestCasesSectionProps) => {
  return (
    <section className="app__section test-cases">
      <h2 className="app__section-title">Try These Examples</h2>
      <div className="test-cases__list">
        {TEST_CASES.map((testCase, index) => {
          const actual = interpolate(testCase.template, testCase.values);
          const passed = actual === testCase.expected;

          return (
            <div
              key={index}
              className={`test-cases__case ${passed ? 'test-cases__case--passed' : 'test-cases__case--failed'}`}
            >
              <div className="test-cases__header">
                <span className={`test-cases__status ${passed ? 'test-cases__status--pass' : 'test-cases__status--fail'}`}>
                  {passed ? '✓' : '✗'}
                </span>
                <span className="test-cases__name">{testCase.name}</span>
                <button
                  onClick={() => onLoadExample(testCase)}
                  className="test-cases__button test-cases__button--run"
                >
                  Load Example
                </button>
              </div>
              <div className="test-cases__details">
                <div className="test-cases__row">
                  <strong>Message:</strong>
                  <code>{testCase.template}</code>
                </div>
                <div className="test-cases__row">
                  <strong>Values:</strong>
                  <code>{JSON.stringify(testCase.values)}</code>
                </div>
                <div className="test-cases__row">
                  <strong>Result:</strong>
                  <code className="test-cases__result-code">{actual}</code>
                </div>
              </div>
            </div>
          );
        })}
      </div>
      <div className="test-cases__summary">
        <strong>
          {TEST_CASES.filter((t) => interpolate(t.template, t.values) === t.expected).length} / {TEST_CASES.length} examples working ✓
        </strong>
      </div>
    </section>
  );
};
