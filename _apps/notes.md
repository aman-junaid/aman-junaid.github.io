---
title: Notes
description: Capture ideas, write in Markdown, and keep everyday notes organized with Notes for Android.
icon: /assets/images/notes-icon.png
preview_title: Notes
preview_icon: /assets/images/notes-icon.png
preview_description: Capture ideas, write in Markdown, and organize your notes.
features:
  - title: Write it down
    icon: ✍️
    screen: editor
    alt: Notes editor with a sample itinerary and checklist
    description: Capture ideas in an autosaving editor with checklists, images, and Markdown.
  - title: Find it later
    icon: 📁
    screen: folders
    alt: Notes folder management screen
    description: Group notes into folders, pin favorites, and search for what you need.
  - title: Come back to it
    icon: 🔔
    screen: reminders
    alt: Reminder settings for a note
    description: Set a reminder for a note or use its history to see what changed.
---
<div class="notes-page">
  <section class="met-hero wrap">
    <div>
      <a class="back-link" href="{{ '/apps/' | relative_url }}">← All apps</a>
      <p class="eyebrow"><span class="status-dot"></span> NOTES FOR ANDROID</p>
      <h1>Keep track of <em>your ideas.</em></h1>
      <p class="hero-description">Save quick thoughts, checklists, and longer plans. Find them again with search, folders, and pinned notes.</p>
      <div class="hero-actions">
        <a class="button primary" href="https://play.google.com/store/apps/details?id=com.slayeraj.notes">Get Notes on Google Play <span aria-hidden="true">↗</span></a>
        <a class="text-link" href="#screens">Take a closer look</a>
      </div>
    </div>
    {% include notes-screenshot.html screen="home" class="met-hero-screen notes-hero-screen" loading="eager" sizes="(max-width: 720px) 198px, 270px" alt="Notes home with sample pinned notes, folder filters, search and recent ideas" %}
  </section>
  <section class="section wrap app-features" aria-labelledby="notes-features-title">
    <h2 id="notes-features-title">What you can do with Notes</h2>
    {% include app-feature-cards.html product="notes" %}
  </section>
  <section class="showcase-section" id="screens">
    <div class="wrap showcase-head"><div><h2>Explore more Notes screens</h2></div><span class="showcase-scroll-hint">Scroll to explore →</span></div>
    <div class="showcase-track" tabindex="0" role="region" aria-label="Notes app screenshots">
      {% assign screens = "Markdown your way|markdown|Markdown Source mode with headings, tasks, bullets and formatting controls;See what changed|history|Read-only note history comparing an unchecked task with its completed version;Make it yours|personalize|Notes appearance settings with six accent colors and display preferences;A softer glow|dark|Notes home in dark mode with a teal accent and sample notes" | split: ";" %}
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
    <div><h2>Questions about Notes</h2></div>
    <div>
      <details><summary>Do I need to sign in to start?</summary><p>No. Local notes are available on your device without Google sign-in. Google Drive is an optional backup and restore path.</p></details>
      <details><summary>Can I write in Markdown?</summary><p>Yes. Live Preview, Source, and Read are three views of the same note. Use the formatting toolbar for headings, bold text, lists, checklists, and quotes.</p></details>
      <details><summary>What can I do with note history?</summary><p>Browse saved versions and compare a version with the one before it. History is read-only; viewing an earlier version does not replace your current note.</p></details>
      <details><summary>Can I change how Notes looks?</summary><p>Choose from six accent colors and light or dark themes. Adjust display preferences and control whether note previews appear on Home.</p></details>
    </div>
  </section>
  <section class="wrap closing"><div><h2>Start writing in Notes</h2></div><a class="button primary" href="https://play.google.com/store/apps/details?id=com.slayeraj.notes">Get Notes for Android ↗</a></section>
</div>
