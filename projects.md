---
description: "Projects by Fabio Meier, like automated configuration synchronization across machines."
layout: layout.njk
title: Projects
---

# Projects

---

## flatarmac

Sweet-spot running, as in the [Norwegian Singles Method](https://www.goodreads.com/book/show/244528014), works best when running to pace on even ground. Living in a hilly area, I was looking for such sections. flatarmac finds flat, uninterrupted loops and stretches. Everything that slows down or breaks the rhythm is penalized: gradient, surface, traffic, stairs and stops. Each suggested route comes with a GPX download, though so far I mostly use the suggestions as inspiration.

<div class="grid">
  <a href="https://github.com/fabitosh/flatarmac" role="button" class="secondary">
    {% githubIcon %} fabitosh/flatarmac
  </a>
</div>

---

## tailcloak

I got tired of manually toggling Tailscale when working from the library and later back at home. This small macOS background daemon adjusts Tailscale whenever I join a trusted or untrusted network. On public Wi-Fi, it routes my traffic through my own exit node, so it stays encrypted past the potentially unsafe local network.

<div class="grid">
  <a href="https://crates.io/crates/tailcloak" role="button" class="secondary">crates.io</a>
  <a href="https://github.com/fabitosh/tailcloak" role="button" class="secondary">
    {% githubIcon %} fabitosh/tailcloak
  </a>
</div>

---

## Configuration Synchronization

Ever spent hours setting up a new machine, trying to remember all your tools and tweaks? Yeah, me too.

This project gets me from "fresh install" to "feeling at home" in minutes.

What's automated and synchronised:

- Dotfiles and configs (`.zshrc`, `.gitconfig`, etc.)
- Terminal packages
- GUI applications

One command sets up and updates all three of my operating systems.

<div class="grid">
  <a href="/projects/configuration-synchronization/" role="button">Read more</a>
  <a href="https://github.com/fabitosh/dotfiles" role="button" class="secondary">
    {% githubIcon %} fabitosh/dotfiles
  </a>
</div>

---

## chat-analyzer

Instant messagers are not always my friend. I generally prefer exchanging in person, but see the necessity and value of
IMs. At times, I get overwhelmed by the messages I should reply to or want to craft. In order to understand my problem
better (and because it seemed like a cool project), I started looking into my chat data.

<div class="grid">
  <a href="https://github.com/fabitosh/chat-analyzer" role="button" class="secondary">
    {% githubIcon %} fabitosh/chat-analyzer
  </a>
</div>

---
