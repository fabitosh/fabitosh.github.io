---
description: "Projects by Fabio Meier, like automated configuration synchronization across machines."
layout: layout.njk
title: Projects
---

# Projects

## activity-hrv

Two branches of the nervous system influence heart rate variability (HRV): the parasympathetic (need rest) and the sympathetic (ready for activity). Most sports watches analyze HRV overnight, as an indicator of stress levels, upcoming sickness and overtraining. Research aims to analyze the same underlying mechanisms during sports to gauge effort intensity. Compared to sleep, the variation is significantly lower and can change rapidly. This requires adjustments in the signal processing. I attempted to replicate a pipeline for this in-activity analysis. It uses [DFA-α1](https://doi.org/10.3389/fphys.2020.550572), a measure of how the time between heartbeats fluctuates. Some papers suggest it can be used to identify the ventilatory thresholds VT1 and VT2.

{% links %}
- [hrv.fabio.earth](https://hrv.fabio.earth)
- [{% githubIcon %} fabitosh/activity-hrv](https://github.com/fabitosh/activity-hrv)
{% endlinks %}

## flatarmac

Sweet-spot running, as in the [Norwegian Singles Method](https://www.goodreads.com/book/show/244528014), works best when running to pace on even ground. Living in a hilly area, I was looking for such sections. flatarmac finds flat, uninterrupted loops and stretches. Everything that slows down or breaks the rhythm is penalized: gradient, surface, traffic, stairs and stops. Each suggested route comes with a GPX download, though so far I mostly use the suggestions as inspiration.

{% links %}
- [{% githubIcon %} fabitosh/flatarmac](https://github.com/fabitosh/flatarmac)
{% endlinks %}

## tailcloak

I got tired of manually toggling Tailscale when working from the library and later back at home. This small macOS background daemon adjusts Tailscale whenever I join a trusted or untrusted network. On public Wi-Fi, it routes my traffic through my own exit node, so it stays encrypted past the potentially unsafe local network.

{% links %}
- [crates.io](https://crates.io/crates/tailcloak)
- [{% githubIcon %} fabitosh/tailcloak](https://github.com/fabitosh/tailcloak)
{% endlinks %}

## Configuration Synchronization

Ever spent hours setting up a new machine, trying to remember all your tools and tweaks? Yeah, me too.

This project gets me from "fresh install" to "feeling at home" in minutes.

What's automated and synchronised:

- Dotfiles and configs (`.zshrc`, `.gitconfig`, etc.)
- Terminal packages
- GUI applications

One command sets up and updates all three of my operating systems.

{% links %}
- [Read more](/projects/configuration-synchronization/)
- [{% githubIcon %} fabitosh/dotfiles](https://github.com/fabitosh/dotfiles)
{% endlinks %}

## chat-analyzer

Instant messagers are not always my friend. I generally prefer exchanging in person, but see the necessity and value of IMs. At times, I get overwhelmed by the messages I should reply to or want to craft. In order to understand my problem better (and because it seemed like a cool project), I started looking into my chat data.

{% links %}
- [{% githubIcon %} fabitosh/chat-analyzer](https://github.com/fabitosh/chat-analyzer)
{% endlinks %}
