---
name: obsidian-vault
description: Organising an Obsidian vault for durable notes — folder versus link structure, naming, templates, daily notes, and linking practice. Use when setting up a new vault, when an existing vault has become an unsearchable dump, or when deciding how to capture and connect notes.
---

# Obsidian Vault

## Links do the organising, folders do the storing

The mistake that kills vaults is elaborate folder hierarchies. A note belongs in
many contexts; a folder allows one. Keep folders shallow and let links carry
meaning.

```
vault/
  00-inbox/        # unsorted capture, emptied weekly
  10-notes/        # the actual atomic notes, flat
  20-sources/      # books, papers, articles — one per source
  30-projects/     # active work, archived when done
  90-meta/         # templates, attachments, vault docs
```

`10-notes/` stays flat even at a thousand files. Search and links find things;
folder-diving does not.

## One idea per note

A note makes exactly one claim, stated in its title.

- Title as an assertion: "Caching invalidation belongs to the writer", not
  "Caching notes".
- If a note needs two headings at the same level about different ideas, it's two
  notes.
- Written in your own words. A note that is a quote is a source excerpt, not a note.
- Self-contained: readable in two years without the context you have today.

## Linking

The link is the unit of value. When writing a note, ask what it connects to.

- Link inside sentences, not in a "related" dump at the bottom — the sentence
  carries the reason for the link.
- Write links to notes that don't exist yet. An unresolved link is a to-do that
  marks a real gap.
- Check backlinks regularly; a note with no backlinks is effectively lost.
- Use Maps of Content — a hub note that curates links into a subject — instead of
  a folder, when a topic needs an entry point.

## Capture

Friction kills capture. Everything unprocessed lands in `00-inbox/` with no
decisions required. Process it weekly: for each item, either turn it into an
atomic note, file it as a source, or delete it. An inbox that never empties is a
graveyard.

## Daily notes

Use them as a capture surface and a log, not as a filing system. Content that
matters gets promoted into an atomic note and linked; the daily note keeps the
timeline.

```markdown
## {{date:YYYY-MM-DD}}
### Log
### Captured
### Tomorrow
```

## Frontmatter and tags

Keep metadata minimal and consistent, or Dataview queries fall apart:

```yaml
---
created: 2026-07-22
tags: [architecture, caching]
status: seedling   # seedling | growing | evergreen
---
```

Tags are for cross-cutting status and type. Topics belong in links, not tags —
a topic tag is a link with less information.

## Plugins

Start with none. Add only when you feel the specific pain:

- **Dataview** — query notes by frontmatter; the one that pays off soonest
- **Templater** — templates with dates and prompts
- **Omnisearch** — better full-text search on a large vault

Every plugin is a dependency on your own notes. Anything that stores data outside
plain markdown compromises the vault's longevity.

## Maintenance

- Weekly: empty the inbox, review orphan notes.
- Monthly: promote `seedling` notes that have earned it; delete what you'll never
  read again.
- Everything stays plain markdown in a git repo. That is what makes the vault
  outlive the app.
