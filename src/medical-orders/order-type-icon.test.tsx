import React from 'react';
import { render } from '@testing-library/react';
import OrderTypeIcon from './order-type-icon.component';

jest.mock('@openmrs/esm-framework', () => ({
  ...jest.requireActual('@openmrs/esm-framework/mock'),
  MaybeIcon: ({ icon }: { icon: string }) => <span data-testid="omrs-icon">{icon}</span>,
}));

describe('OrderTypeIcon', () => {
  it('renders a supported Carbon icon by name', () => {
    const { container, queryByTestId } = render(<OrderTypeIcon icon="Apple" size={16} />);
    expect(container.querySelector('svg')).toBeInTheDocument();
    expect(queryByTestId('omrs-icon')).not.toBeInTheDocument();
  });

  it('passes OpenMRS icon library names to MaybeIcon', () => {
    const { getByTestId } = render(<OrderTypeIcon icon="omrs-icon-inventory-management" size={16} />);
    expect(getByTestId('omrs-icon')).toHaveTextContent('omrs-icon-inventory-management');
  });

  it('falls back to the material order icon when no icon is set', () => {
    const { getByTestId } = render(<OrderTypeIcon size={16} />);
    expect(getByTestId('omrs-icon')).toHaveTextContent('omrs-icon-material-order');
  });

  it('does not treat inherited object keys as Carbon icons', () => {
    const { getByTestId } = render(<OrderTypeIcon icon="toString" size={16} />);
    expect(getByTestId('omrs-icon')).toHaveTextContent('toString');
  });
});
