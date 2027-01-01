"use client";
import Link from "next/link";
import { AppShell } from "@/components/app-shell";

export default function ErrorPage({ reset }: { error: Error & { digest?: string }; reset: () => void }) {
  return (
    <AppShell>
      <main id="main-content" className="container narrow section">
        <h1>TrailDesk could not open this view.</h1>
        <p className="lede">Retry the view, or return to your workspace. This recovery screen does not clear locally saved records.</p>
        <button className="button button-primary" onClick={reset}>Try again</button>
        <p><Link href="/trips">Saved trips</Link> · <Link href="/data">Workspace backup</Link> · <Link href="/">Home</Link></p>
      </main>
    </AppShell>
  );
}
