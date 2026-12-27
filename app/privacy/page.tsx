import Link from "next/link";

export default function PrivacyPage() {
  return (
    <article className="view legal-page">
      <p className="eyebrow">BVAULT / LEGAL</p>
      <h1 className="section-title">Privacy</h1>
      <p className="section-sub">How this workspace handles information.</p>
      <section className="panel legal-copy">
        <h2>Workspace data</h2>
        <p>BVAULT stores saved assets, collections and preferences in your browser so the workspace can work locally.</p>
        <h2>Optional cloud sync</h2>
        <p>If cloud sync is configured and you sign in, workspace data may be synchronised with the connected Supabase service for your account. Authentication emails are handled by that service.</p>
        <h2>Sample content</h2>
        <p>The included assets, creators and projects are illustrative examples. They are not user uploads or verified third-party resources.</p>
        <h2>Your controls</h2>
        <p>You can export your workspace from Settings. Resetting the local workspace replaces the data stored in this browser. Cloud data may require separate account-level deletion.</p>
        <h2>Changes and contact</h2>
        <p>This notice describes the current prototype behavior and may change as the product evolves. No public support contact is currently provided.</p>
      </section>
      <Link className="button button-ghost" href="/settings">Back to settings</Link>
    </article>
  );
}
