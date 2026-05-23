import { describe, it, expect, vi } from 'vitest';
import { render, screen } from '@testing-library/react';
import { ParameterControls } from '../src/components/ParameterControls';
import type { ParameterDef } from '../src/types/illusion';

describe('ParameterControls', () => {
  const params: ParameterDef[] = [
    { name: 'size', label: 'Size', min: 10, max: 100, step: 5, defaultValue: 50 },
    { name: 'angle', label: 'Angle', min: 0, max: 360, step: 10, defaultValue: 90, unit: '°' },
  ];

  it('should render parameter labels', () => {
    render(
      <ParameterControls
        parameters={params}
        values={{ size: 50, angle: 90 }}
        onChange={vi.fn()}
        onReset={vi.fn()}
        isDark={true}
      />
    );
    expect(screen.getByText('Size')).toBeDefined();
    expect(screen.getByText('Angle')).toBeDefined();
  });

  it('should show current values with units', () => {
    render(
      <ParameterControls
        parameters={params}
        values={{ size: 75, angle: 180 }}
        onChange={vi.fn()}
        onReset={vi.fn()}
        isDark={false}
      />
    );
    expect(screen.getByText('75')).toBeDefined();
    expect(screen.getByText('180°')).toBeDefined();
  });

  it('should render reset button', () => {
    render(
      <ParameterControls
        parameters={params}
        values={{ size: 50, angle: 90 }}
        onChange={vi.fn()}
        onReset={vi.fn()}
        isDark={true}
      />
    );
    expect(screen.getByRole('button', { name: /reset/i })).toBeDefined();
  });

  it('should render nothing when no parameters', () => {
    const { container } = render(
      <ParameterControls
        parameters={[]}
        values={{}}
        onChange={vi.fn()}
        onReset={vi.fn()}
        isDark={true}
      />
    );
    expect(container.firstChild).toBeNull();
  });

  it('should render range inputs for each parameter', () => {
    render(
      <ParameterControls
        parameters={params}
        values={{ size: 50, angle: 90 }}
        onChange={vi.fn()}
        onReset={vi.fn()}
        isDark={true}
      />
    );
    const sliders = screen.getAllByRole('slider');
    expect(sliders).toHaveLength(2);
  });
});
