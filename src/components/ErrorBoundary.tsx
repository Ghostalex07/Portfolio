import { Component } from "react";
import type { ErrorInfo, ReactNode } from "react";
import { useLanguage } from "../i18n/useLanguage";

interface Props {
  children: ReactNode;
}

interface State {
  error: Error | null;
}

function ErrorFallback() {
  const { t } = useLanguage();

  return (
    <div className="mx-auto flex min-h-[100dvh] w-full max-w-[80rem] flex-col justify-center gap-4 px-6 sm:px-8 lg:px-12">
      <h1 className="text-h2 font-bold tracking-tight text-text-primary">{t.error.title}</h1>
      <p className="max-w-[58ch] text-base leading-relaxed text-text-secondary">{t.error.body}</p>
      <div className="mt-2 flex flex-wrap items-center gap-4">
        <button
          type="button"
          onClick={() => window.location.reload()}
          className="btn btn-primary"
        >
          {t.error.reload}
        </button>
        <a
          href={`mailto:${t.contact.email}?subject=Portfolio%20error`}
          className="btn btn-secondary"
        >
          {t.error.report}
        </a>
      </div>
    </div>
  );
}

// Red de seguridad: sin esto, cualquier error de render deja la pagina en blanco
// sin mensaje ni forma de recuperacion.
export class ErrorBoundary extends Component<Props, State> {
  state: State = { error: null };

  static getDerivedStateFromError(error: Error): State {
    return { error };
  }

  componentDidCatch(error: Error, info: ErrorInfo) {
    console.error("Unhandled error in render tree", error, info.componentStack);
  }

  render() {
    if (this.state.error) {
      return <ErrorFallback />;
    }

    return this.props.children;
  }
}
