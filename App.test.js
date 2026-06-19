import { render, screen } from '@testing-library/react';
import App from './App.jsx';

test('renders banking home page', () => {
  render(<App />);
  expect(screen.getByText(/transfer money securely/i)).toBeInTheDocument();
});
