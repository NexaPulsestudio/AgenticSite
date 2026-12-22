import { buildPathHref } from '../utils/router';

const ERROR_CONTENT: Record<number, { title: string; description: string; detail: string }> = {
  400: { title: 'Bad Request', description: 'The request could not be understood.', detail: 'Check the address or request and try again.' },
  401: { title: 'Authentication Required', description: 'Authentication is required to access this resource.', detail: 'Sign in with an account that has permission to continue.' },
  403: { title: 'Access Denied', description: 'Access to this resource is not permitted.', detail: 'The requested page may be restricted or unavailable to your account.' },
  404: { title: 'Page Not Found', description: 'The page you are looking for does not exist or may have moved.', detail: 'Check the URL, or return to the Agentic Systems homepage.' },
  408: { title: 'Request Timeout', description: 'The request took too long to complete.', detail: 'Check your connection and try the request again.' },
  409: { title: 'Request Conflict', description: 'The request conflicts with the current state of the resource.', detail: 'Refresh the page and retry if the resource is still available.' },
  410: { title: 'Page Gone', description: 'This resource is no longer available at this address.', detail: 'The content may have been permanently removed.' },
  413: { title: 'Request Too Large', description: 'The submitted request exceeds the permitted size.', detail: 'Reduce the size of the submitted content and try again.' },
  414: { title: 'Address Too Long', description: 'The requested URL is longer than the service can process.', detail: 'Shorten the address and try again.' },
  415: { title: 'Unsupported Media Type', description: 'The submitted content format is not supported.', detail: 'Use a supported content type and retry.' },
  422: { title: 'Unable to Process Request', description: 'The request was understood but could not be processed.', detail: 'Review the submitted information and try again.' },
  429: { title: 'Too Many Requests', description: 'Too many requests were made in a short period.', detail: 'Wait briefly before trying again.' },
  500: { title: 'Internal Server Error', description: 'An unexpected error prevented the request from completing.', detail: 'Try again later. If the problem continues, return to the homepage.' },
  501: { title: 'Not Implemented', description: 'The requested operation is not supported.', detail: 'This operation is not available at this time.' },
  502: { title: 'Bad Gateway', description: 'An upstream service returned an invalid response.', detail: 'Try again shortly.' },
  503: { title: 'Service Unavailable', description: 'The service is temporarily unavailable.', detail: 'Wait a moment and try again.' },
  504: { title: 'Gateway Timeout', description: 'An upstream service did not respond in time.', detail: 'Try again shortly.' },
};

interface ErrorPageProps {
  code?: number;
}

export function ErrorPage({ code = 404 }: ErrorPageProps) {
  const content = ERROR_CONTENT[code] ?? {
    title: code >= 500 ? 'Server Error' : 'Request Error',
    description: code >= 500
      ? 'The server could not complete the requested operation.'
      : 'The request could not be completed as submitted.',
    detail: 'Review the request or try again later.',
  };

  return (
    <main className="relative flex min-h-screen items-center justify-center overflow-hidden bg-[#0d0d0e] px-5 py-16 text-[#f4f4f5]">
      <div aria-hidden="true" className="pointer-events-none absolute inset-0">
        <div className="absolute left-1/2 top-1/2 h-[34rem] w-[34rem] -translate-x-1/2 -translate-y-1/2 rounded-full border border-white/[0.035]" />
        <div className="absolute left-1/2 top-1/2 h-[25rem] w-[25rem] -translate-x-1/2 -translate-y-1/2 rounded-full border border-white/[0.035]" />
        <div className="absolute inset-x-0 top-1/2 h-px bg-white/[0.035]" />
      </div>

      <section className="relative z-10 w-full max-w-2xl text-center">
        <p className="text-xs font-semibold uppercase tracking-[0.32em] text-[#777780]">
          Agentic Systems / System Response
        </p>

        <div
          className="error-code-display mt-8 text-[clamp(5.5rem,22vw,12rem)] leading-none tracking-[0.08em] text-[#f4f4f5]"
          aria-label={`Error ${code}`}
        >
          {code}
        </div>

        <div className="mx-auto mt-7 h-px w-20 bg-[#52525b]" />

        <h1 className="mt-7 text-2xl font-semibold tracking-tight sm:text-3xl">
          {content.title}
        </h1>
        <p className="mx-auto mt-4 max-w-lg text-base leading-relaxed text-[#b4b4bc]">
          {content.description}
        </p>
        <p className="mx-auto mt-2 max-w-lg text-sm leading-relaxed text-[#777780]">
          {content.detail}
        </p>

        <div className="mt-9 flex flex-col items-center justify-center gap-3 sm:flex-row">
          <a
            href={buildPathHref('home')}
            className="inline-flex min-h-11 items-center justify-center rounded-md bg-[#f4f4f5] px-5 py-2.5 text-sm font-semibold text-[#0d0d0e] transition-colors hover:bg-white"
          >
            Return to homepage
          </a>
          <button
            type="button"
            onClick={() => window.history.back()}
            className="inline-flex min-h-11 items-center justify-center rounded-md border border-[#36363c] bg-[#141416] px-5 py-2.5 text-sm font-medium text-[#d4d4d8] transition-colors hover:bg-[#1c1c1f]"
          >
            Go back
          </button>
        </div>

        <p className="mt-14 font-mono text-[10px] uppercase tracking-[0.22em] text-[#55555d]">
          NexaPulse · Agentic Systems
        </p>
      </section>
    </main>
  );
}
