import React, { useState } from 'react';
import { interpolate } from './utils/interpolate';
import { TestCase } from './utils/testCases';
import { InteractiveSection } from './components/InteractiveSection';
import { TestCasesSection } from './components/TestCasesSection';
import { DocumentationSection } from './components/DocumentationSection';
import './App.scss';

function App() {
  const [message, setMessage] = useState('');
  const [replacements, setReplacements] = useState<{ placeholder: string; value: string }[]>([
    { placeholder: '', value: '' },
  ]);
  const [output, setOutput] = useState('');

  // Build dictionary from entries
  const dictionary = replacements.reduce(
    (acc, entry) => {
      if (entry.placeholder.trim()) {
        acc[entry.placeholder.trim()] = entry.value;
      }
      return acc;
    },
    {} as Record<string, string>
  );

  // Update output in real-time
  React.useEffect(() => {
    if (message) {
      setOutput(interpolate(message, dictionary));
    } else {
      setOutput('');
    }
  }, [message, dictionary]);

  const runTest = (testCase: TestCase) => {
    setMessage(testCase.template);
    setReplacements(
      Object.entries(testCase.values).map(([key, value]) => ({
        placeholder: key,
        value,
      }))
    );
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <div className="app">
      <header className="app__header">
        <h1 className="app__title">Message Interpolation</h1>
        <p className="app__subtitle">Substitute values into message templates with ease</p>
      </header>

      <main className="app__main">
        <div className="app__container">
          <InteractiveSection
            message={message}
            setMessage={setMessage}
            replacements={replacements}
            setReplacements={setReplacements}
            output={output}
          />

          <TestCasesSection onLoadExample={runTest} />

          <DocumentationSection />
        </div>
      </main>
    </div>
  );
}

export default App;
