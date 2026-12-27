import React from "react";

export default function About() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{
        __html: JSON.stringify({
          "@context": "https://schema.org",
          "@type": "Person",
          "name": "Advocate Firoz KC",
          "alternateName": ["Firoz KC"],
          "jobTitle": "Author and Advocate",
          "description": "Advocate, entrepreneur and author of The Legacy OS — 10% Destiny. 90% Creation.",
          "url": "https://author.kc-capitals.com/",
          "image": "https://author.kc-capitals.com/firoz-kc.webp",
          "worksFor": {
            "@type": "Organization",
            "name": "KC Capitals"
          },
          "knowsAbout": [
            "Family Governance",
            "Wealth Architecture",
            "System Design",
            "Law and Governance",
            "Emotional Intelligence",
            "Web3",
            "Legacy Planning"
          ]
        })
      }} />

      <main className="min-h-screen bg-zinc-950 text-zinc-100 px-6 py-16 max-w-4xl mx-auto">

        <h1 className="text-4xl font-bold">Advocate Firoz KC</h1>
        <p className="text-zinc-400 mt-2">Author · Advocate · Entrepreneur — 10% Destiny. 90% Creation.</p>

        <p className="mt-6 text-lg text-zinc-300">
          I build operating systems for life — structured philosophies that transform emotional survival into intentional, generational architecture.
        </p>

        <p className="mt-4 text-zinc-300">
          My work combines law, governance, systems design, emotional intelligence and Web3-enabled legacy tools. I write to bring clarity where there is confusion, structure where there is chaos, and legacy where there is loss.
        </p>

        <h2 className="mt-10 text-2xl font-semibold">Strategic Identity</h2>
        <ul className="mt-3 space-y-2 text-zinc-300">
          <li>• The Legacy Architect (work descriptor)</li>
          <li>• Author & System Designer</li>
          <li>• Lawyer</li>
          <li>• Founder — The Legacy OS</li>
        </ul>

        <h2 className="mt-10 text-2xl font-semibold">Mission</h2>
        <p className="mt-3 text-zinc-300">
          To design systems that outlive me — for my son, my family and readers transitioning from reaction to creation.
        </p>

      </main>
    </>
  );
}
