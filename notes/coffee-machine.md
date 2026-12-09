---
tags: 
ctime: 2026-12-09 23:12
mtime: 2026-12-09 23:18
---

## Coffee Machines

I am rocking a Sage Bambino Plus since 2023. Before that, I owned and enjoyed the manual process using a ROK Espresso GC. Apparently my new coffee grinder "surpasses" my coffee machine. As in, my machine is supposedly the limiting aspect to 🌟 even better 🌈 coffee. Well, at least assuming I am a flawless barista. In [[Coffee]], which I created a few years ago, my take on the coffee machine was quite a straightforward one. Which nuances exist?

Why would I need a different coffee machine beyond the Bambino?

### Temperature Control
The Bambino has a non-adjustable target temperature of 93 degrees. More extreme roasts (dark, light) benefit from other temperature ranges.

Hotter water extracts soluble compounds more efficiently.

Light roasts often times get pulled at 94-97 degrees.
Dark roasts might benefit from 88-92 degrees to tame bitterness.

#### Can't I compensate that with my puck?
At higher temperatures more solubles can be extracted from the coffee. Can‘t I do the same by grinding finer and pulling a longer shot?

It took me a bit to realize why that isn‘t the same. Pulling longer at the lower temperature does also extract more, but not of the same solubles.
We cannot influence the rate of which the _kinds_ of compounds get extracted without adjusted temperature. A different temperature might yield a different ratio of solved compounds.
Hotter water tends to dissolve specific sugars, acids, or aromatic oils more rapidly.

Ultimately, temperature adds an advanced way to fine-tune the flavour profile. Theoretically. I'm not sure whether my current taste profile and workflow would be able to unlock that potential. But I finally got to understand the argument for being able to tweak the temperature.

Additionally, there comes a point where the coffee grounds are so fine it's hard to make a puck prep without introducing channeling.

### Please save my shot

My next machine should be able to "save" imperfectly ground shots. If I ground too coarse, the a regular pressure profile will result in a high mass-flow through the lose puck. Finishing the espresso in e.g. 15s. My next machine should avoid that. It should identify at the beginning of the shot, that water passes through quickly or that pressure cannot be build up. Then react and allow for more contact time of the water with the puck. We'll look into the two modes for that just after.

Even with a well calibrated coffee ground, the puck tends to start disintegrating throughout the shot. Reducing the pressure towards the end of the shot balances the effect out and reduces the channeling risk.

With the argument made on why we want a smart coffee machine, how can we achieve this end result?

#### Controls
Coffee nerds have likely heard of a PID controller. In the coffee world they are mostly associated with temperature controls. The PID-parametrization determines how the heating element should behave when it is off the target temperature. Say, if I want 93 degrees, but currently measure 40 degrees it makes sense to go full throttle. If we measure 92 degrees, we heat more cautiously. There is more nuance to that, if you are curious read up on it here (link to cool intro to pid or controllers). For our purpose here, this is sufficient. Generalized a control loop has:

> make the three below into a graph, too.

- a target variable: 93 degrees, 9 bars, 1mL/s
- a proxy for the current state: a thermocouple in the brewhead, a pressure sensor in the brewhead, a flowmeter
- an actuator: the thermoblock, a pump, also the pump

The examples in the plot above lead us to the two prevalent modes in "smart" (well, digitalized?) coffee brewing.

##### Pressure Control
Here we define which pressure we want to have in our brew head.

I see the main uses for:
- reduced maximum pressure: instead of 9 bars, pull shots at e.g. 7 bars. this allows for coarser grind settings and less risk of channeling.
- define a declining pressure profile: decrease pressure with the disintegration of the coffee puck

If we misjudge the grind setting, pressure control wont fix that.

> plot: x: time, y: pressure. y label: pressure brewhead. three samples: flat 9 bar profile, flat 7 bar profile. declining profile from 9 to 7

##### Flow Control
Now it gets interesting. Instead of aiming for a pressure, we aim to have the same coffee flow per shot.
Very roughly: 18g coffee, 2.2 ratio -> 40g espresso, 30s shot time-> average of 1.33g/s -> 1.33mL/s water flow at the pump.

We get a new bag of beans and grind too coarse. The machine will ramp up the pressure and realize it flows faster than the 1.33mL/s. The feedback to the pump is to reduce the incoming flow of water. How much depends on bad our grind setting is as well as our controller configuration. The resulting pressure in the group head will then be lower, resulting in a longer contact time of water and coffee.

This won't make the perfect cup, but it will taste better than the one where we stubbornly keep the pressure high. It's important to observe the resulting pressure and adjust the grind setting still.

Going through those scenarios we can see that flow control goes one level deeper. Measuring water flow is not that straightforward though. There are flow sensors, but they are certainly not standardly installed in coffee machines.

##### Connected Coffee Scale
Measuring the flow in the coffee cup is quite straightforward. We take one of the many bluetooth scales and derive the weight over time $\frac{\delta m}{\delta t}$. I would expect this feedback to be too slow though. With my Bambino it takes over 10s between the pump starting and the first coffee drip landing in my cup. This feedback loop is likely too slow, we need to measure earlier in the chain.

>  plot: pump {flow control} -> brew head -> puck -> coffee cup {flow measurement of scale}.

> [!note]
Brew-by-weight is a word that also often pops up in this broader context. With the Bambino I can have a shot running a certain amount of time (say 30s) and have the pump turn off after. Brew-by-weight uses the measured weight in the coffee cup as trigger. That requires either an integrated scale or connectivity functionality in between the coffee machine and the scale you use.

#### Pumping mechanisms

> basis plot: {black box} -> brew head -> puck -> coffee cup. this plot will be reused for each of the pumping mechanisms below, with the black box replaced. ensure the black box gets most space in this chart as this will be the interesting piece.

Which mechanisms exist to pressurize our hot water into the brewhead? And how applicable is each for our desired advanced control?

As a disclaimer, here I am mostly making educated guesses. I am not familiar with the state of the industry and which mechanisms are effectively used.
##### Vibration Pump
The cheapest mechanism that is most prevalent in cheaper machines, including my [[Sage Bambino Plus]].
Takes 7-10s to reach 9 bars (natural pre-infusion).
The pump is quite dumb and would reach higher pressures, but is restricted by an over pressure valve at around 9 bars.

> plot: x: time, y: pressure. increasing until 10s, then flat 9bars. y label: pressure brewhead

This mechanism can and mostly does work without any control loop at all. The actuator is the overpressure valve which usually are set at one value (9 bars).
I wonder whether some machines have an adaptive overpressure which would allow for some sort of contorls
##### Biceps Pumps aka Lever Machines
Hot water goes into the chamber above the puck. The chamber closes and your pulling of the lever determines the pressure in the brewhead. This allows for all pressure profiles, but one shot cannot be repeated.

> You are the controller now (look at me meme)

Some lever machines have the option to preload a spring. The pulled shot will reach the pressures from the unloaded spring. Naturally, this is a declining pressure profile which goes well with the desintegrating puck across the shot. I would consider this a more adequate pressure profile than a flat 9 bar one.
In essence, this makes shot repeatable from a pressure point. But it also simplifies the workflow. Instead of carefully pulling throughout the ~30s shot, you pull once and then simply watch.

> plot: x: time, y: pressure. preloaded spring plot. y label: pressure brewhead

##### Rotary Pumps

> plot: make it non-eccentric, that should explain the concept and technically still work.

A rotary pump changes the game entirely. By counting the rotations we know how much mass (water) has been passed into the brewhead. By speeding the rotation up, we can increase flow or pressure.

### Observability
The geek in me would love to get all data of how the extraction went. Either with a well done app or with an open API to the machine.

### Where the Bambino already excels
Big reasons why I chose the bambino and what I do not intend on changing:
- I want to be able to have a spontaneous espresso. Heatup time of ~3mins.
- Small footprint. Kitchen space is limited. Within 35cm width and 40cm depth.
- Latte art is fun. An integrated steam wand is a big plus, but not a full must. By now more standalone foam solutions exist as well though. I would consider the combination of two machines. But then the coffee machine would for sure need to be on the smaller side.

### Machines on my radar
With Steam Wand
- [[Odyssey Argos]], US based
- [[Decent Espresso DE1]], US based, but established. slightly too big and expensive
- Zuriga T-2, too big. expensive, Swiss.

Without milk steaming
- [Meticulous Espresso](https://meticuloushome.com/) smart lever-machine with full programmability
	- refill water for every cup
	- no milk steam
	- US based, involvement and hype from influencers makes me meh.
- Roxy: Flow profiling, small footprint. Germany based
	- no milk steam

