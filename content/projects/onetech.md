---
links:
  - label: "Watch the MicroAI demo"
    url: "https://www.youtube.com/watch?v=Mb70OkJlSVY"
---

![A ONE Tech data-visualization dashboard on the C2M platform](/projects/onetech/iot-monitoring-dashboard.png)

> 📺 Dashboards I designed appear in MicroAI's product tutorial, around the [**9:20** mark](https://www.youtube.com/watch?v=Mb70OkJlSVY).

## Context

ONE Tech (now MicroAI) was founded as a Plasma / Systena joint venture. Plasma originally created the C2M platform as an enterprise-grade, code-free workflow automation platform. I started at ONE Tech to build their IoT platform proof of concept, which took the data connectivity, visualization and automations into a single mobile app.

## What I was solving for

The mobile app was meant to pull a user's scattered IoT feeds into a single timeline: one place to see everything, instead of a constellation of apps on your phone. We went after consumer products first, to build something genuinely user-friendly rather than engineered by engineers for engineers, which also let me study a range of devices all trying to send different data types.

## Where I started

**The interesting problems were all in the noise and the setup:**

- **Alert collapsing.** A chatty sensor can fire dozens of times an hour. Past a threshold, I collapsed repeat alerts into one summarized event so the timeline stayed readable instead of burying the one alert that mattered.
- **Telling device types apart.** A door sensor, a thermostat, and a camera don't mean the same thing at a glance; the timeline had to make type legible instantly.
- **Onboarding mismatched hardware.** Every device class had different setup requirements: MAC addresses, pairing steps, credentials. The hard part was one onboarding flow that could absorb that variety without becoming a decision tree the user got lost in.

## Where I ended up

**The MicroAI pivot**

While we built the aggregator, the company developed MicroAI, an edge AI that runs directly on a device's microcontroller. That changed the product, and the design problem with it.

**Before:** integrate with many pieces of hardware, each different.

**After:** the customer puts our edge AI on their microcontroller and sends us the data feed to monitor. Fewer integrations, but a much wider range of who and what.

So when designing onboarding and monitoring again, this time it spanned everything from a bare dev board in a hobbyist's hands to an entire fleet of machinery. The interface had to make sense whether you were monitoring one component or a thousand.

Both came down to **absorbing hardware variety without pushing that complexity onto the user.** Our most successful client project was a plant-floor overview I designed, monitoring machinery and human workers together to improve factory-floor performance and cut unplanned downtime.

## Impact

- Sole UX designer across two products: the mobile IoT aggregator, and after the pivot, the MicroAI edge-AI monitoring platform.
- Designed the patterns that kept both legible under messy real-world data: alert-collapsing, instant device-type recognition, and one onboarding flow that absorbed every hardware class from a hobbyist dev board to a full machinery fleet.
- Designed dashboards for clients across automotive, telecommunications, and manufacturing on Plasma's C2M platform, composing from a constrained widget library and specifying custom visualizations where the standard set couldn't carry the data.
- Turned a pen-and-paper field process into a tablet app for a major Australian agriculture client, built to work offline in rural areas with no signal.
- My dashboard and monitoring work shipped in the MicroAI product and features in the company's own product tutorial.
