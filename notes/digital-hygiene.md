---
description: "Notes on personal online security and developer secrets: breach fallout, custom domain email aliases, Bitwarden passkeys, YubiKey trade-offs, and keeping API keys away from coding agents."
btime: 2026-12-29
layout: note.njk
mtime: null
permalink: notes/{{ page.fileSlug }}/index.html
status: draft
tags:
  - tech
  - digital life
title: "Taking a Shower for My Digital Hygiene"
---

With the steady stream of data breaches and datasets containing my PII, it's a good time to go over my online security.

This covers both everyday account security and developer secrets on my laptop, with a focus on dangers from coding agents that run in the shell.

## First: What Am I Actually Defending Against?

Security advice can quickly turn into paranoia. In reality, companies with huge security spendings get hacked. I won't realistically be bulletproof and am not trying to hide from a nation-state. I care about four realistic questions:

- What dangers exist if a random online shop gets breached and my email, address, and maybe even password get out?
- How do I live with the reality that this might happen at any time?
- How do passkeys, a YubiKey, and a password manager help—and what are my single points of failure?
- What about local compromise on my machine through malicious dependencies, prompt injections, or untrustworthy agents?

## How Authentication Actually Works

Before looking at breaches and tools, it helps to have a rough mental model of what happens during a login. A server is just a black box somewhere on the internet trying to answer two questions: *who is knocking?* (usually an email address or username) and *is it really them?* (proof of identity).

### The Happy Path, Guessing, and 2FA

With a basic password login, proving identity comes down to a single shared secret. The problem is that anyone on the internet can knock on that same server and try guessing—or replaying—leaked passwords from anywhere in the world.

Adding a **second factor (2FA)** puts another gate in front of the server. Even if a remote attacker has the right password, logging in also requires something else: an SMS code (needs the phone), an email code, a rotating code from an authenticator app (TOTP, often gated by Face ID or a PIN), a passkey (stored in software/cloud or on dedicated hardware), or an offline recovery key.

<figure>
<svg viewBox="0 0 640 306" role="img" aria-label="Diagram of basic authentication: a legitimate user proves identity with email, password, and a second factor to reach a server, while a remote attacker attempting to guess the password is blocked by the 2FA layer listing SMS, email, authenticator app, passkeys, and recovery keys." style="display:block; width:100%; max-width:640px; margin:0 auto; font-family:inherit">
  <defs>
    <marker id="dh1-ink" viewBox="0 0 10 10" refX="8.5" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
      <path d="M 1 1.5 L 8.5 5 L 1 8.5 z" fill="currentColor"/>
    </marker>
    <marker id="dh1-accent" viewBox="0 0 10 10" refX="8.5" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
      <path d="M 1 1.5 L 8.5 5 L 1 8.5 z" fill="var(--accent)"/>
    </marker>
  </defs>
  <!-- Me (geometric user icon, top-left) -->
  <g transform="translate(52, 72)">
    <circle cx="0" cy="0" r="21" fill="currentColor" fill-opacity="0.04" stroke="currentColor" stroke-width="1.4"/>
    <circle cx="0" cy="-5.5" r="5.5" fill="none" stroke="currentColor" stroke-width="1.5"/>
    <path d="M -10.5 11.5 C -10.5 4.8, 10.5 4.8, 10.5 11.5" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round"/>
  </g>
  <text x="52" y="110" fill="currentColor" font-size="11.2" font-weight="600" text-anchor="middle">Me</text>
  <!-- Attacker (geometric user icon, dashed accent ring, bottom-left) -->
  <g transform="translate(52, 224)">
    <circle cx="0" cy="0" r="21" fill="var(--accent)" fill-opacity="0.05" stroke="var(--accent)" stroke-width="1.4" stroke-dasharray="3.5,2.5"/>
    <circle cx="0" cy="-5.5" r="5.5" fill="none" stroke="var(--accent)" stroke-width="1.5"/>
    <path d="M -10.5 11.5 C -10.5 4.8, 10.5 4.8, 10.5 11.5" fill="none" stroke="var(--accent)" stroke-width="1.5" stroke-linecap="round"/>
  </g>
  <text x="52" y="262" fill="var(--accent)" font-size="11.2" font-weight="600" text-anchor="middle">Attacker</text>
  <text x="52" y="276" fill="var(--accent)" font-size="9.4" opacity="0.82" text-anchor="middle">(anywhere)</text>
  <!-- Auth gate container -->
  <rect x="150" y="14" width="296" height="274" rx="2" fill="currentColor" fill-opacity="0.02" stroke="currentColor" stroke-width="1" stroke-opacity="0.24" stroke-dasharray="4,3"/>
  <text x="164" y="30" fill="currentColor" font-size="9.8" font-weight="600" opacity="0.58" letter-spacing="0.05em">AUTHENTICATION LAYERS</text>
  <!-- Step 1: Identity -->
  <rect x="164" y="40" width="268" height="38" rx="2" fill="currentColor" fill-opacity="0.04" stroke="currentColor" stroke-width="1.1" stroke-opacity="0.65"/>
  <text x="176" y="56" fill="currentColor" font-size="11" font-weight="600">1. Who am I?</text>
  <text x="176" y="70" fill="currentColor" font-size="10" opacity="0.68">username / email</text>
  <!-- Step 2: Password -->
  <rect x="164" y="90" width="268" height="38" rx="2" fill="currentColor" fill-opacity="0.04" stroke="currentColor" stroke-width="1.1" stroke-opacity="0.65"/>
  <text x="176" y="106" fill="currentColor" font-size="11" font-weight="600">2. Prove it</text>
  <text x="176" y="120" fill="currentColor" font-size="10" opacity="0.68">password</text>
  <!-- Step 3: 2FA layer (emphasized monochrome box with left architectural bar) -->
  <rect x="164" y="144" width="268" height="132" rx="2" fill="currentColor" fill-opacity="0.06" stroke="currentColor" stroke-width="1.5"/>
  <rect x="164" y="144" width="3.5" height="132" fill="currentColor"/>
  <text x="178" y="163" fill="currentColor" font-size="11" font-weight="700">3. Second factor (2FA)</text>
  <g fill="currentColor" font-size="10.1">
    <text x="180" y="184">• SMS <tspan opacity="0.62">(needs phone)</tspan></text>
    <text x="180" y="203">• Email <tspan opacity="0.62">(one-time code or link)</tspan></text>
    <text x="180" y="222">• Authenticator app <tspan opacity="0.62">(TOTP, Face ID / PIN)</tspan></text>
    <text x="180" y="241">• Passkey <tspan opacity="0.62">(software/cloud or hardware)</tspan></text>
    <text x="180" y="260">• Recovery keys <tspan opacity="0.62">(offline backup)</tspan></text>
  </g>
  <!-- Happy path arrows from Me -->
  <path d="M 75 72 L 122 72 L 122 59 L 159 59" fill="none" stroke="currentColor" stroke-width="1.4" marker-end="url(#dh1-ink)"/>
  <path d="M 122 72 L 122 104 L 159 104" fill="none" stroke="currentColor" stroke-width="1.4" marker-end="url(#dh1-ink)"/>
  <path d="M 122 104 L 122 162 L 159 162" fill="none" stroke="currentColor" stroke-width="1.4" stroke-dasharray="3,2" marker-end="url(#dh1-ink)"/>
  <!-- Attacker arrows: tries password, blocked at 2FA -->
  <path d="M 75 214 L 96 214 L 96 116 L 159 116" fill="none" stroke="var(--accent)" stroke-width="1.5" marker-end="url(#dh1-accent)"/>
  <text x="90" y="158" fill="var(--accent)" font-size="9.8" font-weight="600" text-anchor="end">guess /</text>
  <text x="90" y="170" fill="var(--accent)" font-size="9.8" font-weight="600" text-anchor="end">replay</text>
  <line x1="75" y1="229" x2="146" y2="229" stroke="var(--accent)" stroke-width="1.4" stroke-dasharray="3,3" opacity="0.75"/>
  <!-- Red block X -->
  <g stroke="var(--accent)" stroke-width="2" stroke-linecap="round">
    <line x1="149" y1="222" x2="161" y2="236"/>
    <line x1="161" y1="222" x2="149" y2="236"/>
  </g>
  <text x="114" y="246" fill="var(--accent)" font-size="9.5" font-weight="600" text-anchor="middle">blocked</text>
  <!-- Arrow from Auth to Server -->
  <line x1="448" y1="120" x2="520" y2="120" stroke="currentColor" stroke-width="1.4" marker-end="url(#dh1-ink)" marker-start="url(#dh1-ink)"/>
  <text x="484" y="110" fill="currentColor" font-size="9.6" text-anchor="middle">"yes, it's me"</text>
  <!-- Real Server (clean 2U rack server icon) -->
  <g transform="translate(562, 120)">
    <rect x="-28" y="-21" width="56" height="18" rx="1.5" fill="currentColor" fill-opacity="0.05" stroke="currentColor" stroke-width="1.4"/>
    <circle cx="-19" cy="-12" r="2" fill="currentColor"/>
    <line x1="-11" y1="-12" x2="-4" y2="-12" stroke="currentColor" stroke-width="1.2" opacity="0.45"/>
    <line x1="4" y1="-12" x2="20" y2="-12" stroke="currentColor" stroke-width="1.3" opacity="0.55"/>
    <rect x="-28" y="3" width="56" height="18" rx="1.5" fill="currentColor" fill-opacity="0.05" stroke="currentColor" stroke-width="1.4"/>
    <circle cx="-19" cy="12" r="2" fill="currentColor"/>
    <line x1="-11" y1="12" x2="-4" y2="12" stroke="currentColor" stroke-width="1.2" opacity="0.45"/>
    <line x1="4" y1="12" x2="20" y2="12" stroke="currentColor" stroke-width="1.3" opacity="0.55"/>
    <line x1="-20" y1="-3" x2="-20" y2="3" stroke="currentColor" stroke-width="1.2" opacity="0.45"/>
    <line x1="20" y1="-3" x2="20" y2="3" stroke="currentColor" stroke-width="1.2" opacity="0.45"/>
  </g>
  <text x="562" y="160" fill="currentColor" font-size="11.2" font-weight="600" text-anchor="middle">Server</text>
  <text x="562" y="174" fill="currentColor" font-size="9.4" opacity="0.62" text-anchor="middle">(black box)</text>
</svg>
<figcaption>A server verifies identity in layers. A second factor stops a remote attacker who only guessed or replayed a password.</figcaption>
</figure>

### The Recovery Shortcut

Every online account needs a recovery path—typically an email address that receives a "Forgot password" link. That connection is unavoidable, and on its own it is not a fatal flaw as long as the email inbox itself is properly locked down with its own separate login, password, and hardware 2FA.

The real danger comes from combining two common habits: **advertising** the recovery inbox by using the exact same primary email address as a login everywhere (so any random breach hands attackers a direct signpost to the recovery target), and **failing to isolate** the email account's authentication from other services. If an attacker gets into that inbox, every account linked to it falls through the recovery shortcut.

<figure>
<svg viewBox="0 0 640 256" role="img" aria-label="Diagram of the recovery shortcut: a breached shop leaks a reused primary email address, pointing attackers directly at the recovery inbox. If the inbox shares weak or reused authentication, attackers hijack it and reset passwords on banking and cloud accounts; if the inbox is hidden behind aliases and protected with separate credentials and hardware 2FA, the recovery shortcut stays sealed." style="display:block; width:100%; max-width:640px; margin:0 auto; font-family:inherit">
  <defs>
    <marker id="dh2-ink" viewBox="0 0 10 10" refX="8.5" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
      <path d="M 1 1.5 L 8.5 5 L 1 8.5 z" fill="currentColor"/>
    </marker>
    <marker id="dh2-accent" viewBox="0 0 10 10" refX="8.5" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
      <path d="M 1 1.5 L 8.5 5 L 1 8.5 z" fill="var(--accent)"/>
    </marker>
  </defs>
  <!-- Left: Breached 2U Rack Server -->
  <g transform="translate(54, 126)">
    <rect x="-26" y="-20" width="52" height="17" rx="1.5" fill="var(--accent)" fill-opacity="0.05" stroke="var(--accent)" stroke-width="1.4"/>
    <circle cx="-17" cy="-11.5" r="1.9" fill="var(--accent)"/>
    <line x1="3" y1="-11.5" x2="18" y2="-11.5" stroke="var(--accent)" stroke-width="1.2" opacity="0.6"/>
    <rect x="-26" y="3" width="52" height="17" rx="1.5" fill="var(--accent)" fill-opacity="0.05" stroke="var(--accent)" stroke-width="1.4"/>
    <circle cx="-17" cy="11.5" r="1.9" fill="var(--accent)"/>
    <line x1="3" y1="11.5" x2="18" y2="11.5" stroke="var(--accent)" stroke-width="1.2" opacity="0.6"/>
    <line x1="-18" y1="-3" x2="-18" y2="3" stroke="var(--accent)" stroke-width="1.2" opacity="0.45"/>
    <line x1="18" y1="-3" x2="18" y2="3" stroke="var(--accent)" stroke-width="1.2" opacity="0.45"/>
  </g>
  <text x="54" y="164" fill="var(--accent)" font-size="10.8" font-weight="600" text-anchor="middle">Breached shop</text>
  <text x="54" y="178" fill="currentColor" font-size="9.2" opacity="0.65" text-anchor="middle">leaks login email</text>
  <!-- Arrow from Breached shop to Email Inbox -->
  <line x1="88" y1="126" x2="180" y2="126" stroke="var(--accent)" stroke-width="1.4" marker-end="url(#dh2-accent)"/>
  <text x="134" y="116" fill="var(--accent)" font-size="9.3" font-weight="600" text-anchor="middle">hints at target</text>
  <text x="134" y="140" fill="currentColor" font-size="9" font-family="var(--font-mono), monospace" opacity="0.72" text-anchor="middle">me@mail.com</text>
  <!-- Center: Email Inbox -->
  <rect x="188" y="88" width="144" height="76" rx="2" fill="currentColor" fill-opacity="0.04" stroke="currentColor" stroke-width="1.5"/>
  <g stroke="currentColor" stroke-width="1.2" fill="none">
    <rect x="202" y="103" width="20" height="14" rx="1"/>
    <polyline points="202,104 212,112 222,104"/>
  </g>
  <text x="230" y="114" fill="currentColor" font-size="11.2" font-weight="600">Email inbox</text>
  <text x="202" y="135" fill="currentColor" font-size="10" font-family="var(--font-mono), monospace">me@mail.com</text>
  <text x="202" y="152" fill="currentColor" font-size="9.2" opacity="0.65">receives reset links</text>
  <!-- Top right branch: Weak / reused auth -> Takeover (Swiss Signal Red) -->
  <path d="M 332 108 C 368 108, 368 58, 408 58" fill="none" stroke="var(--accent)" stroke-width="1.5" marker-end="url(#dh2-accent)"/>
  <rect x="414" y="18" width="210" height="84" rx="2" fill="var(--accent)" fill-opacity="0.05" stroke="var(--accent)" stroke-width="1.4"/>
  <rect x="414" y="18" width="3" height="84" fill="var(--accent)"/>
  <text x="427" y="37" fill="var(--accent)" font-size="10.8" font-weight="700">If inbox auth is weak / reused</text>
  <text x="427" y="54" fill="currentColor" font-size="9.8">Attacker enters inbox, then clicks</text>
  <text x="427" y="68" fill="currentColor" font-size="9.8">"Forgot password" on other sites:</text>
  <text x="427" y="88" fill="var(--accent)" font-size="9.6" font-weight="600">Bank, cloud, shops → compromised</text>
  <!-- Bottom right branch: Isolated + Hardware 2FA -> Contained (Monochrome) -->
  <path d="M 332 144 C 368 144, 368 196, 408 196" fill="none" stroke="currentColor" stroke-width="1.5" marker-end="url(#dh2-ink)"/>
  <rect x="414" y="152" width="210" height="88" rx="2" fill="currentColor" fill-opacity="0.04" stroke="currentColor" stroke-width="1.4"/>
  <rect x="414" y="152" width="3" height="88" fill="currentColor"/>
  <text x="427" y="171" fill="currentColor" font-size="10.8" font-weight="700">If inbox is hidden &amp; hardened</text>
  <text x="427" y="188" fill="currentColor" font-size="9.8" opacity="0.82">• Aliases hide the real mail login</text>
  <text x="427" y="203" fill="currentColor" font-size="9.8" opacity="0.82">• Separate password + YubiKey 2FA</text>
  <text x="427" y="224" fill="currentColor" font-size="9.6" font-weight="600">Recovery path stays sealed</text>
</svg>
<figcaption>Recovery links inevitably route through email. Hiding the real mail address behind aliases and locking the inbox with separate authentication closes the shortcut.</figcaption>
</figure>

### The Phishing Server vs. Passkeys

Even with 2FA enabled, a trickier attack exists: instead of guessing passwords against the real server, an attacker puts up a **fake phishing server** (on a lookalike domain like `sh0p.com`) and lures me there.

With **classic 2FA** (SMS, email, or an authenticator app), the 6-digit code is just a string of numbers. When I type my password and 2FA code into the fake server, the attacker forwards both to the real server in real time and walks right in as me.

**Passkeys** break this attack structurally. Because a passkey signs a cryptographic challenge bound to the exact website domain, the authenticator checks the origin (`sh0p.com` ≠ `shop.com`) and refuses to sign. The fake server never receives anything it can replay.

<figure>
<svg viewBox="0 0 640 356" role="img" aria-label="Comparison diagram of a phishing proxy attack: with password and classic 2FA, the red phishing server forwards credentials and 2FA codes live to the attacker who logs into the real server; with a passkey, the authenticator detects the mismatched domain sh0p.com versus shop.com and refuses to sign, leaving the attacker with nothing to forward." style="display:block; width:100%; max-width:640px; margin:0 auto; font-family:inherit">
  <defs>
    <marker id="dh3-ink" viewBox="0 0 10 10" refX="8.5" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
      <path d="M 1 1.5 L 8.5 5 L 1 8.5 z" fill="currentColor"/>
    </marker>
    <marker id="dh3-accent" viewBox="0 0 10 10" refX="8.5" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
      <path d="M 1 1.5 L 8.5 5 L 1 8.5 z" fill="var(--accent)"/>
    </marker>
  </defs>
  <!-- Panel 1: Classic 2FA -->
  <text x="16" y="22" fill="currentColor" font-size="11.5" font-weight="700">A. Password + classic 2FA (SMS, email, authenticator app)</text>
  <text x="624" y="22" fill="var(--accent)" font-size="10.2" font-weight="600" text-anchor="end">Phishable</text>
  <!-- Me -->
  <g transform="translate(46, 92)">
    <circle cx="0" cy="0" r="20" fill="currentColor" fill-opacity="0.04" stroke="currentColor" stroke-width="1.4"/>
    <circle cx="0" cy="-5" r="5.2" fill="none" stroke="currentColor" stroke-width="1.4"/>
    <path d="M -10 11 C -10 4.5, 10 4.5, 10 11" fill="none" stroke="currentColor" stroke-width="1.4" stroke-linecap="round"/>
  </g>
  <text x="46" y="130" fill="currentColor" font-size="11" font-weight="600" text-anchor="middle">Me</text>
  <!-- Fake Server (dashed red 2U rack) -->
  <g transform="translate(214, 92)">
    <rect x="-26" y="-20" width="52" height="17" rx="1.5" fill="var(--accent)" fill-opacity="0.05" stroke="var(--accent)" stroke-width="1.4" stroke-dasharray="3.5,2"/>
    <circle cx="-17" cy="-11.5" r="1.8" fill="var(--accent)"/>
    <line x1="3" y1="-11.5" x2="18" y2="-11.5" stroke="var(--accent)" stroke-width="1.2" opacity="0.6"/>
    <rect x="-26" y="3" width="52" height="17" rx="1.5" fill="var(--accent)" fill-opacity="0.05" stroke="var(--accent)" stroke-width="1.4" stroke-dasharray="3.5,2"/>
    <circle cx="-17" cy="11.5" r="1.8" fill="var(--accent)"/>
    <line x1="3" y1="11.5" x2="18" y2="11.5" stroke="var(--accent)" stroke-width="1.2" opacity="0.6"/>
    <line x1="-18" y1="-3" x2="-18" y2="3" stroke="var(--accent)" stroke-width="1.2" opacity="0.45"/>
    <line x1="18" y1="-3" x2="18" y2="3" stroke="var(--accent)" stroke-width="1.2" opacity="0.45"/>
  </g>
  <text x="214" y="130" fill="var(--accent)" font-size="11" font-weight="600" text-anchor="middle">Fake server</text>
  <text x="214" y="144" fill="var(--accent)" font-size="9.6" font-family="var(--font-mono), monospace" text-anchor="middle">sh0p.com</text>
  <!-- Attacker -->
  <g transform="translate(382, 92)">
    <circle cx="0" cy="0" r="20" fill="var(--accent)" fill-opacity="0.05" stroke="var(--accent)" stroke-width="1.4" stroke-dasharray="3.5,2.5"/>
    <circle cx="0" cy="-5" r="5.2" fill="none" stroke="var(--accent)" stroke-width="1.4"/>
    <path d="M -10 11 C -10 4.5, 10 4.5, 10 11" fill="none" stroke="var(--accent)" stroke-width="1.4" stroke-linecap="round"/>
  </g>
  <text x="382" y="130" fill="var(--accent)" font-size="11" font-weight="600" text-anchor="middle">Attacker</text>
  <!-- Real Server -->
  <g transform="translate(564, 92)">
    <rect x="-26" y="-20" width="52" height="17" rx="1.5" fill="currentColor" fill-opacity="0.05" stroke="currentColor" stroke-width="1.4"/>
    <circle cx="-17" cy="-11.5" r="1.8" fill="currentColor"/>
    <line x1="3" y1="-11.5" x2="18" y2="-11.5" stroke="currentColor" stroke-width="1.2" opacity="0.5"/>
    <rect x="-26" y="3" width="52" height="17" rx="1.5" fill="currentColor" fill-opacity="0.05" stroke="currentColor" stroke-width="1.4"/>
    <circle cx="-17" cy="11.5" r="1.8" fill="currentColor"/>
    <line x1="3" y1="11.5" x2="18" y2="11.5" stroke="currentColor" stroke-width="1.2" opacity="0.5"/>
    <line x1="-18" y1="-3" x2="-18" y2="3" stroke="currentColor" stroke-width="1.2" opacity="0.45"/>
    <line x1="18" y1="-3" x2="18" y2="3" stroke="currentColor" stroke-width="1.2" opacity="0.45"/>
  </g>
  <text x="564" y="130" fill="currentColor" font-size="11" font-weight="600" text-anchor="middle">Real server</text>
  <text x="564" y="144" fill="currentColor" font-size="9.6" font-family="var(--font-mono), monospace" opacity="0.7" text-anchor="middle">shop.com</text>
  <!-- Panel 1 Arrows -->
  <line x1="72" y1="92" x2="180" y2="92" stroke="currentColor" stroke-width="1.4" marker-end="url(#dh3-ink)"/>
  <text x="126" y="82" fill="currentColor" font-size="9.5" text-anchor="middle">password + 2FA</text>
  <line x1="246" y1="92" x2="354" y2="92" stroke="var(--accent)" stroke-width="1.5" marker-end="url(#dh3-accent)"/>
  <text x="300" y="82" fill="var(--accent)" font-size="9.5" font-weight="600" text-anchor="middle">forwards live</text>
  <line x1="408" y1="92" x2="530" y2="92" stroke="var(--accent)" stroke-width="1.5" marker-end="url(#dh3-accent)"/>
  <text x="469" y="82" fill="var(--accent)" font-size="9.5" font-weight="600" text-anchor="middle">replays live</text>
  <text x="469" y="107" fill="var(--accent)" font-size="9.2" text-anchor="middle">logs in as me</text>
  <!-- Divider -->
  <line x1="16" y1="172" x2="624" y2="172" stroke="currentColor" stroke-width="1" stroke-opacity="0.16"/>
  <!-- Panel 2: Passkey -->
  <text x="16" y="198" fill="currentColor" font-size="11.5" font-weight="700">B. Passkey (FIDO2 / WebAuthn)</text>
  <text x="624" y="198" fill="currentColor" font-size="10.2" font-weight="600" text-anchor="end">Phishing-resistant</text>
  <!-- Me -->
  <g transform="translate(46, 268)">
    <circle cx="0" cy="0" r="20" fill="currentColor" fill-opacity="0.04" stroke="currentColor" stroke-width="1.4"/>
    <circle cx="0" cy="-5" r="5.2" fill="none" stroke="currentColor" stroke-width="1.4"/>
    <path d="M -10 11 C -10 4.5, 10 4.5, 10 11" fill="none" stroke="currentColor" stroke-width="1.4" stroke-linecap="round"/>
  </g>
  <text x="46" y="306" fill="currentColor" font-size="11" font-weight="600" text-anchor="middle">Me</text>
  <text x="46" y="320" fill="currentColor" font-size="9" opacity="0.62" text-anchor="middle">(passkey)</text>
  <!-- Fake Server -->
  <g transform="translate(214, 268)">
    <rect x="-26" y="-20" width="52" height="17" rx="1.5" fill="var(--accent)" fill-opacity="0.05" stroke="var(--accent)" stroke-width="1.4" stroke-dasharray="3.5,2"/>
    <circle cx="-17" cy="-11.5" r="1.8" fill="var(--accent)"/>
    <line x1="3" y1="-11.5" x2="18" y2="-11.5" stroke="var(--accent)" stroke-width="1.2" opacity="0.6"/>
    <rect x="-26" y="3" width="52" height="17" rx="1.5" fill="var(--accent)" fill-opacity="0.05" stroke="var(--accent)" stroke-width="1.4" stroke-dasharray="3.5,2"/>
    <circle cx="-17" cy="11.5" r="1.8" fill="var(--accent)"/>
    <line x1="3" y1="11.5" x2="18" y2="11.5" stroke="var(--accent)" stroke-width="1.2" opacity="0.6"/>
    <line x1="-18" y1="-3" x2="-18" y2="3" stroke="var(--accent)" stroke-width="1.2" opacity="0.45"/>
    <line x1="18" y1="-3" x2="18" y2="3" stroke="var(--accent)" stroke-width="1.2" opacity="0.45"/>
  </g>
  <text x="214" y="306" fill="var(--accent)" font-size="11" font-weight="600" text-anchor="middle">Fake server</text>
  <text x="214" y="320" fill="var(--accent)" font-size="9.6" font-family="var(--font-mono), monospace" text-anchor="middle">sh0p.com</text>
  <!-- Attacker (faded) -->
  <g transform="translate(382, 268)" opacity="0.34">
    <circle cx="0" cy="0" r="20" fill="var(--accent)" fill-opacity="0.05" stroke="var(--accent)" stroke-width="1.4" stroke-dasharray="3.5,2.5"/>
    <circle cx="0" cy="-5" r="5.2" fill="none" stroke="var(--accent)" stroke-width="1.4"/>
    <path d="M -10 11 C -10 4.5, 10 4.5, 10 11" fill="none" stroke="var(--accent)" stroke-width="1.4" stroke-linecap="round"/>
  </g>
  <text x="382" y="306" fill="var(--accent)" font-size="11" font-weight="600" opacity="0.42" text-anchor="middle">Attacker</text>
  <!-- Real Server -->
  <g transform="translate(564, 268)">
    <rect x="-26" y="-20" width="52" height="17" rx="1.5" fill="currentColor" fill-opacity="0.05" stroke="currentColor" stroke-width="1.4"/>
    <circle cx="-17" cy="-11.5" r="1.8" fill="currentColor"/>
    <line x1="3" y1="-11.5" x2="18" y2="-11.5" stroke="currentColor" stroke-width="1.2" opacity="0.5"/>
    <rect x="-26" y="3" width="52" height="17" rx="1.5" fill="currentColor" fill-opacity="0.05" stroke="currentColor" stroke-width="1.4"/>
    <circle cx="-17" cy="11.5" r="1.8" fill="currentColor"/>
    <line x1="3" y1="11.5" x2="18" y2="11.5" stroke="currentColor" stroke-width="1.2" opacity="0.5"/>
    <line x1="-18" y1="-3" x2="-18" y2="3" stroke="currentColor" stroke-width="1.2" opacity="0.45"/>
    <line x1="18" y1="-3" x2="18" y2="3" stroke="currentColor" stroke-width="1.2" opacity="0.45"/>
  </g>
  <text x="564" y="306" fill="currentColor" font-size="11" font-weight="600" text-anchor="middle">Real server</text>
  <text x="564" y="320" fill="currentColor" font-size="9.6" font-family="var(--font-mono), monospace" opacity="0.7" text-anchor="middle">shop.com</text>
  <!-- Panel 2 Blocked interaction -->
  <line x1="72" y1="268" x2="112" y2="268" stroke="currentColor" stroke-width="1.4"/>
  <line x1="140" y1="268" x2="180" y2="268" stroke="currentColor" stroke-width="1.2" stroke-dasharray="3,3" opacity="0.32"/>
  <!-- Stop X -->
  <g stroke="var(--accent)" stroke-width="2.1" stroke-linecap="round">
    <line x1="119" y1="261" x2="133" y2="275"/>
    <line x1="133" y1="261" x2="119" y2="275"/>
  </g>
  <text x="126" y="249" fill="var(--accent)" font-size="9.3" font-family="var(--font-mono), monospace" font-weight="600" text-anchor="middle">sh0p.com ≠ shop.com</text>
  <text x="126" y="291" fill="currentColor" font-size="9.5" font-weight="600" text-anchor="middle">refuses to sign</text>
  <!-- Faded dead-end arrows -->
  <line x1="246" y1="268" x2="354" y2="268" stroke="var(--accent)" stroke-width="1.2" stroke-dasharray="4,4" opacity="0.28"/>
  <line x1="408" y1="268" x2="530" y2="268" stroke="var(--accent)" stroke-width="1.2" stroke-dasharray="4,4" opacity="0.28"/>
  <text x="469" y="258" fill="currentColor" font-size="9.4" opacity="0.55" text-anchor="middle">nothing to forward</text>
</svg>
<figcaption>Classic 2FA codes can be proxied live by a fake server. Passkeys verify the domain cryptographically and refuse to sign for a lookalike.</figcaption>
</figure>

### Rating the 2FA Methods

Phishing resistance is only one dimension. Comparing 2FA methods across carrier/inbox dependency, local compromise, lockout risk, and daily friction shows why no single method fits every account:

| Method | Stops password guessing | Resists phishing proxy | Independent of carrier / inbox | Survives lost device | Daily friction |
| --- | --- | --- | --- | --- | --- |
| **SMS** | Yes | No | No (SIM swap, unencrypted) | Tied to phone number | Low |
| **Email code / link** | Yes | No | No (depends on inbox security) | Yes, if inbox is accessible | Low |
| **Authenticator app (TOTP)** | Yes | No | Yes | Only if seeds are backed up | Medium |
| **Synced passkey** | Yes | Yes | Yes (tied to vault security) | Yes (synced across devices) | Very low |
| **Hardware passkey (YubiKey)** | Yes | Yes | Yes (key never leaves chip) | Needs backup key or recovery codes | Medium–high |
| **Recovery codes** *(backup)* | N/A | No | Yes (offline paper/vault) | Built for device loss | Emergency only |

Three trade-offs stand out beyond phishing:

- **Third-party attack surface:** SMS depends on a telecom carrier that can be social-engineered into porting a number (SIM swapping), and the messages themselves are unencrypted. Email 2FA is only as strong as the inbox—and becomes circular when the protected service *is* the email account.
- **Lockout risk vs. isolation:** Security also means not locking myself out. An unbacked-up TOTP app or a single YubiKey without printed recovery codes turns a broken phone or lost key into a permanent lockout. Synced passkeys trade strict hardware isolation for painless recovery across devices.
- **The weakest-link rule:** Enabling a YubiKey while leaving SMS or email active as a fallback downgrades the account to the weakest enabled option, because an attacker simply chooses the weaker path at login.

## When a Random Online Shop Gets Breached

The main risk from a single leaked database at a minor shop tends to be less about which purchases I made there.

Automated scripts take the leaked info and test it against high-value targets: email providers, banks, cloud accounts, and major shops. Even without a password, leaked PII can be enough to impersonate me. Banks often ask for an address and date of birth to "ensure" they are really talking to me. A leaked plaintext password hopefully won't happen anymore these days (the absolute minimum of security is salted, hashed passwords on the server).

If I use the same email login everywhere, multiple leaks are easy to stitch together into a single, more complete (and thus more dangerous) profile. These tend to end up with spam distributors (be it phone or email). I am especially annoyed about phone spam.

That combined profile can not only be used to deceive a bank, but also me. Phishing gets far more targeted. Since email addresses double as both username and account-recovery channel, the inbox is an obvious next target for bad actors. Following a malicious link from my inbox risks handing over a plaintext password to a fake website—and because the attackers already hold personal details about me, the site can look extremely authentic. Phone numbers are rarely protected in leaks and open another attack vector: SMS-based 2FA can be defeated via SIM swapping or social engineering, and real-time phishing proxies can forward even a 6-digit authenticator code straight into the legitimate login page.

## Living With Breaches as a Given

I cannot stop third-party services from getting breached. What I can do is contain the spread and be deliberate about who has which data about me.

### Unique Passwords With Bitwarden

A password manager is the baseline defense against credential stuffing. Every account gets its own random password, so a leaked password is useless anywhere else. I use [Bitwarden](https://bitwarden.com/) (open-source, end-to-end encrypted). They recently brought in a new CEO with a private-equity and M&A background, which sparked a lot of speculation about an eventual exit. Not sure whether they would still be my unconditional recommendation.

Two baseline settings matter for the vault itself:
- Argon2id as the KDF algorithm, rather than the older PBKDF2 default. This raises the cost of offline brute-forcing if an encrypted vault copy ever leaked.
- A strong, unique master passphrase that is not reused anywhere else.

### Owning a Custom Domain

An email address acts as a de facto internet ID. When everything runs through a `@gmail.com` address, that identity is tied to Google. A common argument against Gmail is that an automated suspension—with no guaranteed escalation path to a human—can wipe out an account overnight. Realistically, that is a negligible risk for me, not something I lose sleep over.

The more practical reason I use a custom domain (hosted on [Fastmail](https://www.fastmail.com/)) is portability. Owning the domain means I am free to switch mail providers without migrating hundreds of logins.

### Random Aliases With Fastmail Masked Email

Instead of handing out my primary email address, Fastmail's Masked Email feature generates a unique random address per service (`random.word1234@mydomain.tld`). The password manager keeps track of which address belongs where. If I start receiving spam or phishing, it is clear where it came from and that single alias can be disabled without side effects.

In Gmail I used its built-in plain `+` addressing (`gmailname+service@gmail.com`) for a rough separation. Though this can be trivially stripped and the core email address identified.

### Withholding the Phone Number

Countless signup forms ask for a phone number—often marking the field as required without any real reason. Unlike an email address, a phone number is painful to rotate and shows up in plain text in data leaks. In practice, I have mostly handed out fake phone numbers over the past years whenever no delivery courier or real verification actually needs to reach me, without running into issues. That cuts down phone spam, cross-breach linking, and SMS-based social engineering all at once.

## Passkeys, YubiKey, and Single Points of Failure

Unique passwords and masked emails contain *service-side* breaches, but they still leave me vulnerable to phishing.

### How Passkeys Help

Passkeys are built on FIDO2/WebAuthn asymmetric cryptography. Registering a passkey generates a key pair: the public key is stored on the website's server, while the private key stays in the authenticator.

They come in two forms:
- **Synced passkeys** (stored in a password manager)
- **Device-bound passkeys** (locked inside a hardware chip such as a YubiKey, where the private key cannot be exported)

For almost all regular accounts, synced passkeys stored in Bitwarden are strictly safer than passwords + TOTP:
1. **Phishing-resistant:** Passkeys are cryptographically bound to the website's origin/domain. Even on a convincing lookalike page, Bitwarden will not sign a challenge for the wrong domain.
2. **Server-breach resistant:** A breached website only leaks public keys, which are useless to an attacker.
3. **Recoverable:** Because Bitwarden syncs them across devices, a lost phone or broken laptop does not cause a lockout across dozens of services.

The trade-off is the **all-eggs-in-one-basket** problem. A synced passkey in Bitwarden is only as secure as the Bitwarden vault itself. The same applies to storing TOTP 2FA codes inside Bitwarden: it still defends against *website* breaches, but if the vault is compromised, an attacker holds both factors at once.

### Mapping the Single Points of Failure

Putting everyday accounts into Bitwarden and Fastmail concentrates risk into a few **Tier-0 (Root of Trust)** accounts—the places where a takeover unravels everything else:

- **Bitwarden** (holds passwords, synced passkeys, and any stored TOTP secrets)
- **Fastmail** (receives password-reset emails for almost every service)
- **Domain registrar / DNS provider** (controls where email and web traffic for the custom domain go)
- **GitHub** and primary **cloud providers** (AWS, GCP, Cloudflare)

> [!WARNING]
> Owning a custom domain shifts a major single point of failure from Gmail to the **domain registrar**. If a registrar account is hijacked, an attacker can change the MX records and intercept every password-reset email.
>
> For a registrar, hardware 2FA, registrar lock, and auto-renew (or multi-year registration) are essential. The registrar's login and recovery email also need to live *outside* that custom domain—otherwise a broken or expired domain prevents receiving the recovery email needed to fix it.

### Behold the Glorious Device-Bound Passkey

The Swiss Guard arrived. Those Tier-0 accounts—plus SSH access on my machine—need heavy machinery. Whilst Bitwarden could be hacked digitally, requiring physical presence drastically reduces the attack surface. Besides physically breaking into my house, an attacker would still need my password. A YubiKey is a bit cumbersome for everyday logins, but drastically increases safety for Tier-0 logins.

Right now my YubiKey stays plugged into my Thunderbolt dock at home. Keeping it plugged into the laptop would defeat its point as a second factor if the laptop gets stolen on the road. Authenticated sessions persist for weeks, though re-authenticating on the road still needs a plan:

- **Avoid SMS or email fallbacks on Tier-0 accounts:** Security drops to the weakest enabled method, since an attacker can simply click "try another way" and target the weaker fallback instead of the YubiKey.
- **Phone biometric passkey as a second FIDO2 authenticator:** Bitwarden, Fastmail, and GitHub all allow registering a phone (Face ID / Android biometrics) alongside a YubiKey. That stays phishing-resistant and hardware-backed while traveling, without downgrading to SMS.
- **Offline recovery codes (emergency sheet):** Printing the recovery codes for Tier-0 accounts together with the Bitwarden master passphrase and storing them safely offline protects against losing or breaking a single YubiKey—making a second YubiKey optional unless the primary one starts living on a keyring every day.

### Putting Part 1 Together

Taken as a whole, the personal account setup splits into two clear zones: a small, heavily fortified Tier-0 core guarded by hardware 2FA, and a wide ring of everyday accounts that are cheap to isolate and burn if any single service gets breached.

<figure>
<svg viewBox="0 0 640 368" role="img" aria-label="Architecture diagram of personal account security best practices: Tier-0 accounts (Bitwarden, Fastmail, domain registrar, GitHub/cloud) protected by hardware 2FA and offline recovery codes feed unique masked emails, unique passwords, and passkeys into isolated everyday accounts where real phone numbers are withheld, so a single breached shop has zero blast radius." style="display:block; width:100%; max-width:640px; margin:0 auto; font-family:inherit">
  <defs>
    <marker id="dh4-ink" viewBox="0 0 10 10" refX="8.5" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
      <path d="M 1 1.5 L 8.5 5 L 1 8.5 z" fill="currentColor"/>
    </marker>
  </defs>
  <!-- Left Panel: Tier-0 Root of Trust (strong monochrome architectural frame) -->
  <rect x="12" y="12" width="224" height="278" rx="2" fill="currentColor" fill-opacity="0.04" stroke="currentColor" stroke-width="1.6"/>
  <rect x="12" y="12" width="3.5" height="278" fill="currentColor"/>
  <text x="26" y="30" fill="currentColor" font-size="10" font-weight="700" letter-spacing="0.05em">TIER-0 · ROOT OF TRUST</text>
  <text x="26" y="44" fill="currentColor" font-size="9.4" opacity="0.68">Hardware 2FA (YubiKey) · No SMS</text>
  <!-- Tier-0 Cards -->
  <rect x="26" y="55" width="198" height="42" rx="2" fill="currentColor" fill-opacity="0.04" stroke="currentColor" stroke-width="1.1" stroke-opacity="0.6"/>
  <text x="36" y="72" fill="currentColor" font-size="10.8" font-weight="600">Bitwarden</text>
  <text x="36" y="87" fill="currentColor" font-size="9.2" opacity="0.7">Argon2id · passphrase + YubiKey</text>
  <rect x="26" y="105" width="198" height="42" rx="2" fill="currentColor" fill-opacity="0.04" stroke="currentColor" stroke-width="1.1" stroke-opacity="0.6"/>
  <text x="36" y="122" fill="currentColor" font-size="10.8" font-weight="600">Fastmail (custom domain)</text>
  <text x="36" y="137" fill="currentColor" font-size="9.2" opacity="0.7">Separate login · YubiKey 2FA</text>
  <rect x="26" y="155" width="198" height="42" rx="2" fill="currentColor" fill-opacity="0.04" stroke="currentColor" stroke-width="1.1" stroke-opacity="0.6"/>
  <text x="36" y="172" fill="currentColor" font-size="10.8" font-weight="600">Domain registrar / DNS</text>
  <text x="36" y="187" fill="currentColor" font-size="9.2" opacity="0.7">YubiKey · lock · external recovery</text>
  <rect x="26" y="205" width="198" height="38" rx="2" fill="currentColor" fill-opacity="0.04" stroke="currentColor" stroke-width="1.1" stroke-opacity="0.6"/>
  <text x="36" y="221" fill="currentColor" font-size="10.8" font-weight="600">GitHub &amp; cloud accounts</text>
  <text x="36" y="235" fill="currentColor" font-size="9.2" opacity="0.7">YubiKey 2FA · hardware SSH</text>
  <!-- Fallback footer inside Tier-0 -->
  <line x1="26" y1="254" x2="224" y2="254" stroke="currentColor" stroke-width="0.9" stroke-opacity="0.22"/>
  <text x="26" y="268" fill="currentColor" font-size="9" opacity="0.75">Fallback: phone passkey + offline</text>
  <text x="26" y="280" fill="currentColor" font-size="9" opacity="0.75">printed recovery codes</text>
  <!-- Connector arrows from Tier-0 to Everyday Accounts -->
  <line x1="236" y1="76" x2="288" y2="76" stroke="currentColor" stroke-width="1.4" marker-end="url(#dh4-ink)"/>
  <text x="262" y="68" fill="currentColor" font-size="8.8" font-weight="600" text-anchor="middle">auth</text>
  <line x1="236" y1="126" x2="288" y2="126" stroke="currentColor" stroke-width="1.4" marker-end="url(#dh4-ink)"/>
  <text x="262" y="118" fill="currentColor" font-size="8.8" opacity="0.72" text-anchor="middle">aliases</text>
  <!-- Right Panel: Everyday Online Accounts -->
  <rect x="294" y="12" width="334" height="278" rx="2" fill="currentColor" fill-opacity="0.02" stroke="currentColor" stroke-width="1" stroke-opacity="0.26" stroke-dasharray="4,3"/>
  <text x="308" y="30" fill="currentColor" font-size="10" font-weight="700" opacity="0.62" letter-spacing="0.05em">EVERYDAY ACCOUNTS · COMPARTMENTALIZED</text>
  <text x="308" y="44" fill="currentColor" font-size="9.4" opacity="0.64">Unique email + unique credentials + no real phone number</text>
  <!-- Account 1: Passkey-enabled site -->
  <rect x="308" y="55" width="306" height="66" rx="2" fill="currentColor" fill-opacity="0.04" stroke="currentColor" stroke-width="1.1" stroke-opacity="0.65"/>
  <text x="320" y="72" fill="currentColor" font-size="10.8" font-weight="600">Service A</text>
  <text x="602" y="72" fill="currentColor" font-size="9.2" font-weight="600" text-anchor="end">Passkey (preferred)</text>
  <text x="320" y="88" fill="currentColor" font-size="9.3" font-family="var(--font-mono), monospace" opacity="0.8">mail:  maple.482@mydomain.tld</text>
  <text x="320" y="102" fill="currentColor" font-size="9.3" font-family="var(--font-mono), monospace" opacity="0.8">auth:  synced passkey (Bitwarden)</text>
  <text x="320" y="115" fill="currentColor" font-size="9.3" font-family="var(--font-mono), monospace" opacity="0.65">phone: omitted / fake</text>
  <!-- Account 2: Password-only site -->
  <rect x="308" y="131" width="306" height="66" rx="2" fill="currentColor" fill-opacity="0.04" stroke="currentColor" stroke-width="1.1" stroke-opacity="0.65"/>
  <text x="320" y="148" fill="currentColor" font-size="10.8" font-weight="600">Service B</text>
  <text x="602" y="148" fill="currentColor" font-size="9.2" opacity="0.62" text-anchor="end">No passkey support</text>
  <text x="320" y="164" fill="currentColor" font-size="9.3" font-family="var(--font-mono), monospace" opacity="0.8">mail:  river.917@mydomain.tld</text>
  <text x="320" y="178" fill="currentColor" font-size="9.3" font-family="var(--font-mono), monospace" opacity="0.8">auth:  unique random password (+ 2FA)</text>
  <text x="320" y="191" fill="currentColor" font-size="9.3" font-family="var(--font-mono), monospace" opacity="0.65">phone: omitted / fake</text>
  <!-- Account 3: Breached shop (single Signal Red accent in diagram) -->
  <rect x="308" y="207" width="306" height="71" rx="2" fill="var(--accent)" fill-opacity="0.05" stroke="var(--accent)" stroke-width="1.3"/>
  <rect x="308" y="207" width="3" height="71" fill="var(--accent)"/>
  <text x="321" y="224" fill="var(--accent)" font-size="10.8" font-weight="700">Shop C · BREACHED</text>
  <text x="602" y="224" fill="currentColor" font-size="9.2" font-weight="600" text-anchor="end">Contained</text>
  <text x="321" y="240" fill="currentColor" font-size="9.3" font-family="var(--font-mono), monospace" opacity="0.82">mail:  stone.034@... → disable in 1 click</text>
  <text x="321" y="254" fill="currentColor" font-size="9.3" font-family="var(--font-mono), monospace" opacity="0.82">auth:  leaked secret useless elsewhere</text>
  <text x="321" y="268" fill="currentColor" font-size="9.3" font-family="var(--font-mono), monospace" opacity="0.82">phone: fake → no spam / SIM target</text>
  <!-- Bottom summary bar: 4 best-practice pillars -->
  <g stroke="currentColor" stroke-width="1" stroke-opacity="0.24" fill="currentColor" fill-opacity="0.03">
    <rect x="12" y="304" width="148" height="52" rx="2"/>
    <rect x="168" y="304" width="148" height="52" rx="2"/>
    <rect x="324" y="304" width="148" height="52" rx="2"/>
    <rect x="480" y="304" width="148" height="52" rx="2"/>
  </g>
  <text x="22" y="322" fill="currentColor" font-size="9.8" font-weight="700">1. Harden Tier-0</text>
  <text x="22" y="336" fill="currentColor" font-size="9.1" opacity="0.72">Hardware 2FA on roots</text>
  <text x="22" y="348" fill="currentColor" font-size="9.1" opacity="0.72">of trust, zero SMS</text>
  <text x="178" y="322" fill="currentColor" font-size="9.8" font-weight="700">2. Unique per site</text>
  <text x="178" y="336" fill="currentColor" font-size="9.1" opacity="0.72">Masked email + unique</text>
  <text x="178" y="348" fill="currentColor" font-size="9.1" opacity="0.72">password on every login</text>
  <text x="334" y="322" fill="currentColor" font-size="9.8" font-weight="700">3. Passkeys first</text>
  <text x="334" y="336" fill="currentColor" font-size="9.1" opacity="0.72">Use passkeys wherever</text>
  <text x="334" y="348" fill="currentColor" font-size="9.1" opacity="0.72">a service supports them</text>
  <text x="490" y="322" fill="currentColor" font-size="9.8" font-weight="700">4. Guard phone #</text>
  <text x="490" y="336" fill="currentColor" font-size="9.1" opacity="0.72">Omit or use a fake #</text>
  <text x="490" y="348" fill="currentColor" font-size="9.1" opacity="0.72">unless truly required</text>
</svg>
<figcaption>Target personal setup: hardware-protected Tier-0 accounts feed unique aliases, passwords, and passkeys into isolated everyday logins.</figcaption>
</figure>

## Local Compromise: Dependencies, Prompt Injection, and Coding Agents

Everything above protects accounts on remote servers. It does very little once untrusted code runs *locally* on my laptop.

A common developer habit has been exporting API keys in shell startup files so they get picked up on every session (`export RANDOMSERVICE_API_KEY=...`) or keeping plaintext `.env` files inside repositories. That was already fragile around malicious `npm`/`pip` install scripts and accidental commits. Coding agents make the exposure much more severe.

### Why Environment Variables and `.env` Files Are Risky

1. **Child processes inherit the shell environment:** Anything started from a shell—build tools, package managers, test runners, or a coding agent executing terminal commands—can read `env` or `printenv`.
2. **Plaintext `.env` files sit readable on disk:** Files like `.gitignore` and `.aiexclude` are advisory and only honored by some tools. An agent with shell access can still inspect `.env` while debugging or leak values into logs and LLM context windows.
3. **Indirect prompt injection:** Coding agents constantly ingest untrusted text—GitHub issues, third-party docs, dependency source code, web pages. A hidden prompt inside that input can steer an agent into reading `env` or `.env` and exfiltrating secrets through a tool call or outbound request.

### How Much Do `chezmoi` and `direnv` Solve?

I manage my dotfiles with [chezmoi](/projects/configuration-synchronization/) and am a massive fan. It can pull secrets from Bitwarden or decrypt them with `age`, though once `chezmoi apply` runs, those secrets sit on disk in plaintext. That makes public dotfiles repositories possible, not runtime isolation from local processes.

Compared to global exports in `~/.zshrc`, `direnv` shrinks exposure significantly. Variables load on entering a project folder and unload on leaving, and `.envrc` can look up values from macOS Keychain (`security find-generic-password`) or a secrets CLI instead of keeping plaintext `.env` files on disk. Ultimately, this only isolates *other* directories from the current one: once `cd` triggers `direnv` inside a project, all of that project's variables are in the shell environment—and inherited by any coding agent launched there.

> [!CAUTION]
> Using the **personal Bitwarden CLI (`bw`)** inside `.envrc` is actually *worse* than a `.env` file when coding agents are in the mix. An unlocked `bw` session relies on a `BW_SESSION` environment variable in the shell, which gives any agent running in that shell access to the **entire personal Bitwarden vault** (`bw list items`), not just the single key referenced in `.envrc`.
>
> For dev secrets, a dedicated, project-scoped tool like **Bitwarden Secrets Manager (`bws`)** (where the machine token only has read access to that specific project's dev keys) avoids ever exposing the personal vault.

Well, this feels weak. Does that mean anything developed locally could end up uploaded to the LLM overlord servers? It helps to separate two distinct worries here: sending source code to an LLM provider is a trust and privacy decision (governed by provider terms and zero-retention settings), whereas exposing live credentials is an active security risk if indirect prompt injection or a malicious dependency exfiltrates them to a third party.

### Practical Alternatives and Layers

No single tool solves local secret hygiene cleanly on its own. Effective measures against the new risks imposed by coding agents are:

1. **Shrinking the blast radius of a leak (highest leverage):**
   - Production credentials do not belong on a dev laptop. Only CI/CD should push to prod.
   - Narrowly scoped dev keys with hard monthly spend caps turn a leaked key into a minor nuisance rather than a huge bill.
   - Short-lived tokens (and rotating auth tokens) limit the exposure window compared to static API keys.

2. **`direnv` for low-risk config; physical confirmation for sensitive secrets:**
   - `.envrc` works well for non-secret project setup (paths, virtualenvs, local database URLs) and capped dev/test keys.
   - Higher-value keys are better kept out of interactive shell environments and injected only into the specific command that needs them, gated by **Touch ID** or a **YubiKey touch**.
   - Even this has a real limit: physical confirmation stops *silent* background exfiltration, not rubber-stamping a command an agent proposes at the end of a session when I cannot realistically read and audit every single line of generated code.

3. **Hardware-backed SSH keys (`ed25519-sk`) to stop silent pushes and key theft:**
   - A standard SSH private key (`~/.ssh/id_ed25519`) is just a file on disk—any coding agent or malicious install script running under my user can read it or silently run `git push`. If `git push` triggers CI/CD deploys to production, that closes the backdoor around item #1.
   - Modern OpenSSH supports FIDO2 keys natively (`ssh-keygen -t ed25519-sk`). The private key never leaves the YubiKey chip, cannot be copied off disk, and every SSH connection or `git push` requires a physical touch.

4. **Sandboxing and local secret-injecting proxies (for autonomous agents):**
   - Running autonomous coding agents inside a sandbox, container, or VM without real secrets mounted—using mocks or local test containers instead—removes the exfiltration target entirely.
   - When an agent genuinely needs to hit a live API without seeing the credential, the emerging architecture is a **local proxy outside the sandbox**: the agent talks to `http://localhost:...`, and the proxy attaches the `Authorization` header (and optionally enforces an allowlist of hosts/endpoints) on the way out. The agent gets the capability without ever holding the secret.

In the end, coding agents are extremely sharp knives—powerful in utility, but also in danger. Choosing agents from organizations and engineering cultures I actually trust is essential.

## My Cleanup Checklist

- **Email & domain:** Verify my registrar has YubiKey 2FA, registrar lock, auto-renew, and a fallback recovery email outside my custom domain. Set up the Bitwarden ↔ Fastmail Masked Email integration on my custom domain.
- **Bitwarden:** Confirm KDF is set to Argon2id. Start using synced passkeys in Bitwarden for regular sites instead of passwords + TOTP.
- **YubiKey & recovery:** Make sure every Tier-0 account (Bitwarden, Fastmail, registrar, GitHub) uses the YubiKey, plus my phone's biometric passkey as a phishing-resistant fallback on the road (no SMS/email fallback). Print an emergency sheet (Bitwarden master passphrase + Tier-0 recovery codes) and store it safely offline.
- **Dev secrets:** Audit `~/.zshrc` and existing repos for global or uncapped API keys. Set hard spend caps on dev LLM keys, keep the personal `bw` CLI away from agent shells, and keep `direnv` limited to non-secret config and capped dev keys. Switch SSH to hardware-backed `ed25519-sk` keys.
