import { describe, it, expect, vi } from 'vitest';
import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import EquipmentFilter from '../../components/EquipmentFilter.jsx';

describe('EquipmentFilter Component', () => {
    const defaultProps = {
        filterCategory: 'All',
        setFilterCategory: vi.fn(),
        filterCondition: 'All',
        setFilterCondition: vi.fn(),
        filterAvailability: 'All',
        setFilterAvailability: vi.fn(),
    };

    it('should render all filter dropdowns', () => {
        render(<EquipmentFilter {...defaultProps} />);

        expect(screen.getByText(/all categories/i)).toBeInTheDocument();
        expect(screen.getByText(/all conditions/i)).toBeInTheDocument();
        expect(screen.getByText(/all/i)).toBeInTheDocument();
    });

    it('should call setFilterCategory when category changes', async () => {
        const user = userEvent.setup();
        const setFilterCategory = vi.fn();
        
        render(
            <EquipmentFilter
                {...defaultProps}
                setFilterCategory={setFilterCategory}
            />
        );

        const categorySelect = screen.getByText(/all categories/i).closest('select');
        await user.selectOptions(categorySelect, 'Sports');

        expect(setFilterCategory).toHaveBeenCalledWith('Sports');
    });

    it('should call setFilterCondition when condition changes', async () => {
        const user = userEvent.setup();
        const setFilterCondition = vi.fn();
        
        render(
            <EquipmentFilter
                {...defaultProps}
                setFilterCondition={setFilterCondition}
            />
        );

        const conditionSelect = screen.getByText(/all conditions/i).closest('select');
        await user.selectOptions(conditionSelect, 'Good');

        expect(setFilterCondition).toHaveBeenCalledWith('Good');
    });

    it('should call setFilterAvailability when availability changes', async () => {
        const user = userEvent.setup();
        const setFilterAvailability = vi.fn();
        
        render(
            <EquipmentFilter
                {...defaultProps}
                setFilterAvailability={setFilterAvailability}
            />
        );

        const availabilitySelect = screen.getByText(/all/i).closest('select');
        await user.selectOptions(availabilitySelect, 'Available');

        expect(setFilterAvailability).toHaveBeenCalledWith('Available');
    });
});

