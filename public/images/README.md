# Image folder guide

This folder contains temporary stock photos and labeled image placeholders connected throughout the site. They are for layout preview only: stock people and facilities are not Hetauda staff or factory photos. Replace them with approved company images before publishing. The `.placeholder` files are guides, not image assets.

## Connected temporary assets

| File | Source | Used for |
| --- | --- | --- |
| `sample-factory.jpg` | [Unsplash](https://images.unsplash.com/photo-1567789884554-0b844b597180) | Home carousel, About story, coating hall, and machinery cards |
| `sample-engineer.jpg` | [Unsplash](https://images.unsplash.com/photo-1581091226825-a6a2a5aee158) | Home carousel, home story, machinery, and worker cards |
| `sample-team.jpg` | [Unsplash](https://images.unsplash.com/photo-1600880292203-757bb62b4baf) | Worker card |
| `sample-landscape.jpg` | [Unsplash](https://images.unsplash.com/photo-1500534623283-312aade485b7) | About page tour cards |
| `product-*-placeholder.png` | [placehold.co](https://placehold.co/) | Product cards and the third carousel slide |
| `portrait-placeholder.png` | [placehold.co](https://placehold.co/) | CEO and manager portraits |
| `cricket-friends-placeholder.png`, `cricket-match-placeholder.png`, `cricket-colleagues-placeholder.png` | [placehold.co](https://placehold.co/) | About page friendly-cricket gallery |
| `map-placeholder.png` | [placehold.co](https://placehold.co/) | Contact page map |

To replace an asset, put the approved image at the same path and keep the same file extension, or update the matching `src`/`image` value in `src/app/` or `src/data/`. Paths in code start with `/images/`.

## Suggested real-photo filenames

These are optional names for replacing stock assets with actual company photos:

| Suggested filename | What to photograph | Where it appears / connect it |
| --- | --- | --- |
| `home-hero-factory.jpg` | Factory floor or BOPP tape production | Home carousel, first slide: `slides` in `src/data/home.ts` |
| `home-hero-printed-tape.jpg` | Custom printed tape or flexo printing | Home carousel, second slide: `slides` in `src/data/home.ts` |
| `home-hero-duct-masking.jpg` | Duct tape and masking tape | Home carousel, third slide: `slides` in `src/data/home.ts` |
| `home-slitting-team.jpg` | Technicians working at the slitting machine | Home page, “Trusted because every roll holds” section |
| `product-bopp-packaging.jpg` | Clear or brown BOPP packaging tape rolls | Home product card and Products page catalog, Series 100 |
| `product-printed-security.jpg` | Custom logo or security tape | Products page catalog, Series 200 |
| `product-crepe-masking.jpg` | Crepe masking tape rolls | Products page catalog, Series 300 |
| `product-cloth-duct.jpg` | Waterproof cloth or duct tape | Products page catalog, Series 400 |
| `product-double-sided.jpg` | Double-sided foam or tissue tape | Products page catalog, Series 500 |
| `about-factory-floor.jpg` | Wide view of the factory floor | About page, company story section |
| `factory-coating-hall.jpg` | High-bay coating hall | Products & Factory page, “Inside the plant” |
| `machine-bopp-coater.jpg` | High-speed BOPP coating machine | Products & Factory page, Machinery, Unit 01 |
| `machine-slitter-rewinder.jpg` | Turret slitter-rewinder | Products & Factory page, Machinery, Unit 02 |
| `machine-flexographic-press.jpg` | Flexographic printing press | Products & Factory page, Machinery, Unit 03 |
| `machine-qc-test-bench.jpg` | Adhesion and tensile test equipment | Products & Factory page, Machinery, Unit 04 |
| `worker-slitting-operator.jpg` | Lead slitting operator at work | Products & Factory page, “The people at work” |
| `worker-qc-specialist.jpg` | QC specialist testing adhesive or tape | Products & Factory page, “The people at work” |
| `worker-packaging-supervisor.jpg` | Packaging supervisor at the packing line | Products & Factory page, “The people at work” |
| `worker-electromechanical-lead.jpg` | Technician maintaining production equipment | Products & Factory page, “The people at work” |
| `portrait-ceo.jpg` | Founder/CEO portrait | About page, leadership profile (`ceo.image` in `src/data/about.ts`) |
| `portrait-plant-operations-manager.jpg` | General Plant Operations Manager portrait | About page, management profiles (`managers` in `src/data/about.ts`) |
| `portrait-qc-manager.jpg` | Head of QC & Adhesive Formulation portrait | About page, management profiles (`managers` in `src/data/about.ts`) |
| `portrait-production-supervisor.jpg` | Senior Production Supervisor portrait | About page, management profiles (`managers` in `src/data/about.ts`) |
| `tour-pokhara.jpg` | Team retreat in Pokhara or Sarangkot | About page, “Life beyond the shop floor” |
| `tour-sauraha.jpg` | Team trip in Sauraha | About page, “Life beyond the shop floor” |
| `tour-nagarkot.jpg` | Team sunrise trek in Nagarkot | About page, “Life beyond the shop floor” |
| `cricket-winning-team.jpg` | Tournament-winning team with trophy | About page, cricket gallery |
| `cricket-match-action.jpg` | Cricket match action | About page, cricket gallery |
| `cricket-teams-final.jpg` | Both teams together after the final | About page, cricket gallery |
| `factory-location-map.jpg` | Map showing the Hetauda factory location | Contact page, factory address section; an embedded map can be used instead |

See the section-specific `.placeholder` files for the page-by-page image mapping. Get approval for people photos, and confirm identities before assigning portraits to named profiles.