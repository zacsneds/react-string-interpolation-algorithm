import React from 'react';

interface InteractiveSectionProps {
  message: string;
  setMessage: (message: string) => void;
  replacements: { placeholder: string; value: string }[];
  setReplacements: (replacements: { placeholder: string; value: string }[]) => void;
  output: string;
}

export const InteractiveSection = ({
  message,
  setMessage,
  replacements,
  setReplacements,
  output,
}: InteractiveSectionProps) => {
  const handleReplacementChange = (index: number, field: 'placeholder' | 'value', value: string) => {
    const newEntries = [...replacements];
    newEntries[index][field] = value;
    setReplacements(newEntries);
  };

  const addReplacement = () => {
    setReplacements([...replacements, { placeholder: '', value: '' }]);
  };

  const removeReplacement = (index: number) => {
    if (replacements.length > 1) {
      setReplacements(replacements.filter((_, i) => i !== index));
    }
  };

  return (
    <section className="app__section interactive">
      <h2 className="app__section-title">Try It Out</h2>

      <div className="interactive__input-group">
        <label className="interactive__label" htmlFor="message">
          Your Message:
        </label>
        <textarea
          className="interactive__textarea"
          id="message"
          value={message}
          onChange={(e) => setMessage(e.target.value)}
          placeholder='Example: "Hello [name], welcome to [company]!"'
          rows={3}
        />
        <p className="interactive__helper-text">
          Use [bracketed words] as placeholders for values you want to swap in
        </p>
      </div>

      <div className="interactive__replacements">
        <label className="interactive__label">Values to Substitute:</label>
        <div className="interactive__list">
          {replacements.map((entry, index) => (
            <div key={index} className="interactive__entry">
              <input
                type="text"
                placeholder="Placeholder name"
                value={entry.placeholder}
                onChange={(e) => handleReplacementChange(index, 'placeholder', e.target.value)}
                className="interactive__placeholder"
              />
              <input
                type="text"
                placeholder="Value to use"
                value={entry.value}
                onChange={(e) => handleReplacementChange(index, 'value', e.target.value)}
                className="interactive__value"
              />
              {replacements.length > 1 && (
                <button
                  onClick={() => removeReplacement(index)}
                  className="interactive__button interactive__button--remove"
                  title="Remove this entry"
                >
                  ✕
                </button>
              )}
            </div>
          ))}
        </div>
        <button onClick={addReplacement} className="interactive__button interactive__button--add">
          + Add Another Value
        </button>
      </div>

      <div className="interactive__output">
        <label className="interactive__label">Your Final Message:</label>
        <div className="interactive__display">
          {output || <span className="interactive__empty">Your message will appear here...</span>}
        </div>
      </div>
    </section>
  );
};
