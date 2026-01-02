/**
 * Frontend Component Tests
 */

import { describe, it, expect } from 'vitest';
import { render, screen } from '@testing-library/react';
import { BrowserRouter } from 'react-router-dom';
import Navbar from '../src/components/Navbar';
import Loading from '../src/components/Loading';
import Error from '../src/components/Error';

// Helper to render with router
const renderWithRouter = (component) => {
  return render(<BrowserRouter>{component}</BrowserRouter>);
};

describe('Navbar Component', () => {
  it('renders navigation links', () => {
    renderWithRouter(<Navbar />);
    expect(screen.getByText('Movie Explorer')).toBeInTheDocument();
    expect(screen.getByText('Home')).toBeInTheDocument();
    expect(screen.getByText('Movies')).toBeInTheDocument();
    expect(screen.getByText('Actors')).toBeInTheDocument();
    expect(screen.getByText('Directors')).toBeInTheDocument();
  });

  it('displays logo emoji', () => {
    renderWithRouter(<Navbar />);
    expect(screen.getByText('🎬')).toBeInTheDocument();
  });
});

describe('Loading Component', () => {
  it('renders loading message', () => {
    render(<Loading />);
    expect(screen.getByText('Loading...')).toBeInTheDocument();
  });
});

describe('Error Component', () => {
  it('renders error message', () => {
    const message = 'Test error message';
    render(<Error message={message} />);
    expect(screen.getByText(message)).toBeInTheDocument();
  });

  it('renders default error message when none provided', () => {
    render(<Error />);
    expect(screen.getByText('An unexpected error occurred')).toBeInTheDocument();
  });

  it('renders retry button when onRetry provided', () => {
    const mockRetry = () => {};
    render(<Error message="Error" onRetry={mockRetry} />);
    expect(screen.getByText('Try Again')).toBeInTheDocument();
  });
});

describe('API Service', () => {
  it('exports movieAPI with required methods', async () => {
    const { movieAPI } = await import('../src/services/api');
    expect(movieAPI).toBeDefined();
    expect(typeof movieAPI.getMovies).toBe('function');
    expect(typeof movieAPI.getMovieDetail).toBe('function');
  });

  it('exports actorAPI with required methods', async () => {
    const { actorAPI } = await import('../src/services/api');
    expect(actorAPI).toBeDefined();
    expect(typeof actorAPI.getActors).toBe('function');
    expect(typeof actorAPI.getActorDetail).toBe('function');
  });

  it('exports directorAPI with required methods', async () => {
    const { directorAPI } = await import('../src/services/api');
    expect(directorAPI).toBeDefined();
    expect(typeof directorAPI.getDirectors).toBe('function');
    expect(typeof directorAPI.getDirectorDetail).toBe('function');
  });

  it('exports genreAPI with required methods', async () => {
    const { genreAPI } = await import('../src/services/api');
    expect(genreAPI).toBeDefined();
    expect(typeof genreAPI.getGenres).toBe('function');
    expect(typeof genreAPI.getGenreDetail).toBe('function');
  });
});

describe('Local Storage Utils', () => {
  it('exports all required functions', async () => {
    const storage = await import('../src/utils/localStorage');
    expect(typeof storage.getFavorites).toBe('function');
    expect(typeof storage.addToFavorites).toBe('function');
    expect(typeof storage.removeFromFavorites).toBe('function');
    expect(typeof storage.isFavorite).toBe('function');
  });
});
