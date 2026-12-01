"use client";

import { useState, useSyncExternalStore, type FormEvent } from "react";
import Link from "next/link";
import { ArrowLeft, BookOpenText, PenLine, Trash2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import {
  createPost,
  deletePost,
  getPosts,
  getServerPosts,
  subscribeToPosts,
} from "../lib/store-posts";

type Post = {
  id: string;
  content: string;
};

export default function InputPage() {
  const [input, setInput] = useState("");
  const posts = useSyncExternalStore<Post[]>(
    subscribeToPosts,
    getPosts,
    getServerPosts,
  );

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (!input.trim()) return;

    createPost(input);
    setInput("");
  };

  const handleDelete = (id: string) => {
    deletePost(id);
  };

  return (
    <div className="min-h-screen bg-[#f7f7f4] text-foreground">
      <header className="mx-auto flex w-full max-w-6xl items-center justify-between px-6 py-5 sm:px-8">
        <Link href="/" className="flex items-center gap-2.5" aria-label="Fieldnotes home">
          <span className="flex size-9 items-center justify-center rounded-xl bg-primary text-primary-foreground">
            <BookOpenText className="size-5" aria-hidden="true" />
          </span>
          <span className="text-lg font-semibold tracking-tight">Fieldnotes</span>
        </Link>
        <Button render={<Link href="/" />} variant="ghost">
          <ArrowLeft data-icon="inline-start" />
          Back home
        </Button>
      </header>

      <main className="mx-auto w-full max-w-3xl px-6 pb-16 pt-10 sm:px-8 sm:pt-16">
        <div className="mb-8">
          <p className="text-sm font-medium text-muted-foreground">YOUR PERSONAL SPACE</p>
          <h1 className="mt-2 text-4xl font-semibold tracking-tight sm:text-5xl">
            Your notes
          </h1>
          <p className="mt-3 max-w-xl leading-7 text-muted-foreground">
            Catch a thought, save it here, and come back whenever you need it.
          </p>
        </div>

        <Card className="border-stone-200/80 bg-white shadow-sm shadow-stone-900/5">
          <CardHeader>
            <div className="flex items-center gap-3">
              <span className="flex size-10 items-center justify-center rounded-xl bg-stone-100">
                <PenLine className="size-5 text-stone-700" aria-hidden="true" />
              </span>
              <div>
                <CardTitle>Write something down</CardTitle>
                <CardDescription className="mt-1">
                  Your post is saved in this browser.
                </CardDescription>
              </div>
            </div>
          </CardHeader>
          <CardContent>
            <form onSubmit={handleSubmit} className="flex flex-col gap-3 sm:flex-row">
              <Input
                aria-label="New post"
                placeholder="What is on your mind?"
                value={input}
                onChange={(event) => setInput(event.target.value)}
                className="h-11 bg-white sm:flex-1"
              />
              <Button type="submit" size="lg" disabled={!input.trim()}>
                Save note
              </Button>
            </form>
          </CardContent>
        </Card>

        <section className="mt-10" aria-labelledby="saved-notes-heading">
          <div className="mb-4 flex items-end justify-between gap-4">
            <div>
              <h2 id="saved-notes-heading" className="text-xl font-semibold tracking-tight">
                Saved notes
              </h2>
              <p className="mt-1 text-sm text-muted-foreground">
                {posts.length} {posts.length === 1 ? "note" : "notes"} in your space
              </p>
            </div>
          </div>

          {posts.length === 0 ? (
            <Card className="border-dashed border-stone-300 bg-white/50 shadow-none">
              <CardContent className="items-center py-10 text-center">
                <span className="mb-3 flex size-11 items-center justify-center rounded-full bg-stone-100">
                  <BookOpenText className="size-5 text-stone-500" aria-hidden="true" />
                </span>
                <p className="font-medium">Your page is ready for its first note.</p>
                <p className="mt-1 text-sm text-muted-foreground">
                  Add a thought above and it will show up here.
                </p>
              </CardContent>
            </Card>
          ) : (
            <ul className="grid gap-3">
              {posts.map((post, index) => (
                <li key={post.id}>
                  <Card className="border-stone-200/80 bg-white shadow-none">
                    <CardContent className="flex flex-row items-start justify-between gap-4">
                      <div className="min-w-0">
                        <p className="mb-2 text-xs font-medium uppercase tracking-wide text-muted-foreground">
                          Note {String(posts.length - index).padStart(2, "0")}
                        </p>
                        <p className="whitespace-pre-wrap break-words leading-7">
                          {post.content}
                        </p>
                      </div>
                      <Button
                        type="button"
                        variant="ghost"
                        size="icon"
                        aria-label={`Delete note ${String(posts.length - index).padStart(2, "0")}`}
                        onClick={() => handleDelete(post.id)}
                        className="shrink-0 text-muted-foreground hover:text-destructive"
                      >
                        <Trash2 aria-hidden="true" />
                      </Button>
                    </CardContent>
                  </Card>
                </li>
              ))}
            </ul>
          )}
        </section>
      </main>
    </div>
  );
}
