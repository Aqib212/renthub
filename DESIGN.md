---
name: RentHub
description: Rental management for Bangladeshi owners, in the "Sabuj Ledger" style
colors:
  sabuj-green: "#0B5D46"
  sabuj-green-deep: "#08402F"
  sabuj-green-light: "#2F7D64"
  marigold: "#E8A317"
  ink: "#10231C"
  ink-raised: "#1A3329"
  ink-border: "#2A4A3D"
  ink-text: "#C7D6CF"
  ink-muted: "#8FA89C"
  paper: "#F4F5F2"
  surface: "#FFFFFF"
  text: "#15211C"
  muted: "#55615B"
  border: "#DDE2DE"
  row-line: "#EEF1EF"
  input-border: "#C9D2CC"
  ok-bg: "#E3F0EA"
  warning-bg: "#FBEFD9"
  warning-fg: "#8A5200"
  error-bg: "#FDECEA"
  error-fg: "#B42318"
  info-bg: "#E6EEFF"
  info-fg: "#1D4ED8"
typography:
  headline:
    fontFamily: "Manrope, Hind Siliguri, sans-serif"
    fontSize: "1.5rem"
    fontWeight: 700
    lineHeight: 1.33
  title:
    fontFamily: "Manrope, Hind Siliguri, sans-serif"
    fontSize: "1.125rem"
    fontWeight: 700
    lineHeight: 1.4
  body:
    fontFamily: "Hind Siliguri, Helvetica, Arial, sans-serif"
    fontSize: "1rem"
    fontWeight: 400
    lineHeight: 1.5
  body-small:
    fontFamily: "Hind Siliguri, Helvetica, Arial, sans-serif"
    fontSize: "0.875rem"
    fontWeight: 400
    lineHeight: 1.43
  label:
    fontFamily: "Hind Siliguri, Helvetica, Arial, sans-serif"
    fontSize: "0.75rem"
    fontWeight: 600
    letterSpacing: "0.04em"
rounded:
  sm: "8px"
  md: "10px"
  lg: "14px"
  pill: "999px"
spacing:
  xs: "4px"
  sm: "8px"
  md: "16px"
  lg: "24px"
  page: "28px"
components:
  button-primary:
    backgroundColor: "{colors.sabuj-green}"
    textColor: "{colors.surface}"
    rounded: "{rounded.md}"
    height: "40px"
    padding: "6px 16px"
  button-primary-hover:
    backgroundColor: "{colors.sabuj-green-deep}"
  button-outlined:
    backgroundColor: "{colors.surface}"
    textColor: "{colors.sabuj-green}"
    rounded: "{rounded.md}"
    height: "40px"
  card:
    backgroundColor: "{colors.surface}"
    rounded: "{rounded.lg}"
    padding: "16px"
  input:
    backgroundColor: "{colors.surface}"
    textColor: "{colors.text}"
    rounded: "{rounded.md}"
  chip-ok:
    backgroundColor: "{colors.ok-bg}"
    textColor: "{colors.sabuj-green}"
    rounded: "{rounded.pill}"
  chip-warning:
    backgroundColor: "{colors.warning-bg}"
    textColor: "{colors.warning-fg}"
    rounded: "{rounded.pill}"
  chip-error:
    backgroundColor: "{colors.error-bg}"
    textColor: "{colors.error-fg}"
    rounded: "{rounded.pill}"
  nav-item-active:
    backgroundColor: "{colors.marigold}"
    textColor: "{colors.ink}"
    rounded: "{rounded.sm}"
---

# Design System: RentHub

## Overview

**Creative North Star: "The Sabuj Ledger"**

RentHub is the owner's account book, made calm and trustworthy. *Sabuj* is green: a deep, banknote-steady green carries every action, a dark ink-green sidebar holds the app's structure, and everything else sits on quiet paper-grey and white. One warm marigold marks where you are and what needs the owner's attention. Nothing shouts; money, dues and dates are the loudest things on any screen.

The density is moderate and readable rather than packed: many owners are older and work from a cheap Android phone, so text stays large, contrast high and tap targets generous. Surfaces are softly lifted cards on the paper background, with thin borders and gentle shadows that separate content without decoration. Bangla and English share every screen, so type and spacing must carry Bangla script comfortably.

**Key Characteristics:**
- Deep green for actions, marigold only for "you are here" and "needs attention".
- Dark ink-green sidebar against a light paper-grey workspace.
- Soft, gently lifted white cards with thin borders and rounded corners.
- Tinted status chips (pale fill, strong text), never solid blocks of colour.
- Manrope headings, Hind Siliguri body that renders Bangla and Latin together.

## Colors

A restrained green-and-paper palette with one warm accent and four tinted status pairs.

### Primary
- **Sabuj Green** (sabuj-green): every primary action, links, the avatar, focus, "paid" and "OK" text. The colour of trust and money in this app.
- **Deep Sabuj** (sabuj-green-deep): hover and pressed state of primary actions.
- **Leaf Green** (sabuj-green-light): lighter green for secondary emphasis and chart tints.

### Secondary
- **Marigold** (marigold): the selected sidebar item, the RentHub logo mark and items that need the owner's attention. Text on marigold is always Ink.

### Neutral
- **Ink** (ink): sidebar background; the darkest surface.
- **Ink Raised / Ink Border** (ink-raised, ink-border): hovered nav items and the workspace switcher inside the sidebar.
- **Ink Text / Ink Muted** (ink-text, ink-muted): nav labels and group headings on the dark sidebar.
- **Paper** (paper): app background behind cards.
- **Surface** (surface): cards, tables, dialogs, inputs, top bar.
- **Text / Muted** (text, muted): body text and secondary text.
- **Border / Row Line / Input Border** (border, row-line, input-border): card outlines, table row dividers, field outlines.

### Status pairs
- **OK** (ok-bg + sabuj-green), **Warning** (warning-bg + warning-fg), **Error** (error-bg + error-fg), **Info** (info-bg + info-fg), **Muted** (row-line + muted). Used for chips, inline badges and alert tints: invoice status, verification, expiry.

### Named Rules
**The Marigold Rule.** Marigold means "you are here" or "look at this". It is never a button colour, never decoration, and appears on at most a few small elements per screen.

**The Green Means Go Rule.** Every primary action is Sabuj Green. One primary button per card or dialog; the rest are outlined or text buttons.

**The Tinted Status Rule.** Status is shown as a pale tint with strong text from the same pair. Solid red, amber or green fills are not used for status.

## Typography

**Display Font:** Manrope (with Hind Siliguri, sans-serif)
**Body Font:** Hind Siliguri (with Helvetica, Arial, sans-serif)

**Character:** Manrope gives headings a confident, modern weight; Hind Siliguri is a clean humanist face that sets Bangla and Latin with the same rhythm, so mixed-language screens feel like one voice.

### Hierarchy
- **Headline** (700–800, 1.5rem, 1.33): page titles in the page header.
- **Title** (700, 1.125rem, 1.4): dialog titles and card titles.
- **Body** (400, 1rem, 1.5): form text, list content, descriptions.
- **Body small** (400, 0.875rem, 1.43): table cells, secondary lines, helper text. Do not go smaller for content.
- **Label** (600, 0.75rem, 0.04em, uppercase): table column headings and sidebar group headings only.

### Named Rules
**The Readable Floor Rule.** Content text never drops below 14px (0.875rem); 12px is reserved for uppercase labels and chip text.

**The Steady Numbers Rule.** Amounts in tables, totals and sheets use tabular figures (`font-variant-numeric: tabular-nums`) and are formatted with `formatBDT` (৳, Bangla digits in Bangla).

## Layout

- **Shell:** a fixed 256px dark sidebar on desktop (`md` and up); below `md` it becomes a slide-in drawer opened from the top bar's menu button. A sticky white top bar (64px) carries the language toggle and the avatar menu.
- **Workspace:** content sits on Paper with 16px padding on phones and 28px on desktop, capped at 1440px wide and centred.
- **Page header:** title plus a one-line subtitle on the left, actions on the right; they stack on phones. 24px gap below.
- **Grids:** MUI's 8px spacing scale. Stat cards and two-card forms sit in a responsive grid that becomes one column on phones. Tables switch to card lists on phones.
- **Rhythm:** 16px inside cards, 16–24px between cards, 8px between related controls.

## Elevation & Depth

Depth comes from soft, low shadows plus thin borders: cards are gently lifted off the Paper background, never floating. Shadows are tinted with Ink, not grey, so they stay warm against the green palette. The sidebar is a flat dark plane; it gets no shadow.

### Shadow Vocabulary
- **Rest** (`box-shadow: 0 1px 2px rgba(16,35,28,0.06), 0 4px 12px rgba(16,35,28,0.05)`): cards, table containers, stat cards.
- **Raised** (`box-shadow: 0 2px 4px rgba(16,35,28,0.08), 0 10px 24px rgba(16,35,28,0.08)`): hovered clickable cards, menus and popovers.
- **Overlay** (`box-shadow: 0 8px 16px rgba(16,35,28,0.10), 0 24px 48px rgba(16,35,28,0.14)`): dialogs and drawers.
- **Button lift** (`box-shadow: 0 1px 2px rgba(11,93,70,0.25)`): primary buttons at rest.

### Named Rules
**The Soft Lift Rule.** Every surface on Paper is lifted by the Rest shadow and outlined by a 1px Border. Shadows grow one step on hover or when something opens, never more.

## Shapes

Softly rounded, consistent corners: 10px for controls (buttons, inputs, nav switcher), 14px for containers (cards, tables, dialogs), 8px for nav items, full pills for chips. Borders are 1px and quiet. No sharp corners, no heavy outlines.

## Components

### Buttons
Calm and clear, with a gentle lift on the primary.
- **Shape:** gently rounded (10px), minimum height 40px, sentence case, weight 600.
- **Primary:** Sabuj Green fill, white text, Button lift shadow.
- **Hover / Focus:** Deep Sabuj fill; a visible focus ring in Sabuj Green.
- **Outlined:** white with an Input Border outline and green text, for secondary actions.
- **Text:** green text only, for low-priority actions such as Cancel.

### Chips
- **Style:** pill (999px), weight 600, pale tint with strong text from a status pair.
- **State:** filter chips (e.g. expense categories) use a tinted dot when unselected and a filled tint when selected.

### Cards / Containers
- **Corner Style:** 14px.
- **Background:** Surface on Paper.
- **Shadow Strategy:** Rest; Raised on hover when the whole card is clickable.
- **Border:** 1px Border.
- **Internal Padding:** 16px (24px on wide forms).

### Inputs / Fields
- **Style:** outlined, 10px corners, Input Border outline, white fill, full width by default (set `fullWidth={false}` for inline filters).
- **Focus:** outline turns Sabuj Green.
- **Error / Disabled:** Error text and outline with the message below; disabled fields grey out.

### Tables
- **Style:** white container with 14px corners and a Border outline; uppercase muted Label column headings; Row Line dividers; a faint green tint (3%) on row hover. On phones, rows become cards.

### Navigation
- **Sidebar:** Ink background; uppercase Ink Muted group labels (11px); items 14px Ink Text with 19px icons. Hover: Ink Raised background, white text. Active: Marigold background, Ink text, weight 600.
- **Top bar:** white, 1px bottom border, language toggle and avatar on the right.

## Do's and Don'ts

### Do:
- **Do** take colours only from `tokens` and `CHIP` in `frontend/src/theme/index.ts`.
- **Do** use `PageHeader` for every page title and put page actions on its right.
- **Do** keep one Sabuj Green primary action per card or dialog.
- **Do** show status with tinted chips from the status pairs.
- **Do** format money with `formatBDT` and dates with `formatDate`, in the user's language.
- **Do** check every screen in Bangla and at phone width.

### Don't:
- **Don't** use Marigold for buttons, backgrounds or decoration.
- **Don't** use solid coloured fills for status.
- **Don't** set content text below 14px.
- **Don't** stack heavy or grey shadows; use only the four shadow steps.
- **Don't** introduce new fonts, colours or radii outside this file.
