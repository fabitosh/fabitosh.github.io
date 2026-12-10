---
description: "Why upgrade beyond an entry-level espresso machine? Temperature control, pressure and flow profiling, pumping mechanisms, and the machines on my radar."
btime: 2026-12-10
layout: note.njk
mtime: null
permalink: notes/{{ page.fileSlug }}/index.html
status: completed
tags:
  - kitchen
  - tech
title: "A Smart Coffee Machine for a Dumb Barista?"
---

I have been rocking a [Sage Bambino Plus](https://www.sageappliances.com/eu/en/products/espresso/bes500.html) since 2023. Before that, I owned and enjoyed the manual process using a [ROK Espresso GC](https://www.rok.coffee/espressogc). Apparently my new coffee grinder "surpasses" my coffee machine. As in, my machine is supposedly the limiting factor for 🌟 even better 🌈 coffee. Well, at least assuming I am a flawless barista. In [Coffee](/notes/coffee/), which I wrote a few years ago, my take on the coffee machine was quite a straightforward one. Which nuances exist?

Why would I need a different coffee machine beyond the Bambino?

## Temperature Control
The Bambino has a non-adjustable target temperature of 93 °C. More extreme roasts (dark, light) benefit from other temperature ranges. Light roasts often get pulled at 94–97 °C. Dark roasts might benefit from 88–92 °C to tame bitterness.

Generally, hotter water extracts soluble compounds more efficiently.

### Can't I compensate for that with my puck?
Grinding finer and pulling a longer shot should also increase the extraction, why not do that instead of increasing the temperature?

It took me a bit to realize the difference. Increased extraction does not mean extracting the same mix of solubles.
We cannot influence the rate at which the _kinds_ of compounds get extracted without adjusting temperature. A different temperature might yield a different ratio of dissolved compounds.
Hotter water especially tends to dissolve specific sugars, aromatic oils, and heavier compounds more rapidly.

I am not sure how coffee grounds are composed, but the following made-up thought experiment seems sensible to me:
One compound (red) starts extracting at 92 °C, the other (grey) from 70 °C on. We apply the same pressure over 30s for all pucks. What coffee will we get?

<figure>
<svg viewBox="0 0 610 422" role="img" aria-label="3 by 3 thought experiment grid comparing coarse, medium, and fine grind settings against 88, 93, and 96 degrees Celsius brew temperatures, showing separated grey and red compound extraction and volume dilution in each cup" style="display:block; width:100%; max-width:610px; margin:0 auto; font-family:inherit">
  <defs>
    <clipPath id="cm-cup-0"><path d="M166 124 H218 V164 Q218 174 208 174 H176 Q166 174 166 164 Z"/></clipPath>
    <clipPath id="cm-cup-1"><path d="M326 124 H378 V164 Q378 174 368 174 H336 Q326 174 326 164 Z"/></clipPath>
    <clipPath id="cm-cup-2"><path d="M486 124 H538 V164 Q538 174 528 174 H496 Q486 174 486 164 Z"/></clipPath>
    <clipPath id="cm-cup-3"><path d="M166 218 H218 V258 Q218 268 208 268 H176 Q166 268 166 258 Z"/></clipPath>
    <clipPath id="cm-cup-4"><path d="M326 218 H378 V258 Q378 268 368 268 H336 Q326 268 326 258 Z"/></clipPath>
    <clipPath id="cm-cup-5"><path d="M486 218 H538 V258 Q538 268 528 268 H496 Q486 268 486 258 Z"/></clipPath>
    <clipPath id="cm-cup-6"><path d="M166 312 H218 V352 Q218 362 208 362 H176 Q166 362 166 352 Z"/></clipPath>
    <clipPath id="cm-cup-7"><path d="M326 312 H378 V352 Q378 362 368 362 H336 Q326 362 326 352 Z"/></clipPath>
    <clipPath id="cm-cup-8"><path d="M486 312 H538 V352 Q538 362 528 362 H496 Q486 362 486 352 Z"/></clipPath>
  </defs>
  <!-- Grid structure -->
  <g stroke="currentColor" stroke-width="1" stroke-opacity="0.14">
    <line x1="112" y1="100" x2="592" y2="100"/>
    <line x1="112" y1="194" x2="592" y2="194"/>
    <line x1="112" y1="382" x2="592" y2="382"/>
    <line x1="272" y1="12" x2="272" y2="382"/>
    <line x1="432" y1="12" x2="432" y2="382"/>
  </g>
  <line x1="104" y1="288" x2="592" y2="288" stroke="#d14334" stroke-width="1.2" stroke-dasharray="4,4" stroke-opacity="0.6"/>
  <text x="98" y="291.5" fill="#d14334" font-size="10" font-weight="bold" text-anchor="end" opacity="0.85">92 °C</text>
  <!-- Column headers and equal-area coffee grounds -->
  <text x="192" y="24" fill="currentColor" font-size="12.5" font-weight="bold" text-anchor="middle">Coarse</text>
  <path d="M164.0 50.0 A12.00 12.00 0 0 0 164.0 74.0 Z" fill="currentColor" fill-opacity="0.78"/>
  <path d="M164.0 50.0 A12.00 12.00 0 0 1 164.0 74.0 Z" fill="#d14334"/>
  <circle cx="164.0" cy="62.0" r="12.00" fill="none" stroke="currentColor" stroke-width="0.9"/>
  <path d="M192.0 50.0 A12.00 12.00 0 0 0 192.0 74.0 Z" fill="currentColor" fill-opacity="0.78"/>
  <path d="M192.0 50.0 A12.00 12.00 0 0 1 192.0 74.0 Z" fill="#d14334"/>
  <circle cx="192.0" cy="62.0" r="12.00" fill="none" stroke="currentColor" stroke-width="0.9"/>
  <path d="M220.0 50.0 A12.00 12.00 0 0 0 220.0 74.0 Z" fill="currentColor" fill-opacity="0.78"/>
  <path d="M220.0 50.0 A12.00 12.00 0 0 1 220.0 74.0 Z" fill="#d14334"/>
  <circle cx="220.0" cy="62.0" r="12.00" fill="none" stroke="currentColor" stroke-width="0.9"/>
  <text x="352" y="24" fill="currentColor" font-size="12.5" font-weight="bold" text-anchor="middle">Medium</text>
  <path d="M330.0 42.7 A9.30 9.30 0 0 0 330.0 61.3 Z" fill="currentColor" fill-opacity="0.78"/>
  <path d="M330.0 42.7 A9.30 9.30 0 0 1 330.0 61.3 Z" fill="#d14334"/>
  <circle cx="330.0" cy="52.0" r="9.30" fill="none" stroke="currentColor" stroke-width="0.9"/>
  <path d="M352.0 42.7 A9.30 9.30 0 0 0 352.0 61.3 Z" fill="currentColor" fill-opacity="0.78"/>
  <path d="M352.0 42.7 A9.30 9.30 0 0 1 352.0 61.3 Z" fill="#d14334"/>
  <circle cx="352.0" cy="52.0" r="9.30" fill="none" stroke="currentColor" stroke-width="0.9"/>
  <path d="M374.0 42.7 A9.30 9.30 0 0 0 374.0 61.3 Z" fill="currentColor" fill-opacity="0.78"/>
  <path d="M374.0 42.7 A9.30 9.30 0 0 1 374.0 61.3 Z" fill="#d14334"/>
  <circle cx="374.0" cy="52.0" r="9.30" fill="none" stroke="currentColor" stroke-width="0.9"/>
  <path d="M341.0 62.7 A9.30 9.30 0 0 0 341.0 81.3 Z" fill="currentColor" fill-opacity="0.78"/>
  <path d="M341.0 62.7 A9.30 9.30 0 0 1 341.0 81.3 Z" fill="#d14334"/>
  <circle cx="341.0" cy="72.0" r="9.30" fill="none" stroke="currentColor" stroke-width="0.9"/>
  <path d="M363.0 62.7 A9.30 9.30 0 0 0 363.0 81.3 Z" fill="currentColor" fill-opacity="0.78"/>
  <path d="M363.0 62.7 A9.30 9.30 0 0 1 363.0 81.3 Z" fill="#d14334"/>
  <circle cx="363.0" cy="72.0" r="9.30" fill="none" stroke="currentColor" stroke-width="0.9"/>
  <text x="512" y="24" fill="currentColor" font-size="12.5" font-weight="bold" text-anchor="middle">Fine</text>
  <path d="M485.0 45.7 A7.35 7.35 0 0 0 485.0 60.3 Z" fill="currentColor" fill-opacity="0.78"/>
  <path d="M485.0 45.7 A7.35 7.35 0 0 1 485.0 60.3 Z" fill="#d14334"/>
  <circle cx="485.0" cy="53.0" r="7.35" fill="none" stroke="currentColor" stroke-width="0.9"/>
  <path d="M503.0 45.7 A7.35 7.35 0 0 0 503.0 60.3 Z" fill="currentColor" fill-opacity="0.78"/>
  <path d="M503.0 45.7 A7.35 7.35 0 0 1 503.0 60.3 Z" fill="#d14334"/>
  <circle cx="503.0" cy="53.0" r="7.35" fill="none" stroke="currentColor" stroke-width="0.9"/>
  <path d="M521.0 45.7 A7.35 7.35 0 0 0 521.0 60.3 Z" fill="currentColor" fill-opacity="0.78"/>
  <path d="M521.0 45.7 A7.35 7.35 0 0 1 521.0 60.3 Z" fill="#d14334"/>
  <circle cx="521.0" cy="53.0" r="7.35" fill="none" stroke="currentColor" stroke-width="0.9"/>
  <path d="M539.0 45.7 A7.35 7.35 0 0 0 539.0 60.3 Z" fill="currentColor" fill-opacity="0.78"/>
  <path d="M539.0 45.7 A7.35 7.35 0 0 1 539.0 60.3 Z" fill="#d14334"/>
  <circle cx="539.0" cy="53.0" r="7.35" fill="none" stroke="currentColor" stroke-width="0.9"/>
  <path d="M485.0 63.7 A7.35 7.35 0 0 0 485.0 78.3 Z" fill="currentColor" fill-opacity="0.78"/>
  <path d="M485.0 63.7 A7.35 7.35 0 0 1 485.0 78.3 Z" fill="#d14334"/>
  <circle cx="485.0" cy="71.0" r="7.35" fill="none" stroke="currentColor" stroke-width="0.9"/>
  <path d="M503.0 63.7 A7.35 7.35 0 0 0 503.0 78.3 Z" fill="currentColor" fill-opacity="0.78"/>
  <path d="M503.0 63.7 A7.35 7.35 0 0 1 503.0 78.3 Z" fill="#d14334"/>
  <circle cx="503.0" cy="71.0" r="7.35" fill="none" stroke="currentColor" stroke-width="0.9"/>
  <path d="M521.0 63.7 A7.35 7.35 0 0 0 521.0 78.3 Z" fill="currentColor" fill-opacity="0.78"/>
  <path d="M521.0 63.7 A7.35 7.35 0 0 1 521.0 78.3 Z" fill="#d14334"/>
  <circle cx="521.0" cy="71.0" r="7.35" fill="none" stroke="currentColor" stroke-width="0.9"/>
  <path d="M539.0 63.7 A7.35 7.35 0 0 0 539.0 78.3 Z" fill="currentColor" fill-opacity="0.78"/>
  <path d="M539.0 63.7 A7.35 7.35 0 0 1 539.0 78.3 Z" fill="#d14334"/>
  <circle cx="539.0" cy="71.0" r="7.35" fill="none" stroke="currentColor" stroke-width="0.9"/>
  <!-- Temperature row labels -->
  <text x="16" y="241" fill="currentColor" font-size="12" text-anchor="middle" transform="rotate(-90 16 241)">Brew temperature</text>
  <text x="98" y="152" fill="currentColor" font-size="12.5" font-weight="bold" text-anchor="end">96 °C</text>
  <text x="98" y="246" fill="currentColor" font-size="12.5" font-weight="bold" text-anchor="end">93 °C</text>
  <text x="98" y="340" fill="currentColor" font-size="12.5" font-weight="bold" text-anchor="end">88 °C</text>
  <!-- Resulting cups -->
  <g clip-path="url(#cm-cup-0)">
    <rect x="166" y="131" width="26" height="43" fill="currentColor" fill-opacity="0.30"/>
    <rect x="192" y="131" width="26" height="43" fill="#d14334" fill-opacity="0.32"/>
    <line x1="192" y1="131" x2="192" y2="174" stroke="currentColor" stroke-width="0.8" stroke-dasharray="2,2" stroke-opacity="0.35"/>
    <line x1="166" y1="131" x2="218" y2="131" stroke="currentColor" stroke-width="0.9" stroke-opacity="0.4"/>
  </g>
  <path d="M166 124 V164 Q166 174 176 174 H208 Q218 174 218 164 V124" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round"/>
  <path d="M218 133 C231 133, 231 155, 218 155" fill="none" stroke="currentColor" stroke-width="1.5"/>
  <line x1="161" y1="178" x2="223" y2="178" stroke="currentColor" stroke-width="1.2" stroke-opacity="0.45" stroke-linecap="round"/>
  <g clip-path="url(#cm-cup-1)">
    <rect x="326" y="144" width="26" height="30" fill="currentColor" fill-opacity="0.60"/>
    <rect x="352" y="144" width="26" height="30" fill="#d14334" fill-opacity="0.64"/>
    <line x1="352" y1="144" x2="352" y2="174" stroke="currentColor" stroke-width="0.8" stroke-dasharray="2,2" stroke-opacity="0.35"/>
    <line x1="326" y1="144" x2="378" y2="144" stroke="currentColor" stroke-width="0.9" stroke-opacity="0.4"/>
  </g>
  <path d="M326 124 V164 Q326 174 336 174 H368 Q378 174 378 164 V124" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round"/>
  <path d="M378 133 C391 133, 391 155, 378 155" fill="none" stroke="currentColor" stroke-width="1.5"/>
  <line x1="321" y1="178" x2="383" y2="178" stroke="currentColor" stroke-width="1.2" stroke-opacity="0.45" stroke-linecap="round"/>
  <g clip-path="url(#cm-cup-2)">
    <rect x="486" y="155" width="26" height="19" fill="currentColor" fill-opacity="0.90"/>
    <rect x="512" y="155" width="26" height="19" fill="#d14334" fill-opacity="0.92"/>
    <line x1="512" y1="155" x2="512" y2="174" stroke="currentColor" stroke-width="0.8" stroke-dasharray="2,2" stroke-opacity="0.35"/>
    <line x1="486" y1="155" x2="538" y2="155" stroke="currentColor" stroke-width="0.9" stroke-opacity="0.4"/>
  </g>
  <path d="M486 124 V164 Q486 174 496 174 H528 Q538 174 538 164 V124" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round"/>
  <path d="M538 133 C551 133, 551 155, 538 155" fill="none" stroke="currentColor" stroke-width="1.5"/>
  <line x1="481" y1="178" x2="543" y2="178" stroke="currentColor" stroke-width="1.2" stroke-opacity="0.45" stroke-linecap="round"/>
  <g clip-path="url(#cm-cup-3)">
    <rect x="166" y="225" width="26" height="43" fill="currentColor" fill-opacity="0.24"/>
    <rect x="192" y="225" width="26" height="43" fill="#d14334" fill-opacity="0.16"/>
    <line x1="192" y1="225" x2="192" y2="268" stroke="currentColor" stroke-width="0.8" stroke-dasharray="2,2" stroke-opacity="0.35"/>
    <line x1="166" y1="225" x2="218" y2="225" stroke="currentColor" stroke-width="0.9" stroke-opacity="0.4"/>
  </g>
  <path d="M166 218 V258 Q166 268 176 268 H208 Q218 268 218 258 V218" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round"/>
  <path d="M218 227 C231 227, 231 249, 218 249" fill="none" stroke="currentColor" stroke-width="1.5"/>
  <line x1="161" y1="272" x2="223" y2="272" stroke="currentColor" stroke-width="1.2" stroke-opacity="0.45" stroke-linecap="round"/>
  <g clip-path="url(#cm-cup-4)">
    <rect x="326" y="238" width="26" height="30" fill="currentColor" fill-opacity="0.50"/>
    <rect x="352" y="238" width="26" height="30" fill="#d14334" fill-opacity="0.38"/>
    <line x1="352" y1="238" x2="352" y2="268" stroke="currentColor" stroke-width="0.8" stroke-dasharray="2,2" stroke-opacity="0.35"/>
    <line x1="326" y1="238" x2="378" y2="238" stroke="currentColor" stroke-width="0.9" stroke-opacity="0.4"/>
  </g>
  <path d="M326 218 V258 Q326 268 336 268 H368 Q378 268 378 258 V218" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round"/>
  <path d="M378 227 C391 227, 391 249, 378 249" fill="none" stroke="currentColor" stroke-width="1.5"/>
  <line x1="321" y1="272" x2="383" y2="272" stroke="currentColor" stroke-width="1.2" stroke-opacity="0.45" stroke-linecap="round"/>
  <g clip-path="url(#cm-cup-5)">
    <rect x="486" y="249" width="26" height="19" fill="currentColor" fill-opacity="0.80"/>
    <rect x="512" y="249" width="26" height="19" fill="#d14334" fill-opacity="0.65"/>
    <line x1="512" y1="249" x2="512" y2="268" stroke="currentColor" stroke-width="0.8" stroke-dasharray="2,2" stroke-opacity="0.35"/>
    <line x1="486" y1="249" x2="538" y2="249" stroke="currentColor" stroke-width="0.9" stroke-opacity="0.4"/>
  </g>
  <path d="M486 218 V258 Q486 268 496 268 H528 Q538 268 538 258 V218" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round"/>
  <path d="M538 227 C551 227, 551 249, 538 249" fill="none" stroke="currentColor" stroke-width="1.5"/>
  <line x1="481" y1="272" x2="543" y2="272" stroke="currentColor" stroke-width="1.2" stroke-opacity="0.45" stroke-linecap="round"/>
  <g clip-path="url(#cm-cup-6)">
    <rect x="166" y="319" width="26" height="43" fill="currentColor" fill-opacity="0.18"/>
    <line x1="192" y1="319" x2="192" y2="362" stroke="currentColor" stroke-width="0.8" stroke-dasharray="2,2" stroke-opacity="0.35"/>
    <line x1="166" y1="319" x2="218" y2="319" stroke="currentColor" stroke-width="0.9" stroke-opacity="0.4"/>
  </g>
  <path d="M166 312 V352 Q166 362 176 362 H208 Q218 362 218 352 V312" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round"/>
  <path d="M218 321 C231 321, 231 343, 218 343" fill="none" stroke="currentColor" stroke-width="1.5"/>
  <line x1="161" y1="366" x2="223" y2="366" stroke="currentColor" stroke-width="1.2" stroke-opacity="0.45" stroke-linecap="round"/>
  <g clip-path="url(#cm-cup-7)">
    <rect x="326" y="332" width="26" height="30" fill="currentColor" fill-opacity="0.42"/>
    <line x1="352" y1="332" x2="352" y2="362" stroke="currentColor" stroke-width="0.8" stroke-dasharray="2,2" stroke-opacity="0.35"/>
    <line x1="326" y1="332" x2="378" y2="332" stroke="currentColor" stroke-width="0.9" stroke-opacity="0.4"/>
  </g>
  <path d="M326 312 V352 Q326 362 336 362 H368 Q378 362 378 352 V312" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round"/>
  <path d="M378 321 C391 321, 391 343, 378 343" fill="none" stroke="currentColor" stroke-width="1.5"/>
  <line x1="321" y1="366" x2="383" y2="366" stroke="currentColor" stroke-width="1.2" stroke-opacity="0.45" stroke-linecap="round"/>
  <g clip-path="url(#cm-cup-8)">
    <rect x="486" y="343" width="26" height="19" fill="currentColor" fill-opacity="0.72"/>
    <line x1="512" y1="343" x2="512" y2="362" stroke="currentColor" stroke-width="0.8" stroke-dasharray="2,2" stroke-opacity="0.35"/>
    <line x1="486" y1="343" x2="538" y2="343" stroke="currentColor" stroke-width="0.9" stroke-opacity="0.4"/>
  </g>
  <path d="M486 312 V352 Q486 362 496 362 H528 Q538 362 538 352 V312" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round"/>
  <path d="M538 321 C551 321, 551 343, 538 343" fill="none" stroke="currentColor" stroke-width="1.5"/>
  <line x1="481" y1="366" x2="543" y2="366" stroke="currentColor" stroke-width="1.2" stroke-opacity="0.45" stroke-linecap="round"/>
  <!-- Legend -->
  <g font-size="11" fill="currentColor">
    <rect x="62" y="398" width="12" height="12" rx="2" fill="currentColor" fill-opacity="0.7"/>
    <text x="79" y="408">Grey compound (&gt;70 °C)</text>
    <rect x="226" y="398" width="12" height="12" rx="2" fill="#d14334"/>
    <text x="243" y="408">Red compound (&gt;92 °C)</text>
    <text x="390" y="408" opacity="0.75">Fill = volume,   Opacity = concentration</text>
  </g>
</svg>
</figure>

Ultimately, temperature adds an advanced way to fine-tune the flavor profile. Theoretically. I'm not sure whether my current taste profile and workflow would be able to unlock that potential. But I finally got to understand the argument for being able to tweak the temperature.

Additionally, there comes a point where the coffee grounds are so fine it's hard to prep a puck without introducing channeling.

## Please save my shot

My next machine should be able to "save" imperfectly ground shots. If I ground too coarse, a regular pressure profile will result in a high mass flow through the loose puck, finishing the espresso in e.g. 15s. My next machine should avoid that. It should identify at the beginning of the shot that water flows too quickly, then react and allow for more contact time of the water with the puck.

Even with a well-calibrated coffee grind, the puck tends to start disintegrating throughout the shot. Reducing the pressure towards the end of the shot balances the effect out and reduces the channeling risk.

With the argument made on why we want to go beyond a flat pressure, how can we achieve it?

### What is a Controller?
Coffee nerds have likely heard of a PID controller. In the coffee world they are mostly associated with temperature control. The PID parametrization determines how the heating element should behave when the brew head is off the target temperature. Say, if I want 93 °C but currently measure 40 °C, it makes sense to go full throttle. If we measure 92 °C, we heat more cautiously. There is more nuance to that; if you are curious, watch [Brian Douglas's brief introduction to PID control](https://www.youtube.com/watch?v=UR0hOmjaHp0). For our purpose here, you don't need the depth of it. Generalized, a control loop has:

- a target variable
- a proxy for the current state: a thermocouple in the brew head, a pressure sensor in the brew head, a flowmeter
- an actuator that can influence our state

Below you find the control loops for three different target variables in the brew head.
<figure>
<svg viewBox="0 0 610 235" role="img" aria-label="Closed control loop showing target variable, controller, actuator, brew head, and feedback sensor with coffee machine examples" style="display:block; width:100%; max-width:610px; margin:0 auto; font-family:inherit">
  <defs>
    <marker id="cm-arr-loop" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="6.5" markerHeight="6.5" orient="auto">
      <path d="M0 0 L10 5 L0 10 z" fill="currentColor"/>
    </marker>
  </defs>
  <!-- Forward boxes -->
  <g fill="none" stroke="currentColor" stroke-width="1.4">
    <rect x="10" y="30" width="112" height="76" rx="8"/>
    <circle cx="158" cy="68" r="10"/>
    <rect x="194" y="40" width="100" height="56" rx="8" fill="currentColor" fill-opacity="0.06" style="stroke: var(--pico-primary, currentColor)"/>
    <rect x="320" y="30" width="122" height="76" rx="8"/>
    <rect x="468" y="40" width="132" height="56" rx="8" fill="currentColor" fill-opacity="0.06"/>
    <!-- Sensor box -->
    <rect x="242" y="142" width="200" height="76" rx="8"/>
  </g>
  <!-- Connecting arrows -->
  <g fill="none" stroke="currentColor" stroke-width="1.4" marker-end="url(#cm-arr-loop)">
    <path d="M122 68 H146"/>
    <path d="M168 68 H192"/>
    <path d="M294 68 H318"/>
    <path d="M442 68 H466"/>
    <path d="M534 96 V180 H444"/>
    <path d="M242 180 H158 V80"/>
  </g>
  <!-- Summing signs -->
  <g fill="currentColor" font-size="11" font-weight="bold" text-anchor="middle">
    <text x="140" y="62">+</text>
    <text x="169" y="92">−</text>
  </g>
  <!-- Box labels -->
  <g fill="currentColor" text-anchor="middle">
    <text x="66" y="49" font-size="13" font-weight="bold">Target State</text>
    <text x="66" y="67" font-size="11" opacity="0.8">93 °C</text>
    <text x="66" y="82" font-size="11" opacity="0.8">9 bar</text>
    <text x="66" y="97" font-size="11" opacity="0.8">1 mL/s</text>
    <text x="244" y="64" font-size="13" font-weight="bold" style="fill: var(--pico-primary, currentColor)">Controller</text>
    <text x="244" y="81" font-size="11" opacity="0.75">e.g. PID</text>
    <text x="381" y="49" font-size="13" font-weight="bold">Actuator</text>
    <text x="381" y="67" font-size="11" opacity="0.8">Thermoblock</text>
    <text x="381" y="82" font-size="11" opacity="0.8">Pump</text>
    <text x="381" y="97" font-size="11" opacity="0.8">Pump</text>
    <text x="534" y="64" font-size="13" font-weight="bold">Brew head</text>
    <text x="534" y="81" font-size="11" opacity="0.75">water + puck</text>
    <text x="342" y="161" font-size="13" font-weight="bold">Sensor</text>
    <text x="342" y="179" font-size="11" opacity="0.8">Thermocouple</text>
    <text x="342" y="194" font-size="11" opacity="0.8">Pressure sensor</text>
    <text x="342" y="209" font-size="11" opacity="0.8">Flowmeter</text>
  </g>
  <!-- Feedback label -->
  <text x="150" y="140" fill="currentColor" font-size="10.5" opacity="0.7" text-anchor="end">measured</text>
  <text x="150" y="153" fill="currentColor" font-size="10.5" opacity="0.7" text-anchor="end">state</text>
</svg>
</figure>

Let's look into the two prevalent modes in "smart" (well, digitalized?) coffee brewing.

> [!note]
> We are not properly addressing the coupling of pressure and flow here in an attempt to not explode the article. We have a non-steady (changes over time), open (inflows and outflows) system in the brew head. The machine can only control one at a time: either flow or pressure. 

#### Pressure Control
Here we define which pressure we want to have in our brew head.

I see the main uses for:
- reduced maximum pressure: instead of 9 bar, pull shots at e.g. 7 bar. This allows for coarser grind settings and less risk of channeling.
- a declining pressure profile: decrease pressure as the coffee puck disintegrates.

If we misjudge the grind setting, pressure control won't fix that.

<figure>
<svg viewBox="0 0 610 265" role="img" aria-label="Brew head pressure over time comparing flat 9 bar, flat 7 bar, and a declining 9 to 7 bar profile" style="display:block; width:100%; max-width:610px; margin:0 auto; font-family:inherit">
  <!-- Legend -->
  <g font-size="11.5" fill="currentColor">
    <line x1="95" y1="16" x2="123" y2="16" stroke="currentColor" stroke-width="2" stroke-opacity="0.5"/>
    <text x="130" y="20">Flat 9 bar</text>
    <line x1="228" y1="16" x2="256" y2="16" stroke="currentColor" stroke-width="2" stroke-dasharray="6,4"/>
    <text x="263" y="20">Flat 7 bar</text>
    <line x1="362" y1="16" x2="390" y2="16" stroke-width="2.5" style="stroke: var(--pico-primary, currentColor)"/>
    <text x="397" y="20" font-weight="bold" style="fill: var(--pico-primary, currentColor)">Declining 9 → 7 bar</text>
  </g>
  <!-- Gridlines -->
  <g stroke="currentColor" stroke-width="1" stroke-opacity="0.14">
    <line x1="70" y1="58" x2="550" y2="58"/>
    <line x1="70" y1="94" x2="550" y2="94"/>
    <line x1="70" y1="112" x2="550" y2="112"/>
    <line x1="70" y1="166" x2="550" y2="166"/>
  </g>
  <!-- Axes -->
  <g stroke="currentColor" stroke-width="1.3">
    <line x1="70" y1="40" x2="70" y2="220"/>
    <line x1="70" y1="220" x2="558" y2="220"/>
  </g>
  <!-- Curves (x: 70 + 16*t, y: 220 - 18*bar) -->
  <path d="M70 220 C95 215, 110 62, 134 58 L518 58 L550 220" fill="none" stroke="currentColor" stroke-width="2" stroke-opacity="0.5"/>
  <path d="M70 220 C95 216, 110 98, 134 94 L518 94 L550 220" fill="none" stroke="currentColor" stroke-width="2" stroke-dasharray="6,4"/>
  <path d="M70 220 C95 215, 110 62, 134 58 C240 58, 390 88, 518 94 L550 220" fill="none" stroke-width="2.5" style="stroke: var(--pico-primary, currentColor)"/>
  <!-- Y ticks -->
  <g fill="currentColor" font-size="11" opacity="0.75" text-anchor="end">
    <text x="61" y="62">9</text>
    <text x="61" y="98">7</text>
    <text x="61" y="116">6</text>
    <text x="61" y="170">3</text>
    <text x="61" y="224">0</text>
  </g>
  <!-- X ticks -->
  <g fill="currentColor" font-size="11" opacity="0.75" text-anchor="middle">
    <text x="70" y="237">0</text>
    <text x="150" y="237">5</text>
    <text x="230" y="237">10</text>
    <text x="310" y="237">15</text>
    <text x="390" y="237">20</text>
    <text x="470" y="237">25</text>
    <text x="550" y="237">30</text>
  </g>
  <!-- Axis labels -->
  <text x="310" y="257" fill="currentColor" font-size="12" text-anchor="middle">Time (s)</text>
  <text x="20" y="130" fill="currentColor" font-size="12" text-anchor="middle" transform="rotate(-90 20 130)">Pressure at brew head (bar)</text>
</svg>
</figure>

#### Flow Control
Now it gets interesting. Instead of aiming for a pressure, we aim to have the same coffee flow per shot. To give a simplified idea of how that is determined:
- 18g coffee, 2.2 ratio -> 40g espresso
- 30s shot time -> target 1.33 g/s
- target an average 1.33 mL/s water flow at the pump.<sup id="fnref-1"><a href="#fn-1">1</a></sup>

We get a new bag of beans and grind our first shot too coarse. The machine will ramp up the pressure and realize it flows faster than the 1.33 mL/s. The feedback to the pump is to reduce the incoming flow of water. How much depends on how bad our grind setting is as well as our controller configuration. The resulting pressure in the brew head will then be lower, resulting in a longer contact time of water and coffee.

This won't make the perfect cup, but it will taste better than the one where we stubbornly keep the pressure high. It's still important to monitor the resulting pressure and adjust the grind setting for the next shot.

To run flow control, the machine needs to measure flow somewhere—so why not just use a scale under the cup?

#### Connected Coffee Scale
Measuring the flow in the coffee cup is quite straightforward. We take one of the many Bluetooth scales and derive the weight over time $\frac{\Delta m}{\Delta t}$. I would expect this feedback to be too slow though. With my Bambino it takes over 10s between the pump starting and the first coffee drip landing in my cup. We need to measure earlier in the chain.

<figure>
<svg viewBox="0 0 610 175" role="img" aria-label="Flow path from pump through brew head and puck to coffee cup on a scale, with a delayed feedback loop from scale back to pump" style="display:block; width:100%; max-width:610px; margin:0 auto; font-family:inherit">
  <defs>
    <marker id="cm-arr-scale" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="6.5" markerHeight="6.5" orient="auto">
      <path d="M0 0 L10 5 L0 10 z" fill="currentColor"/>
    </marker>
    <marker id="cm-arr-scale-accent" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="6.5" markerHeight="6.5" orient="auto">
      <path d="M0 0 L10 5 L0 10 z" style="fill: var(--pico-primary, currentColor)"/>
    </marker>
  </defs>
  <!-- Boxes -->
  <g fill="none" stroke="currentColor" stroke-width="1.4">
    <rect x="10" y="20" width="128" height="62" rx="8" fill="currentColor" fill-opacity="0.06" style="stroke: var(--pico-primary, currentColor)"/>
    <rect x="172" y="26" width="106" height="50" rx="8"/>
    <rect x="312" y="26" width="84" height="50" rx="8"/>
    <rect x="430" y="20" width="170" height="62" rx="8" fill="currentColor" fill-opacity="0.06" style="stroke: var(--pico-primary, currentColor)"/>
  </g>
  <!-- Forward arrows -->
  <g fill="none" stroke="currentColor" stroke-width="1.4" marker-end="url(#cm-arr-scale)">
    <path d="M138 51 H170"/>
    <path d="M278 51 H310"/>
    <path d="M396 51 H428"/>
  </g>
  <!-- Delayed feedback loop -->
  <path d="M515 82 V134 H74 V84" fill="none" stroke-width="1.6" stroke-dasharray="5,4" marker-end="url(#cm-arr-scale-accent)" style="stroke: var(--pico-primary, currentColor)"/>
  <!-- Labels -->
  <g fill="currentColor" text-anchor="middle">
    <text x="74" y="47" font-size="13" font-weight="bold">Pump</text>
    <text x="74" y="65" font-size="11" style="fill: var(--pico-primary, currentColor)">flow control</text>
    <text x="225" y="55" font-size="13" font-weight="bold">Brew head</text>
    <text x="354" y="55" font-size="13" font-weight="bold">Puck</text>
    <text x="515" y="47" font-size="13" font-weight="bold">Coffee cup</text>
    <text x="515" y="65" font-size="11" style="fill: var(--pico-primary, currentColor)">scale measures Δm / Δt</text>
    <text x="295" y="156" font-size="11.5" style="fill: var(--pico-primary, currentColor)">Delayed feedback (~10 s lag before the first drip)</text>
  </g>
</svg>
</figure>

> [!note]
> Brew-by-weight is a term that also often pops up in this broader context. With the Bambino I can have a shot run for a certain amount of time (say 30s) and have the pump turn off after. Brew-by-weight uses the measured weight in the coffee cup as a trigger. This is where the Bluetooth scale can come in handy. Some machines already have an integrated scale, too.

### Pumping mechanisms

<figure>
<svg viewBox="0 0 610 190" role="img" aria-label="Generic espresso pressurization chain: black box mechanism feeding brew head, puck, and coffee cup" style="display:block; width:100%; max-width:610px; margin:0 auto; font-family:inherit">
  <defs>
    <marker id="cm-arr-basis" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="6.5" markerHeight="6.5" orient="auto">
      <path d="M0 0 L10 5 L0 10 z" fill="currentColor"/>
    </marker>
  </defs>
  <!-- Black box -->
  <rect x="10" y="16" width="336" height="156" rx="8" fill="currentColor" fill-opacity="0.06" stroke="currentColor" stroke-width="1.5" stroke-dasharray="6,4"/>
  <g fill="currentColor" text-anchor="middle">
    <text x="178" y="90" font-size="28" font-weight="bold" opacity="0.3">?</text>
    <text x="178" y="116" font-size="14" font-weight="bold">Pumping mechanism</text>
  </g>
  <!-- Downstream chain -->
  <g fill="none" stroke="currentColor" stroke-width="1.4">
    <rect x="370" y="66" width="74" height="56" rx="6"/>
    <rect x="464" y="66" width="54" height="56" rx="6"/>
    <rect x="538" y="66" width="62" height="56" rx="6"/>
  </g>
  <g fill="none" stroke="currentColor" stroke-width="1.4" marker-end="url(#cm-arr-basis)">
    <path d="M346 94 H368"/>
    <path d="M444 94 H462"/>
    <path d="M518 94 H536"/>
  </g>
  <g fill="currentColor" font-size="12" font-weight="bold" text-anchor="middle">
    <text x="407" y="90">Brew</text>
    <text x="407" y="106">head</text>
    <text x="491" y="98">Puck</text>
    <text x="569" y="90">Coffee</text>
    <text x="569" y="106">cup</text>
  </g>
</svg>
</figure>

Which mechanisms exist to pressurize our hot water into the brew head?

#### Vibration Pump

<figure>
<svg viewBox="0 0 610 190" role="img" aria-label="Vibration pump schematic with AC electromagnetic coil, oscillating piston, inlet and outlet one-way check valves, and 9 bar overpressure valve feeding the brew head, puck, and coffee cup" style="display:block; width:100%; max-width:610px; margin:0 auto; font-family:inherit">
  <defs>
    <marker id="cm-arr-vib" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="6.5" markerHeight="6.5" orient="auto">
      <path d="M0 0 L10 5 L0 10 z" fill="currentColor"/>
    </marker>
  </defs>
  <!-- Mechanism frame -->
  <rect x="10" y="16" width="336" height="156" rx="8" fill="none" stroke="currentColor" stroke-width="1.4"/>
  <text x="22" y="34" fill="currentColor" font-size="11.5" font-weight="bold" opacity="0.75">Vibration pump + OPV</text>
  <!-- Inlet -->
  <path d="M22 94 H60" fill="none" stroke="currentColor" stroke-width="1.5" marker-end="url(#cm-arr-vib)"/>
  <text x="40" y="84" fill="currentColor" font-size="10.5" opacity="0.75" text-anchor="middle">Tank</text>
  <!-- Solenoid coil blocks -->
  <g fill="currentColor" fill-opacity="0.12" stroke="currentColor" stroke-width="1.2">
    <rect x="86" y="66" width="76" height="14" rx="2"/>
    <rect x="86" y="108" width="76" height="14" rx="2"/>
  </g>
  <text x="124" y="59" fill="currentColor" font-size="10.5" opacity="0.75" text-anchor="middle">AC coil (50/60 Hz)</text>
  <!-- Pump barrel -->
  <rect x="62" y="82" width="132" height="24" rx="3" fill="none" stroke="currentColor" stroke-width="1.4"/>
  <!-- Inlet one-way check valve (ISO V-seat opening right + ball) -->
  <path d="M77 86 L69 94 L77 102" fill="none" stroke="currentColor" stroke-width="1.2"/>
  <circle cx="76" cy="94" r="3.5" fill="currentColor" fill-opacity="0.55" stroke="currentColor" stroke-width="1"/>
  <!-- Piston + return spring -->
  <rect x="92" y="85" width="38" height="18" rx="2" fill="currentColor" fill-opacity="0.35" stroke="currentColor" stroke-width="1.2"/>
  <path d="M130 94 L136 88 L142 100 L148 88 L154 100 L160 88 L166 94" fill="none" stroke="currentColor" stroke-width="1.2"/>
  <!-- Outlet one-way check valve (ISO V-seat opening right + ball) -->
  <path d="M184 86 L176 94 L184 102" fill="none" stroke="currentColor" stroke-width="1.2"/>
  <circle cx="183" cy="94" r="3.5" fill="currentColor" fill-opacity="0.55" stroke="currentColor" stroke-width="1"/>
  <!-- Check valve callout -->
  <path d="M183 82 L196 63 H204" fill="none" stroke="currentColor" stroke-width="1" stroke-opacity="0.6"/>
  <text x="208" y="61" fill="currentColor" font-size="10" opacity="0.8">one-way</text>
  <text x="208" y="73" fill="currentColor" font-size="10" opacity="0.8">check valves</text>
  <text x="124" y="138" fill="currentColor" font-size="10.5" opacity="0.75" text-anchor="middle">⇄ oscillating piston</text>
  <!-- Outlet line + OPV branch -->
  <path d="M194 94 H346" fill="none" stroke="currentColor" stroke-width="1.5"/>
  <circle cx="264" cy="94" r="2.5" fill="currentColor"/>
  <path d="M264 94 V114" fill="none" stroke-width="1.5" style="stroke: var(--pico-primary, currentColor)"/>
  <rect x="224" y="114" width="80" height="30" rx="5" fill="currentColor" fill-opacity="0.08" stroke-width="1.4" style="stroke: var(--pico-primary, currentColor)"/>
  <text x="264" y="133" font-size="11" font-weight="bold" text-anchor="middle" style="fill: var(--pico-primary, currentColor)">OPV (9 bar)</text>
  <text x="264" y="160" fill="currentColor" font-size="10" opacity="0.7" text-anchor="middle">excess → tank</text>
  <!-- Downstream chain -->
  <g fill="none" stroke="currentColor" stroke-width="1.4">
    <rect x="370" y="66" width="74" height="56" rx="6"/>
    <rect x="464" y="66" width="54" height="56" rx="6"/>
    <rect x="538" y="66" width="62" height="56" rx="6"/>
  </g>
  <g fill="none" stroke="currentColor" stroke-width="1.4" marker-end="url(#cm-arr-vib)">
    <path d="M346 94 H368"/>
    <path d="M444 94 H462"/>
    <path d="M518 94 H536"/>
  </g>
  <g fill="currentColor" font-size="12" font-weight="bold" text-anchor="middle">
    <text x="407" y="90">Brew</text>
    <text x="407" y="106">head</text>
    <text x="491" y="98">Puck</text>
    <text x="569" y="90">Coffee</text>
    <text x="569" y="106">cup</text>
  </g>
</svg>
</figure>

The cheapest mechanism, prevalent in entry- to mid-level home machines. An AC coil pulls a spring-loaded piston back and forth 50–60 times per second, while two one-way check valves ensure water only moves forward. They close on each return stroke so the pressurized water cannot flow back toward the tank. Because each stroke delivers far less water as back-pressure builds, counting pump cycles does not tell you the flow rate (unlike a gear pump below).
It typically takes a few seconds naturally, or up to ~7–10 s with built-in low-pressure pre-infusion to reach 9 bar.
On its own, the pump is quite dumb and would reach higher pressures, so it is restricted by a passive overpressure valve (OPV) at around 9 bar.

<figure>
<svg viewBox="0 0 610 250" role="img" aria-label="Brew head pressure over time for a vibration pump: ramping up to 9 bar, then staying flat at 9 bar" style="display:block; width:100%; max-width:610px; margin:0 auto; font-family:inherit">
  <!-- Gridlines -->
  <g stroke="currentColor" stroke-width="1" stroke-opacity="0.14">
    <line x1="70" y1="44" x2="550" y2="44"/>
    <line x1="70" y1="98" x2="550" y2="98"/>
    <line x1="70" y1="152" x2="550" y2="152"/>
  </g>
  <!-- 10s marker -->
  <line x1="230" y1="30" x2="230" y2="206" stroke="currentColor" stroke-width="1.2" stroke-dasharray="3,3" stroke-opacity="0.45"/>
  <!-- Axes -->
  <g stroke="currentColor" stroke-width="1.3">
    <line x1="70" y1="26" x2="70" y2="206"/>
    <line x1="70" y1="206" x2="558" y2="206"/>
  </g>
  <!-- Curve (x: 70 + 16*t, y: 206 - 18*bar) -->
  <path d="M70 206 C125 198, 175 60, 230 44 L518 44 L550 206" fill="none" stroke-width="2.5" style="stroke: var(--pico-primary, currentColor)"/>
  <!-- Annotations -->
  <g fill="currentColor" font-size="11.5">
    <text x="182" y="162" text-anchor="middle" opacity="0.8">Gradual ramp</text>
    <text x="182" y="177" text-anchor="middle" opacity="0.65">(~7–10 s)</text>
    <text x="374" y="34" text-anchor="middle" font-weight="bold" style="fill: var(--pico-primary, currentColor)">OPV caps pressure at 9 bar</text>
  </g>
  <!-- Y ticks -->
  <g fill="currentColor" font-size="11" opacity="0.75" text-anchor="end">
    <text x="61" y="48">9</text>
    <text x="61" y="102">6</text>
    <text x="61" y="156">3</text>
    <text x="61" y="210">0</text>
  </g>
  <!-- X ticks -->
  <g fill="currentColor" font-size="11" opacity="0.75" text-anchor="middle">
    <text x="70" y="223">0</text>
    <text x="150" y="223">5</text>
    <text x="230" y="223" font-weight="bold">10</text>
    <text x="310" y="223">15</text>
    <text x="390" y="223">20</text>
    <text x="470" y="223">25</text>
    <text x="550" y="223">30</text>
  </g>
  <!-- Axis labels -->
  <text x="310" y="243" fill="currentColor" font-size="12" text-anchor="middle">Time (s)</text>
  <text x="20" y="116" fill="currentColor" font-size="12" text-anchor="middle" transform="rotate(-90 20 116)">Pressure at brew head (bar)</text>
</svg>
</figure>

This mechanism can work without any control loop at all, relying solely on that fixed mechanical OPV. To my knowledge, the Bambino works that way.

That does not mean vibration pumps are stuck being dumb, though. Two ways exist to bring active pressure (and flow) control to them:
- Modulating the pump directly: A vibration pump runs on AC mains pulses (50/60 Hz). Electronics can chop or skip individual pulses to vary pumping output continuously in real time. Paired with pressure or flow sensors, this enables full profiling on inexpensive hardware.
- Adding a proportional valve: Instead of throttling the pump itself, an electronically actuated valve acts as a variable restriction (or adaptive OPV bypass). On its own, the valve is only an actuator. Paired with a pressure sensor it enables pressure control, and paired with a flowmeter it can throttle down or bleed off water to hold a target flow rate.

The vibration pump comes with a distinct vibrating sound we commonly associate with coffee machines. The concepts introduced below tend to have a calmer noise profile.
#### Biceps Pumps aka Lever Machines

<figure>
<svg viewBox="0 0 610 190" role="img" aria-label="Lever espresso machine schematic showing lever arm, optional spring, piston in water chamber feeding brew head, puck, and coffee cup" style="display:block; width:100%; max-width:610px; margin:0 auto; font-family:inherit">
  <defs>
    <marker id="cm-arr-lev" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="6.5" markerHeight="6.5" orient="auto">
      <path d="M0 0 L10 5 L0 10 z" fill="currentColor"/>
    </marker>
    <marker id="cm-arr-lev-accent" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="6.5" markerHeight="6.5" orient="auto">
      <path d="M0 0 L10 5 L0 10 z" style="fill: var(--pico-primary, currentColor)"/>
    </marker>
  </defs>
  <!-- Mechanism frame -->
  <rect x="10" y="16" width="336" height="156" rx="8" fill="none" stroke="currentColor" stroke-width="1.4"/>
  <text x="22" y="32" fill="currentColor" font-size="11.5" font-weight="bold" opacity="0.75">Lever (direct or preloaded spring)</text>
  <!-- Lever arm & pivot -->
  <line x1="74" y1="47" x2="238" y2="59" stroke="currentColor" stroke-width="3" stroke-linecap="round"/>
  <circle cx="72" cy="47" r="5" fill="currentColor"/>
  <circle cx="238" cy="59" r="3.5" fill="currentColor"/>
  <circle cx="196" cy="56" r="3" fill="currentColor"/>
  <!-- Pull motion arrow -->
  <path d="M62 60 A36 36 0 0 0 82 86" fill="none" stroke-width="1.5" marker-end="url(#cm-arr-lev-accent)" style="stroke: var(--pico-primary, currentColor)"/>
  <text x="58" y="99" font-size="10.5" font-weight="bold" text-anchor="middle" style="fill: var(--pico-primary, currentColor)">Pull lever</text>
  <!-- Piston rod + optional spring -->
  <line x1="196" y1="56" x2="196" y2="108" stroke="currentColor" stroke-width="2"/>
  <path d="M188 64 L204 70 L188 76 L204 82 L188 88 L204 94" fill="none" stroke-width="1.3" stroke-dasharray="3,2" style="stroke: var(--pico-primary, currentColor)"/>
  <text x="242" y="80" font-size="10.5" opacity="0.85" style="fill: var(--pico-primary, currentColor)">Optional</text>
  <text x="242" y="93" font-size="10.5" opacity="0.85" style="fill: var(--pico-primary, currentColor)">spring</text>
  <!-- Chamber & piston -->
  <rect x="160" y="98" width="72" height="58" rx="4" fill="none" stroke="currentColor" stroke-width="1.4"/>
  <rect x="163" y="108" width="66" height="12" rx="2" fill="currentColor" fill-opacity="0.35" stroke="currentColor" stroke-width="1.2"/>
  <rect x="162" y="122" width="68" height="32" fill="currentColor" fill-opacity="0.08"/>
  <path d="M196 125 V148" fill="none" stroke="currentColor" stroke-width="1.5" marker-end="url(#cm-arr-lev)"/>
  <!-- Hot water inlet -->
  <path d="M32 136 H158" fill="none" stroke="currentColor" stroke-width="1.4" marker-end="url(#cm-arr-lev)"/>
  <text x="92" y="128" fill="currentColor" font-size="10.5" opacity="0.75" text-anchor="middle">Hot water</text>
  <!-- Straight horizontal outlet path to brew head -->
  <path d="M232 136 H346" fill="none" stroke="currentColor" stroke-width="1.5"/>
  <!-- Downstream chain aligned horizontally at y=136 -->
  <g fill="none" stroke="currentColor" stroke-width="1.4">
    <rect x="370" y="108" width="74" height="56" rx="6"/>
    <rect x="464" y="108" width="54" height="56" rx="6"/>
    <rect x="538" y="108" width="62" height="56" rx="6"/>
  </g>
  <g fill="none" stroke="currentColor" stroke-width="1.4" marker-end="url(#cm-arr-lev)">
    <path d="M346 136 H368"/>
    <path d="M444 136 H462"/>
    <path d="M518 136 H536"/>
  </g>
  <g fill="currentColor" font-size="12" font-weight="bold" text-anchor="middle">
    <text x="407" y="132">Brew</text>
    <text x="407" y="148">head</text>
    <text x="491" y="140">Puck</text>
    <text x="569" y="132">Coffee</text>
    <text x="569" y="148">cup</text>
  </g>
</svg>
</figure>

Hot water goes into the chamber above the puck. The chamber closes and your pulling of the lever determines the pressure in the brew head. This allows for virtually any pressure profile, though repeating a shot precisely is hard. A pressure gauge on the brew head helps, yet it still relies on your feel and attention.

<figure>
<svg viewBox="0 0 610 165" role="img" aria-label="Control loop remix for a manual lever machine: you are both the controller and the actuator" style="display:block; width:100%; max-width:610px; margin:0 auto; font-family:inherit">
  <defs>
    <marker id="cm-arr-you" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="6.5" markerHeight="6.5" orient="auto">
      <path d="M0 0 L10 5 L0 10 z" fill="currentColor"/>
    </marker>
  </defs>
  <g fill="none" stroke="currentColor" stroke-width="1.4">
    <rect x="10" y="22" width="114" height="58" rx="8"/>
    <rect x="158" y="14" width="214" height="74" rx="8" fill="currentColor" fill-opacity="0.08" style="stroke: var(--pico-primary, currentColor); stroke-width: 1.8"/>
    <rect x="406" y="22" width="194" height="58" rx="8"/>
  </g>
  <g fill="none" stroke="currentColor" stroke-width="1.4" marker-end="url(#cm-arr-you)">
    <path d="M124 51 H156"/>
    <path d="M372 51 H404"/>
    <path d="M503 80 V128 H265 V90" stroke-dasharray="5,4"/>
  </g>
  <g fill="currentColor" text-anchor="middle">
    <text x="67" y="47" font-size="13" font-weight="bold">Target</text>
    <text x="67" y="65" font-size="11" opacity="0.75">tasty shot</text>
    <text x="265" y="45" font-size="16" font-weight="bold" style="fill: var(--pico-primary, currentColor)">Human</text>
    <text x="265" y="65" font-size="11" opacity="0.85">Controller (brain) + Actuator (biceps)</text>
    <text x="503" y="47" font-size="13" font-weight="bold">Lever → Puck</text>
    <text x="503" y="65" font-size="11" opacity="0.75">resistance &amp; flow</text>
    <text x="384" y="149" font-size="11" opacity="0.75">Feedback: arm feel + watching the extraction</text>
  </g>
</svg>
</figure>

<figure>
<img src="/assets/images/coffee-machine-controller-meme.jpg" alt="Look at me. I am the controller now." style="display:block; width:100%; max-width:340px; margin:0 auto; border-radius:8px">
</figure>

Some lever machines have the option to preload a spring. The pulled shot will reach the pressures from the unloaded spring. Naturally, this is a declining pressure profile which goes well with the disintegrating puck across the shot. I would consider this a more adequate pressure profile than a flat 9 bar one.
In essence, this makes shots repeatable from a pressure standpoint. It also simplifies the workflow compared to the manual mode. Instead of carefully pulling throughout the ~30s shot, you pull once and then simply watch. That said, because the spring applies a fixed declining force curve, it still won't save an overly coarse grind—just like pressure control, the piston will simply drop faster.

<figure>
<svg viewBox="0 0 610 250" role="img" aria-label="Brew head pressure over time for a preloaded spring lever machine: low-pressure pre-infusion, sharp peak at 9 bar, then gradual decline as the spring unloads" style="display:block; width:100%; max-width:610px; margin:0 auto; font-family:inherit">
  <!-- Gridlines -->
  <g stroke="currentColor" stroke-width="1" stroke-opacity="0.14">
    <line x1="70" y1="44" x2="550" y2="44"/>
    <line x1="70" y1="98" x2="550" y2="98"/>
    <line x1="70" y1="152" x2="550" y2="152"/>
  </g>
  <!-- Axes -->
  <g stroke="currentColor" stroke-width="1.3">
    <line x1="70" y1="26" x2="70" y2="206"/>
    <line x1="70" y1="206" x2="558" y2="206"/>
  </g>
  <!-- Spring lever curve (x: 70 + 16*t, y: 206 - 18*bar) -->
  <path d="M70 206 Q82 179, 102 179 L150 179 C156 179, 158 50, 168 44 C250 66, 390 120, 518 143 L550 206" fill="none" stroke-width="2.5" style="stroke: var(--pico-primary, currentColor)"/>
  <!-- Annotations -->
  <g fill="currentColor" font-size="11">
    <text x="112" y="168" text-anchor="middle" opacity="0.75">Pre-infusion</text>
    <text x="176" y="34" font-weight="bold" style="fill: var(--pico-primary, currentColor)">Spring released (~9 bar peak)</text>
    <text x="415" y="78" text-anchor="middle" opacity="0.8">Pressure declines as spring extends</text>
  </g>
  <!-- Y ticks -->
  <g fill="currentColor" font-size="11" opacity="0.75" text-anchor="end">
    <text x="61" y="48">9</text>
    <text x="61" y="102">6</text>
    <text x="61" y="156">3</text>
    <text x="61" y="210">0</text>
  </g>
  <!-- X ticks -->
  <g fill="currentColor" font-size="11" opacity="0.75" text-anchor="middle">
    <text x="70" y="223">0</text>
    <text x="150" y="223">5</text>
    <text x="230" y="223">10</text>
    <text x="310" y="223">15</text>
    <text x="390" y="223">20</text>
    <text x="470" y="223">25</text>
    <text x="550" y="223">30</text>
  </g>
  <!-- Axis labels -->
  <text x="310" y="243" fill="currentColor" font-size="12" text-anchor="middle">Time (s)</text>
  <text x="20" y="116" fill="currentColor" font-size="12" text-anchor="middle" transform="rotate(-90 20 116)">Pressure at brew head (bar)</text>
</svg>
</figure>

#### Gear Pumps

<figure>
<svg viewBox="0 0 610 190" role="img" aria-label="Gear pump schematic showing two symmetric meshing gears carrying water around the outer casing walls from inlet to outlet, feeding brew head, puck, and coffee cup" style="display:block; width:100%; max-width:610px; margin:0 auto; font-family:inherit">
  <defs>
    <marker id="cm-arr-gear" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="6.5" markerHeight="6.5" orient="auto">
      <path d="M0 0 L10 5 L0 10 z" fill="currentColor"/>
    </marker>
    <marker id="cm-arr-gear-accent" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="5.5" markerHeight="5.5" orient="auto">
      <path d="M0 0 L10 5 L0 10 z" style="fill: var(--pico-primary, currentColor)"/>
    </marker>
  </defs>
  <!-- Mechanism frame -->
  <rect x="10" y="16" width="336" height="156" rx="8" fill="none" stroke="currentColor" stroke-width="1.4"/>
  <text x="22" y="33" fill="currentColor" font-size="11.5" font-weight="bold" opacity="0.75">Gear pump (positive displacement)</text>
  <!-- Figure-8 casing interior tint + wall outline -->
  <path d="M128 86 L153.2 86 A29 29 0 1 1 202.8 86 L228 86 L228 102 L202.8 102 A29 29 0 1 1 153.2 102 L128 102 Z" fill="currentColor" fill-opacity="0.05" stroke="none"/>
  <path d="M128 86 L153.2 86 A29 29 0 1 1 202.8 86 L228 86 M228 102 L202.8 102 A29 29 0 1 1 153.2 102 L128 102" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linejoin="round"/>
  <!-- Top meshing gear (cx=178, cy=71) -->
  <path d="M195.7 67.6 L203.9 68.3 L203.9 73.7 L195.7 74.4 L192.9 81.1 L198.2 87.4 L194.4 91.2 L188.1 85.9 L181.4 88.7 L180.7 96.9 L175.3 96.9 L174.6 88.7 L167.9 85.9 L161.6 91.2 L157.8 87.4 L163.1 81.1 L160.3 74.4 L152.1 73.7 L152.1 68.3 L160.3 67.6 L163.1 60.9 L157.8 54.6 L161.6 50.8 L167.9 56.1 L174.6 53.3 L175.3 45.1 L180.7 45.1 L181.4 53.3 L188.1 56.1 L194.4 50.8 L198.2 54.6 L192.9 60.9 Z" fill="currentColor" fill-opacity="0.18" stroke="currentColor" stroke-width="1.2" stroke-linejoin="round"/>
  <!-- Bottom meshing gear (cx=178, cy=117) -->
  <path d="M195.6 120.7 L202.9 124.4 L200.9 129.3 L193.0 126.9 L187.9 132.0 L190.3 139.9 L185.4 141.9 L181.7 134.6 L174.3 134.6 L170.6 141.9 L165.7 139.9 L168.1 132.0 L163.0 126.9 L155.1 129.3 L153.1 124.4 L160.4 120.7 L160.4 113.3 L153.1 109.6 L155.1 104.7 L163.0 107.1 L168.1 102.0 L165.7 94.1 L170.6 92.1 L174.3 99.4 L181.7 99.4 L185.4 92.1 L190.3 94.1 L187.9 102.0 L193.0 107.1 L200.9 104.7 L202.9 109.6 L195.6 113.3 Z" fill="currentColor" fill-opacity="0.18" stroke="currentColor" stroke-width="1.2" stroke-linejoin="round"/>
  <!-- Gear shafts -->
  <circle cx="178" cy="71" r="3.5" fill="currentColor"/>
  <circle cx="178" cy="117" r="3.5" fill="currentColor"/>
  <!-- Rotation arrows: top clockwise, bottom counter-clockwise -->
  <path d="M168 67 A11 11 0 0 1 188 67" fill="none" stroke-width="1.4" marker-end="url(#cm-arr-gear-accent)" style="stroke: var(--pico-primary, currentColor)"/>
  <path d="M168 121 A11 11 0 0 0 188 121" fill="none" stroke-width="1.4" marker-end="url(#cm-arr-gear-accent)" style="stroke: var(--pico-primary, currentColor)"/>
  <!-- Inlet -->
  <path d="M24 94 H124" fill="none" stroke="currentColor" stroke-width="1.5" marker-end="url(#cm-arr-gear)"/>
  <text x="72" y="85" fill="currentColor" font-size="10.5" opacity="0.8" text-anchor="middle">Inlet</text>
  <text x="72" y="109" fill="currentColor" font-size="10" opacity="0.65" text-anchor="middle">low P</text>
  <!-- Outlet -->
  <path d="M228 94 H346" fill="none" stroke="currentColor" stroke-width="1.5"/>
  <text x="286" y="85" fill="currentColor" font-size="10.5" opacity="0.8" text-anchor="middle">Outlet</text>
  <text x="286" y="109" fill="currentColor" font-size="10" opacity="0.65" text-anchor="middle">high P</text>
  <text x="286" y="142" font-size="10.5" font-weight="bold" text-anchor="middle" style="fill: var(--pico-primary, currentColor)">rotation speed ∝ flow</text>
  <!-- Downstream chain -->
  <g fill="none" stroke="currentColor" stroke-width="1.4">
    <rect x="370" y="66" width="74" height="56" rx="6"/>
    <rect x="464" y="66" width="54" height="56" rx="6"/>
    <rect x="538" y="66" width="62" height="56" rx="6"/>
  </g>
  <g fill="none" stroke="currentColor" stroke-width="1.4" marker-end="url(#cm-arr-gear)">
    <path d="M346 94 H368"/>
    <path d="M444 94 H462"/>
    <path d="M518 94 H536"/>
  </g>
  <g fill="currentColor" font-size="12" font-weight="bold" text-anchor="middle">
    <text x="407" y="90">Brew</text>
    <text x="407" y="106">head</text>
    <text x="491" y="98">Puck</text>
    <text x="569" y="90">Coffee</text>
    <text x="569" y="106">cup</text>
  </g>
</svg>
</figure>

A gear pump is again closer to the vibration pump. Two interlocking gears trap fixed pockets of water between their teeth and the outer casing, carrying it cleanly from inlet to outlet while the meshing center prevents backflow. Because it is a true positive-displacement mechanism, counting rotations gives a direct proxy for the mass flow into the brew head. By adjusting the motor's speed, we can smoothly dial flow or pressure indirectly.

#### So, how do you pump it up?
I don't know whether there are performance differences between the machines. My hunch from looking at reviews is that they can all get the job done well if engineered properly. My take is:
- vibration pump: the standard, noise we associate with coffee machines.
- lever: allows for a smaller machine design. fun, but less convenient as you do more work. many people enjoy this workflow and actually appreciate the inconvenience. 
- gear pumps: premium experience. reliable, integrated flow sensing proxy due to minimal backflow.

## Observability
The geek in me would love to get all data of how the extraction went. Either with a well done app or with an open API to the machine. Especially when flow control rescues a coarse grind, seeing the resulting pressure curve is how you know to adjust the grinder next time.

## Where the Bambino already excels
Big reasons why I chose the Bambino and what I do not intend on changing:
- I want to be able to have a spontaneous espresso. The Bambino claims to be ready in 3 seconds, though the portafilter isn't preheated yet. With a quick blank shot to warm it up, I'm still drinking within ~3 minutes (a ceiling I want to keep).
- Small footprint. Kitchen space is limited. Within 35cm width and 40cm depth. Smaller preferred. The Bambino Plus is ~19.5 × 32 cm (~36 cm incl. drip tray).
- Latte art is fun. An integrated steam wand is a big plus, but not a strict must. By now more standalone foam solutions exist as well though. I would consider the combination of two machines. But then the coffee machine would for sure need to be on the smaller side.

## Machines on my radar
I include the location of each company as many brands behind it are quite small. With issues, I think it's helpful being close to the main market.

With Steam Wand
- [Odyssey Argos](https://www.odysseyespresso.com/): US-based. Convertible direct / spring lever machine (ships with 6 bar and 8 bar spring options, or runs springless). Compact width (~15 cm, ~43 cm deep), ~5 min heat-up, optional Bluetooth pressure transducer for observability.
- [Zuriga T2](https://zuriga.com/): Swiss-made. Uses a rotary pump paired with a proportional valve. Integrated scale. At ~34 × 39 cm it barely fits my footprint limit. Very pretty and expensive. No open API.
- [Decent Espresso DE1](https://decentespresso.com/): Hong Kong/US-based, established brand and benchmark-setting. Uses dual digitally modulated vibration pumps for real-time pressure, flow, and temperature profiling plus deep telemetry and an open ecosystem. Slightly too deep (~23 × 48 cm) and expensive.

Options without milk steaming
- [Roxy](https://roxy-espresso.com/): Germany-based. Compact footprint, under 2 min heat-up, uses a controlled vibration pump for full pressure and flow profiling.
- [Meticulous Espresso](https://meticuloushome.com/): US-based. Robotic motorized piston (in essence a non-manual lever system) offering full pressure/flow programmability and an integrated scale.
	- Requires refilling water into the open heated chamber for every cup.
	- Involvement and hype from potentially bought influencers make me cautious.

## So, am I upgrading?
Not yet. I enjoy my Bambino coffee and am probably the limiting factor as barista. Each of the machines above has its appeal, but not without drawbacks compared to the Bambino. I'll let it brew a bit longer. 

---

<section class="footnotes" style="font-size: 0.9em; opacity: 0.85;">
<ol>
<li id="fn-1">To make that work effectively in practice, a bit more goes into it (how much water remains absorbed in the puck? How should the average be reached, given there will be a higher flow at the beginning when filling the brew chamber?). The calculation above is just a minimum example to convey the gist. <a href="#fnref-1" aria-label="Back to content">↩</a></li>
</ol>
</section>


