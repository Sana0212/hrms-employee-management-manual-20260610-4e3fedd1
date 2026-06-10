export default function HomePage() {
  return (
    <main className="flex min-h-screen flex-col items-center justify-center gap-3 px-6 text-center">
      <p className="text-sm font-medium uppercase tracking-[0.2em] text-muted">Full app template</p>
      <h1 className="text-3xl font-semibold text-foreground md:text-4xl">App is running</h1>
      <p className="max-w-md text-sm text-muted">
        Dev server started. Auth APIs live under <code className="text-foreground">src/app/api/auth</code>. Add your
        feature APIs and pages using the <code className="text-foreground">_hints</code> guides in{' '}
        <code className="text-foreground">src/app/api</code> and <code className="text-foreground">src/app/(app)</code>.
      </p>
    </main>
  );
}
