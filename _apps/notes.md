---
title: Notes
description: Capture ideas, write in Markdown, and keep everyday notes organized with Notes for Android.
icon: /assets/images/notes-icon.png
---
<div class="notes-page">
  <section class="met-hero wrap">
    <div>
      <a class="back-link" href="{{ '/apps/' | relative_url }}">← All apps</a>
      <p class="eyebrow"><span class="status-dot"></span> NOTES FOR ANDROID</p>
      <h1>A little space.<br>For every <em>idea.</em></h1>
      <p class="hero-description">The passing thought. The weekend plan. The list that keeps growing. Give them a home in Notes, with a fresh, thoughtful interface for writing and finding your way back.</p>
      <div class="hero-actions">
        <a class="button primary" href="https://play.google.com/store/apps/details?id=com.slayeraj.notes">Get Notes on Google Play <span aria-hidden="true">↗</span></a>
        <a class="text-link" href="#screens">Take a closer look</a>
      </div>
    </div>
    {% include notes-screenshot.html screen="home" class="met-hero-screen notes-hero-screen" loading="eager" sizes="(max-width: 720px) 198px, 270px" alt="Notes home with sample pinned notes, folder filters, search and recent ideas" %}
  </section>
  <div class="principles wrap"><span>Capture a thought</span><span aria-hidden="true">✳</span><span>Give it a little structure</span><span aria-hidden="true">✳</span><span>Come back to it</span></div>
  <section class="section wrap">
    <div class="section-heading">
      <p class="eyebrow">Everyday ideas, a little clearer</p>
      <h2>Room to think.<br>Tools to keep it together.</h2>
      <p>From a quick thought to a detailed plan, make each note work the way you do.</p>
    </div>
    <div class="feature-grid">
      <article><span class="feature-number">01 / WRITE</span><h3>Stay with the thought.</h3><p>Write in one continuous editor with automatic saving. Add headings, checklists, quotes, and images. Switch between Live Preview, Markdown Source, and Read.</p></article>
      <article><span class="feature-number">02 / ORGANIZE</span><h3>A place for every note.</h3><p>Find notes with search and folder filters. Choose folder icons, rename and reorder folders, and pin the notes you reach for most.</p></article>
      <article><span class="feature-number">03 / REVISIT</span><h3>Pick up the thread.</h3><p>Set a date and time to return to a note. Browse saved versions in note history and compare what changed, line by line.</p></article>
    </div>
  </section>
  <section class="showcase-section" id="screens">
    <div class="wrap showcase-head"><div><p class="eyebrow">A closer look</p><h2>Familiar notes. A fresh perspective.</h2><p>Explore the refreshed Notes interface, from first thought to final checklist.</p></div><span class="showcase-scroll-hint">Scroll to explore →</span></div>
    <div class="showcase-track" tabindex="0" role="region" aria-label="Notes app screenshots">
      {% assign screens = "Everyday notes|home|Notes home with sample pinned travel and work notes, search and folder filters;Write and autosave|editor|Live Preview editor with a sample itinerary, headings, checklists and Saved status;Markdown your way|markdown|Markdown Source mode with headings, tasks, bullets and formatting controls;See what changed|history|Read-only note history comparing an unchecked task with its completed version;Folders that fit|folders|Personal, Work, Travel and Reading folders with rename and reorder actions;A timely reminder|reminders|Reminder sheet with date and time selectors, Save reminder and Cancel;Make it yours|personalize|Notes appearance settings with six accent colors and display preferences;A softer glow|dark|Notes home in dark mode with a teal accent and sample notes" | split: ";" %}
      {% for entry in screens %}{% assign parts = entry | split: "|" %}{% assign screen_id = parts[1] %}{% assign screen_alt = parts[2] %}
      <figure class="showcase-item">
        {% include notes-screenshot.html screen=screen_id alt=screen_alt %}
        <figcaption><span>{{ parts[0] }}</span><span>Notes for Android</span></figcaption>
      </figure>
      {% endfor %}
    </div>
    <p class="wrap showcase-note">Actual app screens with fictional sample notes. Features and appearance can vary by app version and settings.</p>
  </section>
  <section class="section wrap faq">
    <div><p class="eyebrow">A few helpful details</p><h2>Get to know<br> Notes.</h2></div>
    <div>
      <details><summary>Do I need to sign in to start?</summary><p>No. Local notes are available on your device without Google sign-in. Google Drive is an optional backup and restore path.</p></details>
      <details><summary>Can I write in Markdown?</summary><p>Yes. Live Preview, Source, and Read are three views of the same note. Use the formatting toolbar for headings, bold text, lists, checklists, and quotes.</p></details>
      <details><summary>What can I do with note history?</summary><p>Browse saved versions and compare a version with the one before it. History is read-only; viewing an earlier version does not replace your current note.</p></details>
      <details><summary>Can I change how Notes looks?</summary><p>Choose from six accent colors and light or dark themes. Adjust display preferences and control whether note previews appear on Home.</p></details>
    </div>
  </section>
  <section class="wrap closing"><div><p class="eyebrow">Made for everyday ideas</p><h2>Keep the thought.<br>Make room for the next.</h2></div><a class="button primary" href="https://play.google.com/store/apps/details?id=com.slayeraj.notes">Get Notes for Android ↗</a></section>
</div>
