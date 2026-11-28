// test for Study page component

import { describe, expect, it, vi } from 'vitest';
import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';

import Study from './Study';

const mockNavigate = vi.fn();

// mock for react-router-dom to test navigation behavior and location state
vi.mock('react-router-dom', async () => {
  const actual = await vi.importActual<typeof import('react-router-dom')>('react-router-dom');

  return {
    ...actual,
    useNavigate: () => mockNavigate,
    useLocation: () => ({
      state: {
        category: 'array',
        cardCount: 3,
      },
    }),
  };
});

// mock for shuffle function to return the array as is, without shuffling
vi.mock('../utils/shuffle', () => ({
  shuffle: <T,>(array: T[]) => array,
}));

describe('Study', () => {
  it('affiche la première flashcard au chargement', () => {
    render(<Study />);

    expect(
      screen.getByText(
        "Une méthode qui ajoute un ou plusieurs éléments à la fin d'un tableau et retourne sa nouvelle longueur.",
      ),
    ).toBeInTheDocument();
  });
  it("n'affiche pas le bouton précédent sur la première carte", () => {
    render(<Study />);

    expect(
      screen.queryByRole('button', {
        name: 'Carte précédente',
      }),
    ).not.toBeInTheDocument();
  });
  it("affiche la carte suivante lorsque l'utilisateur clique sur Carte suivante", async () => {
    const user = userEvent.setup();

    render(<Study />);

    const nextButton = screen.getByRole('button', {
      name: 'Carte suivante',
    });

    await user.click(nextButton);

    expect(
      screen.getByText(
        "Une méthode qui supprime le dernier élément d'un tableau et retourne cet élément.",
      ),
    ).toBeInTheDocument();
  });
  it('navigue vers Completion après avoir parcouru toutes les cartes', async () => {
    const user = userEvent.setup();

    render(<Study />);

    const nextButton = screen.getByRole('button', {
      name: 'Carte suivante',
    });

    // Carte 1 → Carte 2
    await user.click(nextButton);

    // Carte 2 → Carte 3
    await user.click(nextButton);

    // Carte 3 → Completion
    await user.click(nextButton);

    expect(mockNavigate).toHaveBeenCalledWith('/completion', {
      state: {
        cardCount: 3,
      },
    });
  });
});
