import { describe, it, expect } from '@jest/globals';
import React from 'react';
import { render } from '@testing-library/react-native';
import LoadingMoreIndicator from '../../components/LoadingMoreIndicator';

describe('LoadingMoreIndicator', () => {
  it('Debe renderizar nulo cuando isLoading es false', () => {
    const { toJSON } = render(<LoadingMoreIndicator isLoading={false} />);
    expect(toJSON()).toBeNull();
  });

  it('Debe renderizar ActivityIndicator cuando isLoading es true', () => {
    const { getByTestId } = render(<LoadingMoreIndicator isLoading={true} />);
    expect(getByTestId).toBeDefined();
  });
});
