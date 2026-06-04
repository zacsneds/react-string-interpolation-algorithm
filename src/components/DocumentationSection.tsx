import React from 'react';

export const DocumentationSection = () => {
  return (
    <section className="app__section documentation">
      <h2 className="app__section-title">How to Use</h2>
      <div className="documentation__content">
        <h3 className="documentation__subheading">The Basics:</h3>
        <ul>
          <li>
            <strong>Placeholders:</strong> Wrap any word in square brackets <code>[like this]</code> to mark it for replacement
          </li>
          <li>
            <strong>Escape brackets:</strong> Use <code>[[</code> or <code>]]</code> if you actually want brackets in your message
          </li>
          <li>
            <strong>Missing values:</strong> If you don't provide a value, the placeholder stays as-is
          </li>
        </ul>

        <h3 className="documentation__subheading">Real-World Example:</h3>
        <div className="documentation__example">
          <p><strong>Your message:</strong></p>
          <code>"Hi [name], thanks for the shot at [company]!"</code>
          <p><strong>Your values:</strong></p>
          <code>name = "Scott" <br/> company = "Auror"</code>
          <p><strong>Result:</strong></p>
          <code className="documentation__result-code">"Hi Scott, thanks for the shot at Auror!"</code>
        </div>
      </div>
    </section>
  );
};
