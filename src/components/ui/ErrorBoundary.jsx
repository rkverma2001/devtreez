import { Component } from "react";

/** Keeps one broken page from blanking the whole site; shows a way forward instead. */
export default class ErrorBoundary extends Component {
  constructor(props) {
    super(props);
    this.state = { error: null };
  }

  static getDerivedStateFromError(error) {
    return { error };
  }

  componentDidCatch(error, info) {
    console.error("Page error:", error, info?.componentStack);
  }

  componentDidUpdate(prev) {
    // Clear the error when the visitor navigates to another page.
    if (this.state.error && prev.resetKey !== this.props.resetKey) this.setState({ error: null });
  }

  render() {
    if (!this.state.error) return this.props.children;
    return (
      <section role="alert" className="max-w-2xl mx-auto px-6 pt-44 pb-28 text-center">
        <h1 className="font-display text-3xl font-bold">Something went wrong on this page.</h1>
        <p className="mt-4 text-gray-300">
          Please reload the page. If it keeps happening, email <a className="text-brand underline" href="mailto:hello@devtreez.com">hello@devtreez.com</a>.
        </p>
        <button type="button" onClick={() => window.location.reload()} className="mt-8 min-h-11 rounded-full bg-brand px-6 font-semibold text-on-brand cursor-pointer">
          Reload page
        </button>
      </section>
    );
  }
}
