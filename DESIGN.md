---
version: alpha
name: house
description: Ink and pen. Quiet, dense tools drawn by hand on top; data and controls print in ink, the app's voice is drawn in one blue pen.
colors:
  primary: "#151417"
  light-paper: "#F8F8F7"
  light-raised: "#FFFFFF"
  light-ink: "#151417"
  light-ink-muted: "#5D5966"
  light-ink-faint: "#8E8A96"
  light-hairline: "#C4C1C9"
  light-pen: "#3049B8"
  light-pen-wash: "#EBEDF6"
  light-status-neutral: "#626B72"
  light-status-attention: "#554B36"
  light-status-info: "#45627C"
  light-status-success: "#38684A"
  light-status-danger: "#9D3038"
  light-status-warning: "#926621"
  light-status-other: "#5E5675"
  dark-paper: "#121214"
  dark-raised: "#1B1B1F"
  dark-ink: "#EEEDF0"
  dark-ink-muted: "#A6A3B0"
  dark-ink-faint: "#77737F"
  dark-hairline: "#3E3D44"
  dark-pen: "#8C9BEA"
  dark-pen-wash: "#1E2030"
  dark-status-neutral: "#8B919A"
  dark-status-attention: "#D4CCB4"
  dark-status-info: "#B4BCC4"
  dark-status-success: "#B8C4B8"
  dark-status-danger: "#CDACAC"
  dark-status-warning: "#C6AD89"
  dark-status-other: "#ABA5BD"
typography:
  display:
    fontFamily: Rampart One, ui-sans-serif, system-ui, sans-serif
    fontSize: 76px
    fontWeight: 400
    lineHeight: 1
  heading:
    fontFamily: Inter, ui-sans-serif, system-ui, sans-serif
    fontSize: 18px
    fontWeight: 600
    lineHeight: 1.3
  body:
    fontFamily: Inter, ui-sans-serif, system-ui, sans-serif
    fontSize: 14px
    fontWeight: 400
    lineHeight: 1.45
  small-print:
    fontFamily: ui-monospace, SFMono-Regular, Menlo, monospace
    fontSize: 11px
    fontWeight: 400
    lineHeight: 1.4
  pen:
    fontFamily: Hachi Maru Pop, cursive
    fontSize: 16px
    fontWeight: 400
    lineHeight: 1.5
rounded:
  house: 3px
  full: 9999px
spacing:
  unit: 4px
components:
  button-main:
    backgroundColor: "{colors.light-ink}"
    textColor: "{colors.light-paper}"
    rounded: "{rounded.house}"
  button-secondary:
    backgroundColor: "{colors.light-paper}"
    textColor: "{colors.light-ink}"
    rounded: "{rounded.house}"
  card:
    backgroundColor: "{colors.light-raised}"
    textColor: "{colors.light-ink}"
    rounded: "{rounded.house}"
  bubble:
    backgroundColor: "{colors.light-paper}"
    textColor: "{colors.light-pen}"
    typography: "{typography.pen}"
---

# house design

`registry/house/styles/house.css` is the source of the values; update this file with it. The rules behind them live in the `house-style` skill and its `illustration.md`.

## Overview

Two layers on every screen. Ink is the software: data, structure and controls. Pen is the app's own voice: a speech bubble, a circle around the number that matters, a star beside what needs you. Hierarchy is loud and quiet: one display title per page over small mechanical print, with dense rows.

## Colors

Six neutral roles do the structure. Pen is the one hue the app writes with. Status tones mark stripes, dots and errors, and apps map their own states onto them. Dark mode is the same print inverted. Every pair is tested against the floors: ink 7:1, muted and pen 4.5:1, faint and status 3:1, hairline 1.5:1, on paper and on raised.

## Typography

Inter for the interface, system monospace for code and small print, Rampart One for the one display title, Hachi Maru Pop for the pen layer only. Small print is tracked capitals, the one exception to sentence case.

## Elevation & Depth

Flat by default. Floating layers (dialogs, menus, toasts) get a hard ink offset shadow, never a blur. A primary button that repeats on every row gets a 2px ink offset; the one main action gets a pen offset.

## Shapes

One radius, 3px, for controls and surfaces. Pills only for switches and dots.

## Components

Buttons by importance: main (solid ink), row (outline with offset), secondary (outline), text (underlined). Hover fills with ink, focus draws a pen ring, pressing pushes a button into its shadow. The current sidebar item is circled in pen; the current tab is underlined in pen.

## Do's and Don'ts

- Do keep the pen for marks that point at something true.
- Don't set labels, buttons or data in the pen hand.
- Do fade a Figure's edges where the page crops it.
- Don't nest cards.
