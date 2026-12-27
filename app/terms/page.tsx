import Link from "next/link";

export default function TermsPage() {
  return (
    <article className="view legal-page">
      <p className="eyebrow">BVAULT / LEGAL</p>
      <h1 className="section-title">Terms of use</h1>
      <p className="section-sub">Basic terms for using this prototype workspace.</p>
      <section className="panel legal-copy">
        <h2>Prototype service</h2>
        <p>BVAULT is provided as a developing creator-workspace prototype. Features, availability and stored data may change while the product is under development.</p>
        <h2>Sample assets</h2>
        <p>Sample assets, names, creator credits and project details are illustrative. They are not offered as downloadable or licensed media, and no ownership or usage rights are granted by displaying them.</p>
        <h2>Your content and account</h2>
        <p>You are responsible for content and account details you choose to add. Keep access to your account secure and export important workspace data when needed.</p>
        <h2>Acceptable use</h2>
        <p>Do not misuse the service, attempt to disrupt its operation, or use it in a way that violates applicable law or the rights of others.</p>
        <h2>Availability</h2>
        <p>The prototype is provided without a guarantee of uninterrupted availability or permanent data retention. Use the export feature to keep a copy of your workspace.</p>
      </section>
      <Link className="button button-ghost" href="/settings">Back to settings</Link>
    </article>
  );
}
