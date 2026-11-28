import { render, screen } from '@testing-library/react';
import App from './App';

test('renders DogCanine Sanctuary app', () => {
  render(<App />);
  const brandElement = screen.getByText(/dogcanine/i);
  expect(brandElement).toBeInTheDocument();
});