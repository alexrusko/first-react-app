import React from 'react';
import ReactDOM from 'react-dom';
import TestUtils from 'react-dom/test-utils';
import App from './index';

it('renders without crashing', () => {
  const div = document.createElement('div');
  ReactDOM.render(<App />, div);
  ReactDOM.unmountComponentAtNode(div);
});

it('adds a todo from the form', () => {
  const div = document.createElement('div');
  ReactDOM.render(<App />, div);

  const input = div.querySelector('input[aria-label="New todo"]');
  const form = div.querySelector('form');

  input.value = 'Write a test';
  TestUtils.Simulate.change(input);
  TestUtils.Simulate.submit(form);

  expect(div.textContent).toContain('Write a test');

  ReactDOM.unmountComponentAtNode(div);
});
