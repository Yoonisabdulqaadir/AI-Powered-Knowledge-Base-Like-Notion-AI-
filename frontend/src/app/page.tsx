import { ThemeToggle } from "@/components/theme/theme-toggle";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { ModalDemo } from "@/components/demo/modal-demo";
import { BackendHealth } from "@/components/demo/backend-health";
import { Skeleton } from "@/components/ui/skeleton";

export default function Page() {
  return (
    <div className="min-h-dvh bg-bg-primary">
      <header className="sticky top-0 z-10 border-b border-border bg-bg-primary/80 backdrop-blur">
        <div className="mx-auto flex max-w-6xl items-center gap-3 px-4 py-3">
          <div className="flex items-center gap-2">
            <div className="grid h-9 w-9 place-items-center rounded-xl bg-accent text-white shadow-sm">
              <span className="text-sm font-semibold">AI</span>
            </div>
            <div className="leading-tight">
              <div className="text-sm font-semibold">AI Knowledge Hub</div>
              <div className="text-xs text-text-secondary">Design system preview</div>
            </div>
          </div>

          <div className="ml-auto hidden w-[420px] max-w-[44vw] md:block">
            <Input placeholder="Search… (AI-powered)" />
          </div>

          <div className="ml-auto flex items-center gap-2 md:ml-0">
            <Button variant="secondary" className="hidden sm:inline-flex">
              Upgrade
            </Button>
            <ThemeToggle />
          </div>
        </div>
      </header>

      <main className="mx-auto grid max-w-6xl gap-6 px-4 py-8">
        <section className="grid gap-3">
          <h1 className="text-3xl font-semibold tracking-tight">
            Foundation: Tokens + UI Components
          </h1>
          <p className="max-w-2xl text-text-secondary">
            Light/dark tokens via CSS variables, Tailwind wired to those tokens, and
            a small set of reusable UI primitives.
          </p>
        </section>

        <section className="grid gap-4 md:grid-cols-2">
          <Card>
            <div className="grid gap-4">
              <div className="grid gap-1">
                <div className="text-sm font-semibold">Buttons</div>
                <div className="text-xs text-text-secondary">
                  Primary / Secondary / Ghost / Icon
                </div>
              </div>
              <div className="flex flex-wrap items-center gap-2">
                <Button>Get Started Free</Button>
                <Button variant="secondary">Watch Demo</Button>
                <Button variant="ghost">Learn More</Button>
                <Button variant="icon" aria-label="Notifications">
                  <svg
                    width="18"
                    height="18"
                    viewBox="0 0 24 24"
                    fill="none"
                    xmlns="http://www.w3.org/2000/svg"
                    aria-hidden="true"
                  >
                    <path
                      d="M15 17H9"
                      stroke="currentColor"
                      strokeWidth="2"
                      strokeLinecap="round"
                    />
                    <path
                      d="M18 17V11a6 6 0 0 0-12 0v6l-2 2h16l-2-2Z"
                      stroke="currentColor"
                      strokeWidth="2"
                      strokeLinejoin="round"
                    />
                  </svg>
                </Button>
              </div>
            </div>
          </Card>

          <Card>
            <div className="grid gap-4">
              <div className="grid gap-1">
                <div className="text-sm font-semibold">Inputs</div>
                <div className="text-xs text-text-secondary">
                  Focus ring uses `ring-accent/20`
                </div>
              </div>
              <div className="grid gap-3">
                <Input placeholder="Document title…" />
                <Input placeholder="Type '/' for commands…" />
              </div>
            </div>
          </Card>
        </section>

        <section className="grid gap-4 md:grid-cols-3">
          <Card className="md:col-span-2">
            <div className="grid gap-4">
              <div className="flex items-center justify-between gap-3">
                <div className="grid gap-1">
                  <div className="text-sm font-semibold">Modal</div>
                  <div className="text-xs text-text-secondary">
                    Backdrop blur, centered, max width ~600px
                  </div>
                </div>
                <ModalDemo />
              </div>
              <div className="rounded-xl border border-border bg-bg-tertiary p-4">
                <div className="text-xs font-semibold text-text-secondary">Example</div>
                <div className="mt-2 font-mono text-xs text-text-primary/90">
                  {":root { --accent: 108 92 231; }"}
                </div>
              </div>
            </div>
          </Card>

          <Card>
            <div className="grid gap-4">
              <div className="grid gap-1">
                <div className="text-sm font-semibold">Loading</div>
                <div className="text-xs text-text-secondary">Skeleton + pulse</div>
              </div>
              <div className="grid gap-3">
                <Skeleton className="h-5 w-2/3" />
                <Skeleton className="h-10 w-full" />
                <Skeleton className="h-10 w-full" />
              </div>
            </div>
          </Card>
        </section>

        <section className="grid gap-4 md:grid-cols-2">
          <BackendHealth />
          <Card>
            <div className="grid gap-2">
              <div className="text-sm font-semibold">Ports To Visit</div>
              <div className="text-xs text-text-secondary">
                Frontend:{" "}
                <a
                  className="font-mono underline decoration-border underline-offset-4 hover:text-text-primary"
                  href="http://localhost:3000"
                  target="_blank"
                  rel="noreferrer"
                >
                  http://localhost:3000
                </a>
              </div>
              <div className="text-xs text-text-secondary">
                Backend:{" "}
                <a
                  className="font-mono underline decoration-border underline-offset-4 hover:text-text-primary"
                  href="http://localhost:4000/health"
                  target="_blank"
                  rel="noreferrer"
                >
                  http://localhost:4000/health
                </a>
              </div>
              <div className="mt-2 text-xs text-text-secondary">
                Run both from repo root with <span className="font-mono">npm run dev</span>.
              </div>
            </div>
          </Card>
        </section>

        <footer className="pb-10 text-xs text-text-secondary">
          Next: Landing page, dashboard, editor shell, command palette, AI panel.
        </footer>
      </main>
    </div>
  );
}
