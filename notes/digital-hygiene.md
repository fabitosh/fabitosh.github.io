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

This covers both everyday account security and developer secrets on my laptop, with a focus on dangers from coding agents that run  in the shell.

## First: What Am I Actually Defending Against?

Security advice can quickly turn into paranoia. In reality, companies with huge security spendings get hacked. I won't realistically be bulletproof and am not trying to hide from a nation-state. I care about four realistic questions:

- What dangers exist if a random online shop gets breached and my email, address, and maybe even password get out?
- How do I live with the reality that this might happen at any time?
- How do passkeys, a YubiKey, and a password manager help—and what are my single points of failure?
- What about local compromise on my machine through malicious dependencies, prompt injections, or untrustworthy agents?

---

## When a Random Online Shop Gets Breached

The main risk from a single leaked database at a minor shop tends to be less about which purchases I made there.

Automated scripts take the leaked info and test it against high-value targets: email providers, banks, cloud accounts, and major shops. Even without a password, leaked PII can be enough to impersonate me. Banks often ask for an address and date of birth to "ensure" they are really talking to me. A leaked plaintext password hopefully won't happen anymore these days (the absolute minimum of security is salted, hashed passwords on the server).

If I use the same email login everywhere, multiple leaks are easy to stitch together into a single, more complete (and thus more dangerous) profile. These tend to end up with spam distributors (be it phone or email). I am especially annoyed about phone spam.

That combined profile can not only be used to deceive a bank, but also me. Phishing gets far more targeted. Since email addresses double as both username and account-recovery channel, the inbox is an obvious next target for bad actors. Following a malicious link from my inbox risks handing over a plaintext password to a fake website—and because the attackers already hold personal details about me, the site can look extremely authentic. Phone numbers are rarely protected in leaks and open another attack vector: SMS-based 2FA can be defeated via SIM swapping or social engineering, and real-time phishing proxies can forward even a 6-digit authenticator code straight into the legitimate login page.

---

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

---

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

---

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

---

## My Cleanup Checklist

- **Email & domain:** Verify my registrar has YubiKey 2FA, registrar lock, auto-renew, and a fallback recovery email outside my custom domain. Set up the Bitwarden ↔ Fastmail Masked Email integration on my custom domain.
- **Bitwarden:** Confirm KDF is set to Argon2id. Start using synced passkeys in Bitwarden for regular sites instead of passwords + TOTP.
- **YubiKey & recovery:** Make sure every Tier-0 account (Bitwarden, Fastmail, registrar, GitHub) uses the YubiKey, plus my phone's biometric passkey as a phishing-resistant fallback on the road (no SMS/email fallback). Print an emergency sheet (Bitwarden master passphrase + Tier-0 recovery codes) and store it safely offline.
- **Dev secrets:** Audit `~/.zshrc` and existing repos for global or uncapped API keys. Set hard spend caps on dev LLM keys, keep the personal `bw` CLI away from agent shells, and keep `direnv` limited to non-secret config and capped dev keys. Switch SSH to hardware-backed `ed25519-sk` keys.
