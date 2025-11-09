import { describe, it, expect, vi } from 'vitest';
import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import EquipmentSearch from '../../components/EquipmentSearch.jsx';

describe('EquipmentSearch Component', () => {
    it('should render search input', () => {
        const setSearchQuery = vi.fn();
        render(<EquipmentSearch searchQuery="" setSearchQuery={setSearchQuery} />);

        const input = screen.getByPlaceholderText(/search equipment/i);
        expect(input).toBeInTheDocument();
    });

    it('should call setSearchQuery when input changes', async () => {
        const user = userEvent.setup();
        const setSearchQuery = vi.fn();
        
        render(<EquipmentSearch searchQuery="" setSearchQuery={setSearchQuery} />);

        const input = screen.getByPlaceholderText(/search equipment/i);
        await user.type(input, 'camera');

        expect(setSearchQuery).toHaveBeenCalled();
    });

    it('should display current search query value', () => {
        const setSearchQuery = vi.fn();
        render(<EquipmentSearch searchQuery="camera" setSearchQuery={setSearchQuery} />);

        const input = screen.getByPlaceholderText(/search equipment/i);
        expect(input).toHaveValue('camera');
    });
});

