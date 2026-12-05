---
repo: "https://github.com/melisdowell"
fullWidth: true
designSystem: "turngate"
highlightsTitle: "At a glance"
highlights:
  - title: "Founding designer, three years"
    body: "Sole designer from pre-product through launch and the 2026 wind-down, owning the visual language, the **189-component system**, research, and front-end."
  - title: "Made the logs legible"
    body: "Turned a dozen inconsistent audit sources into **one followable story**, with a heat map that scales to thousands of events in a single view."
  - title: "Into AI-agent observability"
    body: "Led the platform's expansion to **watch autonomous agents** alongside the humans they act for, hiding sensitive data from roles that didn't need it."
---

## Context

Turngate was a seed-stage cybersecurity startup. I was the founding designer and the only designer on an 8–12 person team for three years: from pre-product with the founders and CTO, through launch, several pivots, and the company's wind-down in 2026. My scope spanned the visual language, the design system and component library, user and industry research, and front-end contributions.

## The problem

When something goes wrong across a company's cloud and SaaS tools, finding out what actually happened means digging through audit logs for a dozen different services, each logging in its own format, with none written to be read by a person. It's slow, specialized, and difficult for anyone who hasn't spent years doing it.

Turngate's bet was that investigation shouldn't require that expertise. The whole product came down to one design problem: take a dozen inconsistent sources of audit data and make them legible as a single, followable story of what happened.

## What I did

Three years covers a lot of ground. A few highlights:

- **Grounded it in research.** During ideation I ran generative research with security practitioners to define the core problems in log investigation and incident response, then usability-tested new workflows at each major milestone against how practitioners actually work.

- **Built the design language from scratch.** Once I'd set the type and color foundations, we built on Material UI as a base. That gave the devs a library to start from while I focused on the custom components.

- **The heat map, our focal point.** To ingest and display thousands of individual logs by actor, data source, and location, I landed on a heat map across a variable time series. I used dots of variable size and color for a multimodal read that kept accessibility front of mind: a limited color range that avoids combinations users with color-vision deficiencies struggle to tell apart, and limited sizes so it's easy to see that one dot is bigger or smaller than the next. The range later expanded so users could tell whether a small dot sat at the low end of its data points or was near the top and about to jump a size. That mattered once real logs came in and I saw the scale: fitting thousands of events into a single on-screen time period.

- **Designed the end-to-end platform.** I designed the full set of workflows: an integration wizard spanning identity, productivity, and AI cloud apps; alerting and alert detail; per-tenant user and role management; data-source health visualizations; and, later, AI monitoring. As we brought AI into our own stack, I researched and piloted MCP connections between Figma, our repo, and our AI agent to shorten the design-to-code handoff, and shipped a handful of merged pull requests into the React codebase myself.

<!--design-system-->

<figure>
  <video src="/projects/turngate/how-it-works-1.mp4" poster="/projects/turngate/how-it-works-1-poster.jpg" autoplay muted loop playsinline controls></video>
  <figcaption>The heat map in action: narrowing an investigation to a single actor and data source.</figcaption>
</figure>

## Four tables from one component

Tables were everywhere in the product, so at first they were all one component: Material React Table, configured per screen. It was the fast way to ship, and for a while it held. But we were asking one component to be a dashboard widget, a thousand-row investigation grid, an editable settings panel, and a plain list, and those jobs pull in opposite directions. A dense grid wants pagination, column pinning, and show/hide controls; a six-row widget wants none of that and should never scroll. Bolting every option onto a single component made all of them worse.

So I split tables into four purpose-built types, each with its own rules for density, controls, and styling. One visual language, four different jobs:

<!--tables-->

Writing the rules down settled arguments before they started. Every table had a type, and the type decided how it behaved, from row height to which header menus it was even allowed to show.

## Expanding into AI-agent observability

In Turngate's last year, I led the product's expansion into AI-agent observability. The goal: let users see what autonomous agents were actually doing, from session duration, token use, and cost to the full prompt and tool-call history, with protections that hid sensitive data from roles that didn't need that access. It's the same problem as the audit-log work, making opaque activity legible, but with robot actors sitting alongside the human ones.

<figure>
  <video src="/projects/turngate/how-it-works-2.mp4" poster="/projects/turngate/how-it-works-2-poster.jpg" autoplay muted loop playsinline controls></video>
  <figcaption>Reading activity across identities, data sources, and a time range at a glance.</figcaption>
</figure>

## Impact

- Owned product design end to end as the founding and only designer, from first concept with the founders through launch and three years of iteration and pivots.
- Built and maintained a 189-component React design system that engineering built directly against.
- Shipped the core investigation experience and scaled its heat map to render thousands of audit events in a single, legible view.
- Led the platform's move into AI-agent observability, giving teams a way to monitor autonomous agents alongside the humans they act for.
- Stood up a Figma-to-repo MCP pipeline and shipped merged pull requests into the React codebase myself, shortening the design-to-code handoff.
