---
description: "Notes on personal online security and developer secrets: breach fallout, custom domain email aliases, Bitwarden passkeys, hardware security keys, and keeping API keys away from coding agents."
btime: 2026-12-31
layout: note.njk
mtime: null
permalink: notes/{{ page.fileSlug }}/index.html
status: completed
tags:
  - tech
  - digital life
title: "Digital Hygiene Without Paranoia"
---

With the steady stream of data breaches and datasets containing personal data,<sup id="fnref-1"><a href="#fn-1">1</a></sup> it's a good time to go over my online security.

This covers both everyday account security and developer secrets on my laptop, with a focus on dangers from coding agents that run in the shell.

## What Am I Actually Defending Against?

Security advice can quickly turn into paranoia. In reality, companies with huge security budgets get hacked. I won't realistically be bulletproof and am not trying to hide from a nation-state. I care about four realistic questions:

- What dangers exist if a random online shop gets breached and my email, address, and maybe even password get out?
- How do I live with the reality that this might happen at any time?
- How do passkeys, hardware security keys, and a password manager help—and what are my single points of failure?
- What about local compromise on my machine through malicious dependencies, prompt injections, or untrustworthy agents?

## How Authentication Actually Works

Before looking at breaches and tools, it helps to have a rough mental model of what happens during a login. A server is just a black box somewhere on the internet trying to answer two questions: *who is knocking?* (usually an email address or username) and *is it really them?* (proof of identity).

### The Happy Path, Guessing, and 2FA

With a basic password login, proving identity comes down to a single shared secret. The problem is that anyone on the internet can knock on that same server and try guessing—or replaying—leaked passwords from anywhere in the world.

Adding a second factor (2FA) puts another gate in front of the server. Even if a remote attacker has the right password, logging in also requires something else—such as an SMS or email code, a rotating 6-digit code from an authenticator app, a passkey, or an offline recovery key.

<figure>
<svg viewBox="0 0 640 302" role="img" aria-label="Diagram of basic authentication: a legitimate user proves identity with email, password, and a second factor to reach a server, while a remote attacker attempting to guess the password is blocked by the 2FA layer listing SMS, email, authenticator app, passkey, and recovery keys." style="display:block; width:100%; max-width:640px; margin:0 auto; font-family:inherit">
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
  <g transform="translate(52, 222)">
    <circle cx="0" cy="0" r="21" fill="var(--accent)" fill-opacity="0.05" stroke="var(--accent)" stroke-width="1.4" stroke-dasharray="3.5,2.5"/>
    <circle cx="0" cy="-5.5" r="5.5" fill="none" stroke="var(--accent)" stroke-width="1.5"/>
    <path d="M -10.5 11.5 C -10.5 4.8, 10.5 4.8, 10.5 11.5" fill="none" stroke="var(--accent)" stroke-width="1.5" stroke-linecap="round"/>
  </g>
  <text x="52" y="260" fill="var(--accent)" font-size="11.2" font-weight="600" text-anchor="middle">Attacker</text>
  <text x="52" y="274" fill="var(--accent)" font-size="9.4" opacity="0.82" text-anchor="middle">(anywhere)</text>
  <!-- Auth gate container -->
  <rect x="150" y="14" width="296" height="270" rx="2" fill="currentColor" fill-opacity="0.02" stroke="currentColor" stroke-width="1" stroke-opacity="0.24" stroke-dasharray="4,3"/>
  <text x="164" y="30" fill="currentColor" font-size="9.8" font-weight="600" opacity="0.58" letter-spacing="0.05em">AUTHENTICATION LAYERS</text>
  <!-- Step 1: Identity -->
  <rect x="164" y="40" width="268" height="38" rx="2" fill="currentColor" fill-opacity="0.04" stroke="currentColor" stroke-width="1.1" stroke-opacity="0.65"/>
  <text x="176" y="56" fill="currentColor" font-size="11" font-weight="600">1. Who am I?</text>
  <text x="176" y="70" fill="currentColor" font-size="10" opacity="0.68">username / email</text>
  <!-- Step 2: Password -->
  <rect x="164" y="90" width="268" height="38" rx="2" fill="currentColor" fill-opacity="0.04" stroke="currentColor" stroke-width="1.1" stroke-opacity="0.65"/>
  <text x="176" y="106" fill="currentColor" font-size="11" font-weight="600">2. Prove it</text>
  <text x="176" y="120" fill="currentColor" font-size="10" opacity="0.68">password</text>
  <!-- Step 3: 2FA layer -->
  <rect x="164" y="144" width="268" height="128" rx="2" fill="currentColor" fill-opacity="0.06" stroke="currentColor" stroke-width="1.5"/>
  <rect x="164" y="144" width="3.5" height="128" fill="currentColor"/>
  <text x="178" y="163" fill="currentColor" font-size="11" font-weight="700">3. Second factor (2FA)</text>
  <g fill="currentColor" font-size="10.2">
    <text x="180" y="184">• SMS</text>
    <text x="180" y="202">• Email</text>
    <text x="180" y="220">• Authenticator app</text>
    <text x="180" y="238">• Passkey</text>
    <text x="180" y="256">• Recovery keys</text>
  </g>
  <!-- Happy path arrows from Me -->
  <path d="M 75 72 L 122 72 L 122 59 L 159 59" fill="none" stroke="currentColor" stroke-width="1.4" marker-end="url(#dh1-ink)"/>
  <path d="M 122 72 L 122 104 L 159 104" fill="none" stroke="currentColor" stroke-width="1.4" marker-end="url(#dh1-ink)"/>
  <path d="M 122 104 L 122 162 L 159 162" fill="none" stroke="currentColor" stroke-width="1.4" stroke-dasharray="3,2" marker-end="url(#dh1-ink)"/>
  <!-- Attacker arrows: tries password, blocked at 2FA -->
  <path d="M 75 212 L 96 212 L 96 116 L 159 116" fill="none" stroke="var(--accent)" stroke-width="1.5" marker-end="url(#dh1-accent)"/>
  <text x="90" y="158" fill="var(--accent)" font-size="9.8" font-weight="600" text-anchor="end">guess /</text>
  <text x="90" y="170" fill="var(--accent)" font-size="9.8" font-weight="600" text-anchor="end">replay</text>
  <line x1="75" y1="227" x2="146" y2="227" stroke="var(--accent)" stroke-width="1.4" stroke-dasharray="3,3" opacity="0.75"/>
  <!-- Red block X -->
  <g stroke="var(--accent)" stroke-width="2" stroke-linecap="round">
    <line x1="149" y1="220" x2="161" y2="234"/>
    <line x1="161" y1="220" x2="149" y2="234"/>
  </g>
  <text x="114" y="244" fill="var(--accent)" font-size="9.5" font-weight="600" text-anchor="middle">blocked</text>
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
</figure>

### Rating the 2FA Methods

Not all second factors protect equally, though any of them is a major step up from a password alone:

| Method | Security | Stops guessing | Resists phishing | Tied to |
| --- | --- | --- | --- | --- |
| SMS | Basic | Yes | No | Phone number / eSIM (telecom carrier) |
| Email code / link | Basic | Yes | No | Control of the email inbox |
| Authenticator app | Good | Yes | No | Device (or synced Apple / Google / Microsoft account) |
| Synced passkey | Strong | Yes | Yes | Password manager vault (or Apple / Google account) |
| Hardware passkey (security key) | Strongest | Yes | Yes | Physical chip itself |
| Recovery codes *(backup)* | — | N/A | No | Offline copy (paper / safe) |

A [study](https://security.googleblog.com/2019/05/new-research-how-effective-is-basic.html) found that SMS codes alone blocked 100% of automated bots, 96% of bulk phishing, and 76% of targeted attacks—so for ordinary private accounts, SMS is already plenty. It only sits at the bottom *relative* to other 2FA options because codes travel unencrypted over telecom networks, rely on a carrier that can be social-engineered into reassigning a number, and can still be captured by live phishing proxies.<sup id="fnref-2"><a href="#fn-2">2</a></sup>

Security drops to the weakest enabled method. Enabling a hardware key while leaving SMS or email active as a fallback downgrades the account to that fallback, because an attacker simply picks the weaker path at login.

### The Email Recovery Path

Most accounts offer a "Forgot password" option that sends a reset link to the email address on file. If a shop gets breached and my login there was `fabio@gmail.com`—the same address used to log into my mail inbox—an attacker has a connected next target. As long as the mail account is well guarded, this is still fine. Even better would be if the shop login has a separate alias like `xyz@mydomain.tld` that forwards to my real inbox. Then a breach would not even reveal the mail account.

### Phishing Server vs. Passkeys

Even with 2FA enabled, a trickier attack exists: instead of guessing passwords against the real server, an attacker puts up a fake phishing server (on a lookalike domain like `sh0p.com`) and lures me there.

Classic 2FA (SMS, email, or an authenticator app) is vulnerable to it. When I type my password and 2FA code into the fake server, the attacker forwards both to the real server in real time and walks right in as me.

Passkeys break this attack structurally. Because a passkey signs a cryptographic challenge bound to the exact website domain, the authenticator checks the origin (`sh0p.com` ≠ `shop.com`) and refuses to sign. The fake server never receives anything it can replay.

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
  <text x="16" y="198" fill="currentColor" font-size="11.5" font-weight="700">B. Passkey</text>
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
</figure>

## Living With Breaches as a Given

When a minor online shop gets breached, the main issue tends to be less about which purchases I made there. Automated scripts test any leaked credentials against high-value targets (email providers, banks, cloud accounts). Even without a password, leaked personal details can be enough to impersonate me. Banks still routinely ask for an address and date of birth to "verify" identity. A leaked plaintext password hopefully won't happen anymore these days (the bare minimum is salted, hashed passwords on the server).

When the same email address and phone number show up across multiple breaches, separate leaks are trivial to stitch into one far more dangerous profile. That profile feeds spam lists (especially phone spam, which I find infuriating) and makes targeted phishing look genuinely authentic.

Since I cannot stop third-party services from getting breached, the realistic goal is twofold: make every profile as useless and as hard to correlate as possible, and be more conscious about who gets which data in the first place.

### Unique Passwords With Bitwarden

A password manager is the baseline defense against credential stuffing: every account gets its own random password, so a leak cannot cascade. I use [Bitwarden](https://bitwarden.com/). They recently brought in a new CEO with a private-equity and M&A background, which sparked speculation about an eventual exit—not sure whether they would still be my unconditional recommendation.

Two baseline settings matter for the vault itself:
- Argon2id for key derivation, rather than the older PBKDF2 default, raising the cost of offline brute-forcing if an encrypted vault copy ever leaked.
- A strong, unique master passphrase that is not reused anywhere else.

### Owning a Custom Domain

An email address acts as a de facto internet ID. When everything runs through a `@gmail.com` address, that identity is tied to Google. A common argument against Gmail is that an automated suspension—with no guaranteed escalation to a human—can wipe out an account overnight. Realistically, that is a negligible risk for me, not something I lose sleep over.

The more practical reason I use a custom domain (hosted on [Fastmail](https://www.fastmail.com/)) is portability: switching mail providers is a DNS change rather than migrating hundreds of logins.

### Random Aliases With Fastmail Masked Email

Instead of handing out my primary email address, Fastmail's Masked Email feature generates a unique random address per service (`random.word1234@mydomain.tld`), tracked automatically by the password manager. If spam or phishing hits an alias, it is immediately clear who leaked it, and that address can be disabled in one click without side effects.

In Gmail I used built-in `+` addressing (`gmailname+service@gmail.com`) for rough separation, though that can be trivially stripped to expose the core address.

### Withholding the Phone Number

Countless signup forms mark a phone number as required without any good reason. Unlike an email address, a phone number is painful to rotate and shows up in plaintext in leaks. Over the past few years I have mostly handed out fake phone numbers whenever no delivery courier or real verification needs to reach me, without running into issues—cutting down phone spam and cross-breach linking at once.

### Localized 2FA

Every threat up to this point—credential stuffing, profile stitching, phishing proxies—can be run remotely from anywhere on Earth. For the accounts that matter most, I want two things:

1. Localized 2FA: authentication cannot be triggered remotely; it requires physical proximity to a device I own.
2. No single-device lockout: losing or breaking any one device cannot lock me out.

Requiring physical proximity collapses the attacker pool from automated scripts worldwide to people who were next to my devices. If I lose a device, I can mark it as such quickly.

## Everyday Accounts vs. Tier-0

For everyday accounts, synced passkeys stored in Bitwarden become the default whenever a site supports them: websites only store the public key (so server leaks are harmless), phishing proxies fail, and syncing prevents lockouts if a phone is lost. The caveat is all-eggs-in-one-basket—they are only as secure as the Bitwarden vault itself.

That concentrates real risk into a set of Tier-0 (root of trust) accounts and devices where a takeover unravels everything else:

- Bitwarden (passwords and synced passkeys)
- Fastmail (receives password-reset emails)
- Domain registrar / DNS provider (controls where email and traffic for the custom domain go)
- My phone and its Apple / Google account (active sessions, banking apps, authenticator apps, messaging)
- GitHub and primary cloud providers (AWS, GCP, Cloudflare)

> [!WARNING]
> Owning a custom domain shifts a major single point of failure from Gmail to the domain registrar. If a registrar account is hijacked, an attacker can change MX records and intercept password-reset emails.
>
> Hardware 2FA, registrar lock, and auto-renew (or multi-year registration) are essential here. The registrar's login and recovery email also need to live *outside* that custom domain—otherwise a broken or expired domain blocks the recovery email needed to fix it.

### Safeguarding Tier-0

For Tier-0 accounts I want to prevent unauthorized access without risking losing my account when a device gets lost. I thus opt for:
- a strong unique password
- two localized 2FA methods

For the localized second factors I choose between:
- Phone (Face ID / biometrics, authenticator or bank apps)
- Laptop (MacBook Touch ID): backed by Apple's Secure Enclave and accepted by most modern web/cloud accounts. One layer less isolated than an external key, but slightly more convenient.
- Dedicated hardware keys: backup device at home, one on the keyring.

Checking that setup (backed by a printed offline sheet of recovery codes) against realistic failure cases. A single loss never locks me out of the account, but could it lead to an account takeover?

| Scenario | Why it holds |
| --- | --- |
| Lost phone | Biometrics, remote locking option |
| Lost laptop | Disk encryption, login password |
| Lost hardware key | Useless without the password |
| Breached email or Bitwarden | Tier-0 2FA lives on hardware outside those services |

## Personal Accounts Conclusion

Taken as a whole, the personal account setup splits into two clear zones: a small, heavily fortified Tier-0 core guarded by hardware 2FA. And a wide ring of everyday accounts that are cheap to isolate and burn if any single service gets breached. I accept that any non-2FA login is compromised if email or Bitwarden is breached.

<figure>
<svg viewBox="0 0 640 384" role="img" aria-label="Architecture diagram of personal account security best practices: Tier-0 accounts and devices (Bitwarden, Fastmail, domain registrar, phone, GitHub/cloud) protected by two hardware keys and offline recovery codes feed unique masked emails, unique passwords, and synced passkeys into isolated everyday accounts where real phone numbers are withheld, so a single breached shop is contained." style="display:block; width:100%; max-width:640px; margin:0 auto; font-family:inherit">
  <defs>
    <marker id="dh4-ink" viewBox="0 0 10 10" refX="8.5" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
      <path d="M 1 1.5 L 8.5 5 L 1 8.5 z" fill="currentColor"/>
    </marker>
  </defs>
  <!-- Left Panel: Tier-0 Root of Trust -->
  <rect x="12" y="12" width="224" height="296" rx="2" fill="currentColor" fill-opacity="0.04" stroke="currentColor" stroke-width="1.6"/>
  <rect x="12" y="12" width="3.5" height="296" fill="currentColor"/>
  <text x="26" y="30" fill="currentColor" font-size="10" font-weight="700" letter-spacing="0.05em">TIER-0 · ROOT OF TRUST</text>
  <text x="26" y="44" fill="currentColor" font-size="9.4" opacity="0.68">Hardware 2FA (2 keys) · No SMS</text>
  <!-- Tier-0 Cards (5 compact cards) -->
  <rect x="26" y="53" width="198" height="36" rx="2" fill="currentColor" fill-opacity="0.04" stroke="currentColor" stroke-width="1.1" stroke-opacity="0.6"/>
  <text x="36" y="68" fill="currentColor" font-size="10.4" font-weight="600">Bitwarden</text>
  <text x="36" y="81" fill="currentColor" font-size="9" opacity="0.7">Argon2id · passphrase + hw key</text>
  <rect x="26" y="95" width="198" height="36" rx="2" fill="currentColor" fill-opacity="0.04" stroke="currentColor" stroke-width="1.1" stroke-opacity="0.6"/>
  <text x="36" y="110" fill="currentColor" font-size="10.4" font-weight="600">Fastmail (custom domain)</text>
  <text x="36" y="123" fill="currentColor" font-size="9" opacity="0.7">Separate login · hardware 2FA</text>
  <rect x="26" y="137" width="198" height="36" rx="2" fill="currentColor" fill-opacity="0.04" stroke="currentColor" stroke-width="1.1" stroke-opacity="0.6"/>
  <text x="36" y="152" fill="currentColor" font-size="10.4" font-weight="600">Domain registrar / DNS</text>
  <text x="36" y="165" fill="currentColor" font-size="9" opacity="0.7">Hardware 2FA · external recovery</text>
  <rect x="26" y="179" width="198" height="36" rx="2" fill="currentColor" fill-opacity="0.04" stroke="currentColor" stroke-width="1.1" stroke-opacity="0.6"/>
  <text x="36" y="194" fill="currentColor" font-size="10.4" font-weight="600">Phone &amp; Apple / Google ID</text>
  <text x="36" y="207" fill="currentColor" font-size="9" opacity="0.7">Biometrics · active sessions</text>
  <rect x="26" y="221" width="198" height="36" rx="2" fill="currentColor" fill-opacity="0.04" stroke="currentColor" stroke-width="1.1" stroke-opacity="0.6"/>
  <text x="36" y="236" fill="currentColor" font-size="10.4" font-weight="600">GitHub &amp; cloud accounts</text>
  <text x="36" y="249" fill="currentColor" font-size="9" opacity="0.7">Hardware 2FA · 2 keys</text>
  <!-- Fallback footer inside Tier-0 -->
  <line x1="26" y1="267" x2="224" y2="267" stroke="currentColor" stroke-width="0.9" stroke-opacity="0.22"/>
  <text x="26" y="281" fill="currentColor" font-size="9" opacity="0.75">Backup: spare hardware key +</text>
  <text x="26" y="294" fill="currentColor" font-size="9" opacity="0.75">printed offline recovery codes</text>
  <!-- Connector arrows from Tier-0 to Everyday Accounts -->
  <line x1="236" y1="71" x2="288" y2="71" stroke="currentColor" stroke-width="1.4" marker-end="url(#dh4-ink)"/>
  <text x="262" y="63" fill="currentColor" font-size="8.8" font-weight="600" text-anchor="middle">auth</text>
  <line x1="236" y1="113" x2="288" y2="113" stroke="currentColor" stroke-width="1.4" marker-end="url(#dh4-ink)"/>
  <text x="262" y="105" fill="currentColor" font-size="8.8" opacity="0.72" text-anchor="middle">aliases</text>
  <!-- Right Panel: Everyday Online Accounts -->
  <rect x="294" y="12" width="334" height="296" rx="2" fill="currentColor" fill-opacity="0.02" stroke="currentColor" stroke-width="1" stroke-opacity="0.26" stroke-dasharray="4,3"/>
  <text x="308" y="30" fill="currentColor" font-size="10" font-weight="700" opacity="0.62" letter-spacing="0.05em">EVERYDAY ACCOUNTS · COMPARTMENTALIZED</text>
  <text x="308" y="44" fill="currentColor" font-size="9.4" opacity="0.64">Unique email + unique credentials + no real phone number</text>
  <!-- Account 1: Passkey-enabled site -->
  <rect x="308" y="55" width="306" height="72" rx="2" fill="currentColor" fill-opacity="0.04" stroke="currentColor" stroke-width="1.1" stroke-opacity="0.65"/>
  <text x="320" y="73" fill="currentColor" font-size="10.8" font-weight="600">Service A</text>
  <text x="602" y="73" fill="currentColor" font-size="9.2" font-weight="600" text-anchor="end">Passkey (preferred)</text>
  <text x="320" y="90" fill="currentColor" font-size="9.3" font-family="var(--font-mono), monospace" opacity="0.8">mail:  maple.482@mydomain.tld</text>
  <text x="320" y="104" fill="currentColor" font-size="9.3" font-family="var(--font-mono), monospace" opacity="0.8">auth:  synced passkey (Bitwarden)</text>
  <text x="320" y="118" fill="currentColor" font-size="9.3" font-family="var(--font-mono), monospace" opacity="0.65">phone: omitted / fake</text>
  <!-- Account 2: Password-only site -->
  <rect x="308" y="137" width="306" height="72" rx="2" fill="currentColor" fill-opacity="0.04" stroke="currentColor" stroke-width="1.1" stroke-opacity="0.65"/>
  <text x="320" y="155" fill="currentColor" font-size="10.8" font-weight="600">Service B</text>
  <text x="602" y="155" fill="currentColor" font-size="9.2" opacity="0.62" text-anchor="end">No passkey support</text>
  <text x="320" y="172" fill="currentColor" font-size="9.3" font-family="var(--font-mono), monospace" opacity="0.8">mail:  river.917@mydomain.tld</text>
  <text x="320" y="186" fill="currentColor" font-size="9.3" font-family="var(--font-mono), monospace" opacity="0.8">auth:  unique random password (+ 2FA)</text>
  <text x="320" y="200" fill="currentColor" font-size="9.3" font-family="var(--font-mono), monospace" opacity="0.65">phone: omitted / fake</text>
  <!-- Account 3: Breached shop -->
  <rect x="308" y="219" width="306" height="76" rx="2" fill="var(--accent)" fill-opacity="0.05" stroke="var(--accent)" stroke-width="1.3"/>
  <rect x="308" y="219" width="3" height="76" fill="var(--accent)"/>
  <text x="321" y="237" fill="var(--accent)" font-size="10.8" font-weight="700">Shop C · BREACHED</text>
  <text x="602" y="237" fill="currentColor" font-size="9.2" font-weight="600" text-anchor="end">Contained</text>
  <text x="321" y="254" fill="currentColor" font-size="9.3" font-family="var(--font-mono), monospace" opacity="0.82">mail:  stone.034@... → disable in 1 click</text>
  <text x="321" y="268" fill="currentColor" font-size="9.3" font-family="var(--font-mono), monospace" opacity="0.82">auth:  leaked secret useless elsewhere</text>
  <text x="321" y="282" fill="currentColor" font-size="9.3" font-family="var(--font-mono), monospace" opacity="0.82">phone: fake → no phone spam</text>
  <!-- Bottom summary bar: 4 best-practice pillars -->
  <g stroke="currentColor" stroke-width="1" stroke-opacity="0.24" fill="currentColor" fill-opacity="0.03">
    <rect x="12" y="320" width="148" height="52" rx="2"/>
    <rect x="168" y="320" width="148" height="52" rx="2"/>
    <rect x="324" y="320" width="148" height="52" rx="2"/>
    <rect x="480" y="320" width="148" height="52" rx="2"/>
  </g>
  <text x="22" y="338" fill="currentColor" font-size="9.8" font-weight="700">1. Harden Tier-0</text>
  <text x="22" y="352" fill="currentColor" font-size="9.1" opacity="0.72">Hardware 2FA on roots</text>
  <text x="22" y="364" fill="currentColor" font-size="9.1" opacity="0.72">of trust, zero SMS</text>
  <text x="178" y="338" fill="currentColor" font-size="9.8" font-weight="700">2. Unique per site</text>
  <text x="178" y="352" fill="currentColor" font-size="9.1" opacity="0.72">Masked email + unique</text>
  <text x="178" y="364" fill="currentColor" font-size="9.1" opacity="0.72">password on every login</text>
  <text x="334" y="338" fill="currentColor" font-size="9.8" font-weight="700">3. Passkeys first</text>
  <text x="334" y="352" fill="currentColor" font-size="9.1" opacity="0.72">Synced passkeys on</text>
  <text x="334" y="364" fill="currentColor" font-size="9.1" opacity="0.72">non-Tier-0 logins</text>
  <text x="490" y="338" fill="currentColor" font-size="9.8" font-weight="700">4. Guard phone #</text>
  <text x="490" y="352" fill="currentColor" font-size="9.1" opacity="0.72">Omit or use a fake #</text>
  <text x="490" y="364" fill="currentColor" font-size="9.1" opacity="0.72">unless truly required</text>
</svg>
</figure>

## Local Compromise: Dependencies, Prompt Injection, and Coding Agents

Everything above protects accounts on remote servers. It does very little once untrusted code runs *locally* on a laptop.

Exporting API keys in shell startup files (`export RANDOMSERVICE_API_KEY=...`) or keeping plaintext `.env` files in repos was already fragile around malicious `npm`/`pip` install scripts and accidental commits. Coding agents sharpen the risk in three ways:

1. Shell inheritance: every child process—including a coding agent running terminal commands—can inspect `env` or `printenv`.
2. Readable `.env` files: `.gitignore` and `.aiexclude` are advisory; an agent with shell access can still read `.env` while debugging or echo secrets into transcripts and logs.
3. Indirect prompt injection: agents routinely read untrusted text (GitHub issues, third-party docs, dependency code). Hidden instructions inside that input can steer an agent into exfiltrating `env` or `.env`.

### How Much Do `chezmoi` and `direnv` Solve?

I manage my dotfiles with [chezmoi](/projects/configuration-synchronization/) and am a massive fan. It can pull secrets from Bitwarden or decrypt them with `age`, though once `chezmoi apply` runs, those secrets sit on disk in plaintext. Useful for keeping dotfiles public, not for isolating local processes.

`direnv` is a real upgrade over global exports in `~/.zshrc`: variables load only inside a project directory. Still, it only isolates *other* directories. Once `cd` activates `direnv`, every project variable sits in the shell environment and is inherited by any coding agent launched there.

> [!CAUTION]
> Using the personal Bitwarden CLI (`bw`) inside `.envrc` is worse than a `.env` file when coding agents are active. An unlocked `bw` session exports `BW_SESSION` into the shell, giving any agent in that shell access to the *entire* personal Bitwarden vault (`bw list items`), not just the one key referenced in `.envrc`. For dev secrets, a dedicated project-scoped tool like Bitwarden Secrets Manager (`bws`) avoids exposing the personal vault.

Well, this feels weak.
There are two worries:
- sending credentials to an LLM provider (governed by terms and zero-retention settings): consider who you get to bed with
- exposing credentials to a third party through prompt injection or malicious dependencies: the bigger worry

### Practical Mitigations

No single measure solves local secret hygiene completely while staying productive. A realistic goal on a personal dev machine is shrinking what can go wrong:

- Blast radius: keep production credentials off the laptop (let CI/CD handle prod), put hard monthly spend caps on dev API keys, and prefer short-lived tokens over static keys.
- Isolate the personal vault: I previously stored dev secrets in Bitwarden and let agents fetch them through the personal `bw` CLI. After realizing that exposes the whole vault via `BW_SESSION`, that stops. The personal vault is strictly out of agent shells.
- Sandboxing: for autonomous agent runs, the cleanest boundary is a container or VM without real secrets mounted. I knew I should set up a quick workflow for it, though I have not prioritized it.

#### Non-Goals

- Physical confirmation for sensitive actions (gating lookups behind Touch ID or a hardware key touch). This creates a false sense of security. If an agent is acting maliciously, it can easily conceal its behavior behind something reasonable-sounding.

In the end, coding agents are extremely sharp knives—powerful in utility, but also in danger. Choosing agents from organizations and engineering cultures I actually trust is essential. If I don't, it's local models. Or doing it myself, as I did for years before.

## My Cleanup Checklist

- Identity & domain: verify my registrar has hardware 2FA, registrar lock, auto-renew, and a recovery email outside my custom domain.
- Bitwarden: confirm key derivation is set to Argon2id.
- Wire up Bitwarden ↔ Fastmail Masked Email on my custom domain, and keep withholding/faking phone numbers on unnecessary forms.
- Identify which accounts are valuable, audit their auth methods (focusing on the weakest link), and request deletion for accounts I no longer need.
- Migrate old Gmail logins to masked aliases and activate passkeys wherever possible.
- Hardware keys & recovery: get a second hardware security key so every Tier-0 account has two registered keys with no SMS/email fallback.
- Print an offline emergency sheet with the Bitwarden master passphrase and Tier-0 recovery codes and store it outside my house. Positive side effect: this would allow close people to clean up after me in case I die.
- Dev secrets: audit `~/.zshrc` (I expect it clean) and repos for uncapped API keys, cap dev LLM keys, keep the personal `bw` CLI out of agent shells, and limit `direnv` to non-secret config and capped dev keys.
- Find out how to handle cloud costs that offer no cost-cap enforcement. Should I use a dedicated credit card for them?

A lot of this work would be easier with LLM support, but clearly not with a cloud-based one.

---

<section class="footnotes" style="font-size: 0.9em; opacity: 0.85;">
<ol>
<li id="fn-1"><a href="https://haveibeenpwned.com/">Have I Been Pwned</a> is a quick way to check which known breaches already contain an email address. <a href="#fnref-1" aria-label="Back to content">↩</a></li>
<li id="fn-2">Formal standards such as <a href="https://pages.nist.gov/800-63-4/sp800-63b.html">NIST SP 800-63B</a> and the <a href="https://cheatsheetseries.owasp.org/cheatsheets/Multifactor_Authentication_Cheat_Sheet.html">OWASP Multifactor Authentication Cheat Sheet</a> classify SMS as a restricted authenticator and advise against it for sensitive accounts. <a href="#fnref-2" aria-label="Back to content">↩</a></li>
</ol>
</section>
