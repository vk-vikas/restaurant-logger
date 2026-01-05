export default function Home() {
  return (
    <div className="flex min-h-screen flex-col items-center justify-center">
      <main className="flex flex-col items-center gap-8 px-4 py-16">
        <h1 className="text-4xl font-bold tracking-tight">
          Restaurant Logger
        </h1>
        <p className="text-lg text-muted-foreground">
          Rate, log, and review restaurants - A Letterboxd for restaurants
        </p>
        <div className="mt-8">
          <p className="text-sm text-muted-foreground">
            Phase 1 Setup Complete ✅
          </p>
        </div>
      </main>
    </div>
  );
}
