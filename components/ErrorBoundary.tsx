"use client";

import { Component, type ReactNode } from "react";

type Props = { children: ReactNode; name?: string };
type State = { error: Error | null };

export class ErrorBoundary extends Component<Props, State> {
  state: State = { error: null };

  static getDerivedStateFromError(error: Error) {
    return { error };
  }

  render() {
    if (this.state.error) {
      return (
        <div
          role="alert"
          className="mx-auto my-16 max-w-lg rounded-tb-card border border-border bg-surface p-6 text-center"
        >
          <p className="text-lg font-semibold text-primary">Something went wrong</p>
          <p className="mt-2 text-sm text-secondary">
            Please refresh the page. If it keeps happening, email info@trailblaiz.me.
          </p>
          <button
            type="button"
            className="tb-btn mt-4 rounded-tb-button border border-border-strong bg-white/10 px-4 py-2 text-sm font-semibold text-primary hover:bg-white/16"
            onClick={() => this.setState({ error: null })}
          >
            Try again
          </button>
        </div>
      );
    }
    return this.props.children;
  }
}
