import Image from "next/image";
import Link from "next/link";
import { config } from "@/lib/config";
import { pageMetadata } from "@/lib/metadata";

export const metadata = pageMetadata(
  "Get the Homes app",
  "Install Homes on Android or iPhone and find homes, land and short stays across Uganda.",
  "/download",
);

export default function Page() {
  return (
    <section className="section">
      <div className="container download-hero">
        <div>
          <span className="eyebrow">Homes for your phone</span>
          <h1>Find a place that feels like yours.</h1>
          <p className="lead">Reels of real homes, a map of every listing and one tap to WhatsApp the person who can show you around.</p>
          <div className="download-options">
            <article className="download-option" id="android">
              <h2>Android</h2>
              <p>Free download, about 37 MB. Updates arrive inside the app.</p>
              <a className="button" href={config.androidAppUrl} rel="noreferrer">Download for Android</a>
              <ol>
                <li>Open the downloaded file.</li>
                <li>If asked, allow installs from your browser.</li>
                <li>Tap <strong>Install</strong>, then open Homes.</li>
              </ol>
            </article>
            <article className="download-option" id="iphone">
              <h2>iPhone and iPad</h2>
              <p>Install Homes straight from Safari. No App Store needed.</p>
              <ol>
                <li>Open this page in <strong>Safari</strong>.</li>
                <li>Tap the <strong>Share</strong> button.</li>
                <li>Choose <strong>Add to Home Screen</strong>, then <strong>Add</strong>.</li>
              </ol>
            </article>
          </div>
          <p style={{ marginTop: 20 }}><Link className="text-link" href="/discover">Or keep browsing on the web</Link></p>
        </div>
        <figure className="download-visual">
          <Image src="/images/uganda/kololo-block.jpg" alt="A modern home in Kololo, Kampala" fill sizes="(max-width: 860px) 100vw, 40vw" priority />
          <figcaption>Every home, one swipe away.</figcaption>
        </figure>
      </div>
    </section>
  );
}
