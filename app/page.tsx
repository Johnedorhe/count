import Link from "next/link";
import { ArrowRight, BookOpenText, Laptop, PenLine, Trash2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";

const benefits = [
  {
    icon: PenLine,
    title: "Write without fuss",
    description: "Open a simple space to capture an idea before it slips away.",
  },
  {
    icon: Laptop,
    title: "Saved in your browser",
    description: "Your posts stay on this device, ready when you come back.",
  },
  {
    icon: Trash2,
    title: "Keep things tidy",
    description: "Remove old notes whenever you want to make room for new ones.",
  },
];

export default function Home() {
  return (
    <div className="min-h-screen bg-[#f7f7f4] text-foreground">
      <header className="mx-auto flex w-full max-w-6xl items-center justify-between px-6 py-5 sm:px-8">
        <Link href="/" className="flex items-center gap-2.5" aria-label="Fieldnotes home">
          <span className="flex size-9 items-center justify-center rounded-xl bg-primary text-primary-foreground">
            <BookOpenText className="size-5" aria-hidden="true" />
          </span>
          <span className="text-lg font-semibold tracking-tight">Fieldnotes</span>
        </Link>
        <Button render={<Link href="/input" />} variant="outline">
          Open your notes
          <ArrowRight data-icon="inline-end" />
        </Button>
      </header>

      <main className="mx-auto w-full max-w-6xl px-6 pb-16 pt-12 sm:px-8 sm:pt-20">
        <section className="grid items-center gap-12 lg:grid-cols-[1.05fr_0.95fr] lg:gap-16">
          <div className="max-w-xl">
            <div className="mb-6 inline-flex items-center gap-2 rounded-full border bg-white/70 px-3 py-1.5 text-sm text-muted-foreground shadow-sm">
              <span className="size-2 rounded-full bg-emerald-500" aria-hidden="true" />
              A little space for your thoughts
            </div>
            <h1 className="text-4xl font-semibold leading-[1.08] tracking-tight sm:text-6xl">
              Good ideas deserve
              <span className="mt-1 block text-muted-foreground">a place to land.</span>
            </h1>
            <p className="mt-6 max-w-lg text-lg leading-8 text-muted-foreground">
              Fieldnotes is a calm, simple place to write down what is on your mind
              and keep it close.
            </p>
            <div className="mt-8 flex flex-wrap items-center gap-4">
              <Button render={<Link href="/input" />} size="lg">
                Write a note
                <ArrowRight data-icon="inline-end" />
              </Button>
              <p className="text-sm text-muted-foreground">
                No setup needed. Start with a thought.
              </p>
            </div>
          </div>

          <Card className="relative mx-auto w-full max-w-md rotate-1 border-0 bg-white shadow-xl shadow-stone-900/5 ring-1 ring-stone-900/5">
            <CardHeader className="gap-4 border-b border-dashed pb-5">
              <div className="flex items-center justify-between">
                <span className="rounded-full bg-amber-50 px-3 py-1 text-xs font-medium text-amber-800">
                  A note to self
                </span>
                <span className="text-xs text-muted-foreground">JUST NOW</span>
              </div>
              <div>
                <CardTitle className="text-xl font-semibold">Start where you are</CardTitle>
                <CardDescription className="mt-1">A small reminder for today</CardDescription>
              </div>
            </CardHeader>
            <CardContent className="gap-5 pt-1">
              <p className="text-base leading-7 text-muted-foreground">
                You don&apos;t need the perfect words. Begin with one sentence,
                follow the thought, and see where it takes you.
              </p>
              <div className="flex items-center justify-between border-t pt-4 text-xs text-muted-foreground">
                <span>Kept close, right here</span>
                <BookOpenText className="size-4" aria-hidden="true" />
              </div>
            </CardContent>
          </Card>
        </section>

        <section className="mt-24 border-t pt-10 sm:mt-28">
          <div className="mb-7 max-w-lg">
            <p className="text-sm font-medium text-muted-foreground">A SIMPLE WAY TO BEGIN</p>
            <h2 className="mt-2 text-2xl font-semibold tracking-tight">
              Make room for the things worth remembering.
            </h2>
          </div>
          <div className="grid gap-4 md:grid-cols-3">
            {benefits.map(({ icon: Icon, title, description }) => (
              <Card key={title} className="border-stone-200/80 bg-white/70 shadow-none">
                <CardHeader className="gap-3">
                  <span className="flex size-10 items-center justify-center rounded-xl bg-stone-100">
                    <Icon className="size-5 text-stone-700" aria-hidden="true" />
                  </span>
                  <CardTitle>{title}</CardTitle>
                </CardHeader>
                <CardContent>
                  <CardDescription className="leading-6">{description}</CardDescription>
                </CardContent>
              </Card>
            ))}
          </div>
        </section>
      </main>

      <footer className="border-t border-stone-200/80">
        <div className="mx-auto flex max-w-6xl flex-col gap-3 px-6 py-6 text-sm text-muted-foreground sm:flex-row sm:items-center sm:justify-between sm:px-8">
          <p>Fieldnotes — a small place to put your thoughts.</p>
          <Link href="/input" className="font-medium text-foreground hover:underline">
            Go to your notes
          </Link>
        </div>
      </footer>
    </div>
  );
}
