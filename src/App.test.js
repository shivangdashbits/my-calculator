import { render, screen } from '@testing-library/react';
import App from './App';

test('renders simple calculator heading', () => {
  render(<App />);
  const headingElement = screen.getByText(/simple calculator/i);
  expect(headingElement).toBeInTheDocument();
});
