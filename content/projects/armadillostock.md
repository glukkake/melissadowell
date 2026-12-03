---
live: "https://armadillostock.com"
status: "Pre-launch marketing site is live; the platform is in active build."
fullWidth: true
designSystem: "armadillo"
highlightsTitle: "At a glance"
highlights:
  - title: "Researched both sides"
    body: "Interviewed a publishing-house licensing buyer and experienced artists to design a negotiation **both parties can run themselves**."
  - title: "Identity & design system"
    body: "Grew the founder's logo into a brand and a **living, WCAG-checked styleguide** the volunteer dev team builds against."
  - title: "Pre-launch site live"
    body: "Designed the marketing site and the Kickstarter that **raised 140% of its goal** and is gathering an early-adopter community."
---

![The live Armadillo pre-launch marketing site: a "Coming Soon" page with an early-adopter illustration gallery](/projects/armadillostock/marketing-site.jpg)

## Context

Armadillo is a community-run platform where illustrators showcase licensable work so buyers can find them directly, and the two negotiate terms one-on-one. It isn't meant to replace an artist's portfolio, and it isn't a selling site like traditional stock platforms; it takes no commission on any licensing deal made through it. The art must be 100% created by the artist, with no AI-generated work allowed. Armadillo was built as a reaction to AI art flooding the traditional avenues artists use to sell their work.

I joined in February 2023 as a founding member of the volunteer design team. Armadillo hits the intersection of wanting to help artists make money, and artists needing to learn the very tricky rules and regulations that come with contract negotiations. As a volunteer member, I only dedicate a few hours per month to help push things along.

## The problem

Illustrators have work that can be licensed in a number of ways - part of an editorial in the US can become a textile design in Bangladesh. Existing stock platforms take a cut, flatten pricing, and - as the founder learned when a major stock company told her they'd already trained a model on her art - treat the artists who fill the catalog as raw material rather than a party to the deal.

That premise creates a design problem most stock sites don't have. Because Armadillo doesn't process the transaction, the interface has to do the work the transaction normally does. Ordinary stock sites hide licensing behind a price and a checkout button. Armadillo has to make licensing legible enough that two people who may have differing experiences can do it themselves.

## What I did

**Researched both sides of the transaction.** Licensing has two parties who rarely understand each other's constraints, so I interviewed one of each: a buyer at a major publishing house who licenses illustration professionally, and a couple of artists who are experienced in licensing their art and negotiating contracts that don't give away all their rights.

**Information architecture and visual design.** I built the identity out from the founder's original armadillo logo, following WCAG 2.1 contrast standards for every text and background combination. From there I built the initial component library, and I maintain the system in Figma as the single source of truth the volunteer dev team builds against.

<!--design-system-->

**Roadmapping, collaboratively.** Because everyone volunteers in scattered hours, I map the work into quarterly goals of one or two workflows at a time, so it stays manageable, the most necessary pieces get built first, and the more complicated workflows get the time to be prototyped together as a team.

<figure>
  <img src="/projects/armadillostock/handoff-board.png" alt="The Figma handoff board: every public and internal page — home, about, artist and buyer profiles, artwork, explore, account creation, login, and error pages — laid out across four breakpoints (SM, MD, L, XL) and grouped into Sprint 1 and Sprint 2 'Ready for Handoff' sections.">
  <figcaption>Two sprints of the handoff board — every public and internal page speced across four breakpoints and grouped into shippable chunks the volunteer team can build one at a time.</figcaption>
</figure>

## What's live vs. in build

**Live:** the pre-launch marketing site I designed, with a gallery of early-adopter illustration work, a "How It Works" explainer, newsletter signup, and the Kickstarter that funded the build, which raised over 140% of its goal.

**In build:** the CMS platform itself. We are building artist and buyer accounts, the upload and management of image galleries, search, and the contact-to-negotiate flow.

**To come:** an internal contract library, plain-language help for the legal terms, and paid accounts.

I own the information architecture, the page layouts, and the Figma component system the volunteer dev team builds against. The pre-launch site is live and gathering an early-adopter community while we build the platform itself, one workflow at a time, around a single test: can two people who have never licensed anything do it themselves, fairly, with no platform taking a cut in the middle?
