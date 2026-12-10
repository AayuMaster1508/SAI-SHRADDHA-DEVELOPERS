# Directional animation upgrade

## What changed
- Replaced the one-size-fits-all scroll reveal with section-aware entrance directions.
- Home intro/about intro/value sections enter from the left.
- Feature/contact sections enter from the right.
- Statement sections enter from the top (moving down into place).
- Content and page-hero sections enter from below.
- Footer rises gently into view.
- Existing project-card hover lift, image zoom, route transitions, hero entrance, and reduced-motion support are retained.

Animations are triggered once as each section enters the viewport. They use transform and opacity rather than layout-affecting properties.
