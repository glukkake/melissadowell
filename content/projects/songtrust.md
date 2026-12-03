---
live: "https://songtrust.com"
fullWidth: true
designSystem: "songtrust"
highlightsTitle: "What shipped"
highlights:
  - title: "Building the design system"
    body: "Rebuilt a thin Figma file into a **documented component library** the React migration could build directly against."
  - title: "Registration, redesigned"
    body: "Rebuilt the core flow for **memorability over efficiency**, so infrequent songwriters could relearn it from a near-cold start."
  - title: "Design with research"
    body: "Devised a parallel-track research study and mentored Songtrust's UX research intern to **deliver usability feedback to managers**."
---

![The Songtrust platform, where songwriters register compositions to collect global publishing royalties](/projects/songtrust/laptop.png)

<a href="https://songtrust.com">Songtrust</a> was founded in 2011 to help independent artists and music agencies collect global publishing royalties. I was hired as part of a revamp of the application. The development team was moving the legacy code to React to improve performance and clean up the codebase, while the marketing team launched a new visual identity and brand system. My task was to join both parts together to build a new design system on that identity while improving the experience across the entire application.

## The problem to solve for

Songtrust exists so songwriters can collect the mechanical royalties they're owed. To collect them, a songwriter has to register their compositions, which includes declaring every writer, every publisher, and every ownership split, for each song they wish to collect. Including remixes. When musicians fill it out incorrectly, the money doesn't arrive or it arrives in the wrong split.

This registration process was the core product. It was also dense, long, and full of terminology most songwriters had never encountered (because most songwriters are not rights administrators or legal experts). Users are also infrequent visitors, because they register only when they have a final recording, which can be just a handful of times a year. Whatever they learned last time was usually forgotten by the next visit.

## What I did


<!--design-system-->

**Building the foundations: A real design system**

When I started, the Figma file had a few components and a lot of screenshots from the existing site, which wasn't great for dev handoffs. I began with a site audit and heuristic evaluation, carefully documenting every page live on the site compared to the pages in the Figma document, adding to the screenshots, and marking areas that didn't meet basic design and usability heuristics. When I am the sole designer and can't do a proper evaluation with multiple evaluators, I like to use a combination of Nielsen's heuristics and Gerhardt-Powal's cognitive engineering principles. From there, I could decide what gets a 1:1 replacement with updated components, and what sections require more information to improve usability.


<div class="compare">
  <figure>
    <img src="/projects/songtrust/song-old.jpg" alt="The original song registration page in the previous Songtrust brand">
    <figcaption>Before</figcaption>
  </figure>
  <figure>
    <img src="/projects/songtrust/song-new.png" alt="The redesigned song registration page with a step-by-step status tracker">
    <figcaption>After</figcaption>
  </figure>
</div>

**Designing for memorability over efficiency.**

A lot of enterprise software optimizes for expert efficiency for the people who live in the tool. You're balancing several groups of people - the new user who needs to learn quickly with scaffolding, the regular user who needs things to work the same way on each visit, and the power user who desires everything within short reach and shortcuts around the platform to work efficiently. After talking to the customer success teams and several clients, I learned that infrequent usage prevented users from building that habitual familiarity with the interface or the registration process; the gaps between sessions were too long. So I designed for memorability instead. The interface had to be relearnable from a near-cold start, every time, without making an experienced user feel condescended to.

<div class="compare">
  <figure>
    <img src="/projects/songtrust/songwriter-old.png" alt="The original Songwriter Details page in the previous Songtrust brand">
    <figcaption>Before</figcaption>
  </figure>
  <figure>
    <img src="/projects/songtrust/songwriter-new.png" alt="The redesigned Songwriter Details page, with a clear status tracker and error messaging">
    <figcaption>After</figcaption>
  </figure>
</div>

<div class="compare">
  <figure>
    <img src="/projects/songtrust/add-songwriter-old.png" alt="The original 'Add a New Songtrust Writer' page on the previous Songtrust site: a plain Basic Information block (full name, email, birth date, writer IPI) and a 'Does this writer have a publishing entity?' question, with only a small static note about finding an IPI number.">
    <figcaption>Before</figcaption>
  </figure>
  <figure>
    <img src="/projects/songtrust/add-songwriter-new.png" alt="The redesigned 'Add a New Songtrust Writer' form: grouped Basic Information, Publishing Company, and Signature sections, with inline help tooltips on every field, a 'Where can I find my IPI?' callout, a plain-language 'Does this writer have a publishing entity?' toggle, and a running ownership total.">
    <figcaption>After</figcaption>
  </figure>
</div>

The same screen, rebuilt. The original asked for the essentials with almost no inline guidance. The redesign builds the scaffolding in: field-level tooltips, contextual callouts for jargon like IPI numbers, plain-language yes/no toggles, and a running ownership total, so an infrequent user can get through it without prior expertise.

## The last thing I touched

**UX Research: improving the core product**

Late in my time there, I was given a budget for a round of UX research in the spring, and I used it to dig into where royalty registration still frustrated users, even after the form improvements. I built the study in parallel tracks:

- Build domain understanding first. Our intern was not a musician, or a professional from the music industry. She came from a social worker background, looking to make her way into tech research. I had her start inside the product, reading the FAQs and help docs, walking through every screen, and documenting her questions and points of confusion.
- Interview internal experts. Together, we wrote and ran interviews with the product manager, and members of the sales and marketing teams to gain their understanding of how the product works, what they've heard as customer feedback and concerns when talking to potential users. This helped us map what the company believed the product solved, and where it knew the gaps were.
- Recruit real users. We set up a post-login message inviting users to opt into research and answer a short screener - how often they wrote and registered songs, revenue range, and what their role was in the music industry to segment who and how many to interview.

After we completed those activities, my role was made redundant. However, I had documented the phases of the study and was able to hand it off to the researcher I'd been mentoring, and she carried it through the user interviews, analysis, and delivered findings to the product manager to steer the next phase of the product.
