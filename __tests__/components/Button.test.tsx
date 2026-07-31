import React from 'react';
import { render, fireEvent } from '@testing-library/react-native';
import { Button } from '../../src/components/Button';

describe('Button Component', () => {
  it('renders title correctly', () => {
    const { getByText } = render(<Button title="Submit Data" />);
    expect(getByText('Submit Data')).toBeTruthy();
  });

  it('triggers onPress when clicked', () => {
    const onPressMock = jest.fn();
    const { getByText } = render(<Button title="Click Me" onPress={onPressMock} />);
    fireEvent.press(getByText('Click Me'));
    expect(onPressMock).toHaveBeenCalledTimes(1);
  });

  it('disables button when isLoading is true', () => {
    const onPressMock = jest.fn();
    const { getByText } = render(<Button title="Loading Button" isLoading onPress={onPressMock} />);
    fireEvent.press(getByText('Loading Button'));
    expect(onPressMock).not.toHaveBeenCalled();
  });
});
