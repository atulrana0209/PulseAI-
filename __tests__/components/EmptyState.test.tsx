import React from 'react';
import { render } from '@testing-library/react-native';
import { EmptyState } from '../../src/components/EmptyState';

describe('EmptyState Component', () => {
  it('renders title, description, and icon correctly', () => {
    const { getByText } = render(
      <EmptyState
        icon="🔍"
        title="No Telemetry Found"
        description="Try adjusting your active filter or search query."
      />
    );

    expect(getByText('No Telemetry Found')).toBeTruthy();
    expect(getByText('Try adjusting your active filter or search query.')).toBeTruthy();
    expect(getByText('🔍')).toBeTruthy();
  });
});
