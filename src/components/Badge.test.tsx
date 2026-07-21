import React from 'react';
import { render, screen } from '@testing-library/react-native';
import { RoleBadge } from './Badge';
import { initialsOf } from '@/utils/initials';

describe('RoleBadge', () => {
  it('renders the role label', () => {
    render(<RoleBadge role="admin" />);
    expect(screen.getByText('admin')).toBeTruthy();
  });
});

describe('initialsOf', () => {
  it('derives initials from a full name', () => {
    expect(initialsOf('Jane Cooper')).toBe('JC');
    expect(initialsOf('Alice')).toBe('AL');
    expect(initialsOf('  ')).toBe('?');
  });
});
