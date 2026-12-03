import { Component } from 'react';
import type { ReactNode } from 'react';

interface RoomBoundaryProps {
  onError: () => void;
  children: ReactNode;
}

export class RoomBoundary extends Component<RoomBoundaryProps, { failed: boolean }> {
  state = { failed: false };

  static getDerivedStateFromError() {
    return { failed: true };
  }

  componentDidCatch() {
    this.props.onError();
  }

  render() {
    return this.state.failed ? null : this.props.children;
  }
}
