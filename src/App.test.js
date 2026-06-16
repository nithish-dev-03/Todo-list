import React from 'react';
import ReactDOMServer from 'react-dom/server';
import { ThemeProvider } from '@mui/material/styles';
import theme from './theme';
import App from './App';

test('renders todo list heading', () => {
  const toggleTheme = () => {};
  const html = ReactDOMServer.renderToString(
    <ThemeProvider theme={theme}>
      <App toggleTheme={toggleTheme} currentMode="light" />
    </ThemeProvider>
  );
  expect(html).toMatch(/Todo List/i);
});
