// Site content. Copy comes from the team's "Website_Framework_Content" document;
// anything marked DRAFT or "to confirm" still needs the studio's sign-off.

export const SITE = {
  name: 'One Storey',
  phone: '+91 98845 95266',
  tel: '+919884595266',
  wa: 'https://wa.me/919884595266',
  email: null,        // to be confirmed
  address: null,      // to be confirmed
  hours: null,        // to be confirmed
  instagram: null,    // to be confirmed
  youtube: null,      // to be confirmed
};

export const PILLARS = [
  ['Individuality', 'Every project begins with understanding the people and the purpose behind the space.'],
  ['Design thinking', 'Decisions around layout, proportion, light, materials and details are intentional.'],
  ['Materiality', 'Materials are selected and combined for their character, function and relationship with the overall design.'],
  ['Functionality', 'A well-designed space must work as thoughtfully as it looks.'],
  ['Execution', 'The design vision must translate into a considered, coherent finished space.'],
];

export const DDB = [
  ['01', 'Dream', 'Every project starts with a conversation. We understand your requirements, preferences, aspirations and the practical considerations that will shape the space. This gives us the foundation for a clear design direction.', 'smoor-cafe-sketch', 'Drawing'],
  ['02', 'Design', 'We translate the brief into a considered design approach. Spatial planning, layouts, materials, finishes, details and visual direction are developed together, allowing the design to take shape with clarity and purpose.', 'smoor-cafe', 'Visualisation'],
  ['03', 'Build', 'The approved design moves into execution. We work towards translating the design intent into the physical space, paying attention to the details and decisions that bring the overall vision together.', 'smoor-storefront-photo', 'Photograph · built'],
];

// kind: 'render' (visualisation), 'drawing', 'photo'
export const PROJECTS = [
  {
    id: 'prakash', name: 'Prakash residence', tags: ['Residential', 'Architecture'], loc: 'Bengaluru',
    line: 'A family home planned around light, shared mornings and quiet corners.',
    hero: 'prakash-exterior',
    scope: 'Architecture and interiors (to confirm)', status: 'In design · visualisations',
    brief: 'The brief for the Prakash residence centred on a home that could hold a busy family day and still feel calm. Located in Bengaluru, the project called for a design approach that would bring together open shared spaces and private retreats while responding to strong afternoon light.',
    appr: 'Our approach began with how the family actually moves through a day. We explored spatial planning and a soft material direction to create a relationship between the double-height living room and the light that enters it. Particular attention was given to openings and joinery, allowing the space to balance everyday storage with a sense of openness.',
    gallery: [
      ['prakash-double', 'Double-height living room', 'render', 'full'],
      ['prakash-living', 'Third-floor living', 'render', 'sev'],
      ['prakash-study', 'Ground-floor study', 'render', 'five'],
      ['prakash-kitchen', 'First-floor kitchen', 'render', 'full'],
      ['light-pendant', 'Living room, pendant lighting layer', 'render', 'full'],
    ],
    postcard: { msg: 'Light first, then everything else. The living room rises two floors so the afternoon can come all the way in.', city: 'BENGALURU' },
  },
  {
    id: 'smoor', name: 'Smoor', tags: ['Commercial'], loc: 'Indiranagar, Bengaluru',
    line: 'A café, office and studio that carry the character of the brand into every room.',
    hero: 'smoor-cafe',
    scope: 'Commercial interiors (to confirm)', status: 'Storefront built · interiors visualised',
    brief: 'The brief for Smoor centred on interiors that express the brand while supporting a busy service. Located in Indiranagar, the project called for a design approach that would bring together a strong retail counter, comfortable café seating and working spaces for the team, while responding to a long, deep plan.',
    appr: 'Our approach began with the arched passage as the brand moment: a tunnel of light that draws people from the café into the space beyond. We explored warm metal tones, terrazzo-like flooring and display joinery to create a relationship between display and service. Particular attention was given to lighting rhythm, allowing the space to balance operations with experience.',
    gallery: [
      ['smoor-storefront-photo', 'The built storefront, Indiranagar', 'photo', 'sev'],
      ['smoor-studio', 'Content studio', 'render', 'five'],
      ['smoor-office', 'Office with folding glass partitions', 'render', 'full'],
    ],
    pair: ['smoor-office-sketch', 'smoor-office', 'The office, from line drawing to visualisation'],
    postcard: { msg: 'An arch you walk through, not past. The café opens into a lit passage, and the brand carries all the way to the back.', city: 'INDIRANAGAR' },
  },
  {
    id: 'natesh', name: 'Natesh residence', tags: ['Residential'], loc: 'Location to confirm',
    line: 'Textured walls, dark arches and a quieter palette for the private rooms.',
    hero: 'natesh-living',
    scope: 'Residential interiors (to confirm)', status: 'Visualisations',
    brief: 'DRAFT · The brief for the Natesh residence centred on a home with a strong first impression and calm private rooms. The project called for a design approach that would bring together a characterful foyer and living space with bedrooms and bathrooms that feel restful.',
    appr: 'DRAFT · Our approach began with the foyer and living room as one sequence. We explored a textured feature wall, dark arched openings and warm stone to create a relationship between drama and softness. Particular attention was given to the bedrooms, where a woven headboard and a lit arched doorway carry the same language at a quieter scale.',
    gallery: [
      ['natesh-guest', 'Guest bedroom', 'render', 'full'],
      ['natesh-bath', 'Master bathroom', 'render', 'full'],
    ],
    postcard: { msg: 'The arches are dark so the light around them reads. Bedrooms take the same shapes, softer.', city: 'BENGALURU' },
  },
  {
    id: 'bhavani', name: 'Bhavani Shankar residence', tags: ['Residential'], loc: 'Location to confirm',
    line: 'Timber, cane and stone, with a kitchen that opens onto the family table.',
    hero: 'bhavani-dining',
    scope: 'Residential interiors (to confirm)', status: 'Visualisations',
    brief: 'DRAFT · The brief for the Bhavani Shankar residence centred on a ground floor where cooking, eating and gathering happen together. The project called for a design approach that would bring together an open kitchen, a generous dining table and a living area rooted in traditional craft.',
    appr: 'DRAFT · Our approach began with the table as the heart of the home. We explored timber, cane, patterned tiles and stone to create a relationship between texture and warmth. Particular attention was given to the carved screen doors and the lit display unit, allowing the space to balance function with a sense of craft.',
    gallery: [
      ['bhavani-living', 'Ground-floor living and staircase', 'render', 'full'],
    ],
    postcard: { msg: 'Everyone ends up at the table, so we started there. Timber, cane and a little green tile by the basin.', city: 'BENGALURU' },
  },
  {
    id: 'glr', name: 'GLR office', tags: ['Commercial'], loc: 'Location to confirm',
    line: 'A workplace of soft curves, arched glass and a ribbon of light.',
    hero: 'glr-corridor',
    scope: 'Commercial interiors (to confirm)', status: 'Visualisations',
    brief: 'DRAFT · The brief for the GLR office centred on a workplace that feels considered from the moment you enter. The project called for a design approach that would bring together open workstations, private cabins and a reception sequence within a narrow plan.',
    appr: 'DRAFT · Our approach began with the corridor as the spine of the office. We explored curved walls, arched glass partitions and a terracotta ribbon light to create a relationship between movement and calm. Particular attention was given to the managing director’s cabin, allowing the space to balance presence with comfort.',
    gallery: [
      ['glr-cabin', 'Managing director’s cabin', 'render', 'full'],
    ],
    postcard: { msg: 'The ceiling light leads you down the corridor. Every cabin is glass, so the curve is shared.', city: 'BENGALURU' },
  },
  {
    id: 'miraza', name: 'Miraza', tags: ['Commercial'], loc: 'Location to confirm',
    line: 'A storefront and retail interior, from the first drawing to the counter detail.',
    hero: 'miraza-exterior-sketch',
    scope: 'Commercial interiors (to confirm)', status: 'Design development',
    brief: 'DRAFT · The brief for Miraza centred on a shopfront that is recognisable from the street and an interior that makes the product easy to browse. The project called for a design approach that would bring together a clear facade, display and a welcoming cash counter.',
    appr: 'DRAFT · Our approach began with the storefront drawing, setting the proportions of the facade before any finishes were chosen. We explored colour and joinery at the counter to create a relationship between brand and service. Particular attention was given to display heights and circulation.',
    gallery: [
      ['miraza-counter', 'Cash counter, design model', 'render', 'full'],
    ],
    postcard: null,
  },
];

export const SERVICES = [
  { id: 'architecture', n: 'Architecture', img: 'prakash-exterior', h: 'Architecture that begins with <em>context.</em>',
    short: 'From the initial concept to the development of the built form, we approach architecture through an understanding of context, function and the people who will use the space.',
    body: ['Architecture is about understanding the relationship between a building, its surroundings and the people who will use it.', 'Our approach considers the site, the brief, spatial requirements and the larger architectural vision. Through thoughtful planning and design development, we work towards creating built environments that are functional, coherent and responsive to their context.'],
    inc: 'Scope to be confirmed by the studio, such as concept design, planning, drawings, consultant coordination and execution involvement.',
    who: 'Clients planning a new build, an architectural intervention or a project requiring architectural design services.' },
  { id: 'residential', n: 'Residential interiors', img: 'natesh-living', h: 'Interiors that feel <em>personal.</em>',
    short: 'Homes should reflect the people who inhabit them. We develop residential interiors around individual lifestyles, spatial needs, material preferences and the everyday experience of living.',
    body: ['A home is shaped by the people who live in it. Their routines, preferences and individual perspectives influence how each space should work and feel.', 'Our residential interior design approach begins with understanding these details. We bring together spatial planning, material selection, finishes, lighting and bespoke design elements to create homes that feel considered and personal.'],
    inc: 'Scope to be confirmed by the studio, including space planning, material and finish selection, furniture, lighting, detailing, drawings and site coordination.',
    who: 'Homeowners looking to design, renovate or transform their living spaces.' },
  { id: 'commercial', n: 'Commercial interiors', img: 'smoor-cafe', h: 'Spaces designed for experience and <em>purpose.</em>',
    short: 'Commercial spaces need to communicate an identity while supporting the way a business operates. We balance spatial experience, functionality and the character of the brand.',
    body: ['A commercial environment needs to serve its users while expressing the identity of the business it represents.', 'We approach commercial interiors by understanding the operational requirements, user experience and character of the brand. These considerations inform the spatial layout, material direction and overall design language.'],
    inc: 'Scope to be confirmed by the studio, including concept development, space planning, material selection, lighting, furniture, detailing and execution coordination.',
    who: 'Businesses and organisations developing new commercial spaces or rethinking existing environments.' },
];

export const STEPS6 = [
  ['Initial conversation', 'We begin by understanding the project, your requirements, location and expectations.'],
  ['Brief and project understanding', 'We establish the scope of work and the practical considerations that will guide the project.'],
  ['Concept and design development', 'We develop the design direction, explore spatial possibilities and work through the details that shape the space.'],
  ['Design finalisation', 'The design is refined and developed into the relevant drawings, specifications and documentation, depending on the agreed scope.'],
  ['Execution and coordination', 'The design moves into implementation, with coordination and oversight as defined by the project scope.'],
  ['Completion and handover', 'The completed space is reviewed against the agreed requirements and prepared for handover.'],
];

export const FAQ = [
  ['How do I begin a project with One Storey?', 'The first step is to get in touch and share some information about your project. We can then arrange an initial conversation to understand your requirements and explore the next steps.'],
  ['What types of projects does One Storey take up?', 'We work across architecture, residential interiors and commercial interiors. The suitability of a project depends on its scope and the studio’s current capacity.'],
  ['Can I approach One Storey for only interior design?', 'Yes, the studio offers residential and commercial interior design services. The scope and requirements can be discussed during the initial conversation.'],
  ['Do you take up renovation or redesign projects?', 'Answer to be confirmed: the studio’s policy on renovations, extensions and existing-space transformations.'],
  ['Do you work outside Bengaluru?', 'Answer to be confirmed: the areas in which the studio accepts projects.'],
  ['How do I understand the cost and timeline of my project?', 'Project costs and timelines depend on the brief, scope, size and requirements. These can be discussed once the studio has a clearer understanding of the project.'],
];

export const ARTICLES = [
  { id: 'making-a-space-your-own', t: 'The Art of Making a Space Your Own', cat: 'Residential Interiors', img: 'prakash-living', rel: 'prakash', mins: 6,
    sum: 'A look at how personal habits, preferences and everyday routines can inform the design of a home.',
    lead: 'A home is rarely defined by a style. It is defined by small, repeated moments: where the morning light falls, where shoes are left, which chair someone always sits in. Good design notices these things before it draws a single line.',
    s: [
      ['Why a home should begin with the people who inhabit it', 'Every brief we receive is really a description of a life. Before layouts, we ask how a family wakes up, cooks, works and rests. The answers shape the plan far more than any reference image.'],
      ['Understanding routines and lifestyle before developing layouts', 'A kitchen used for elaborate weekend cooking needs different storage, light and circulation from one used mainly for tea. Mapping routines first lets the layout support them quietly.'],
      ['The role of personal objects, materials, colours and textures', 'Inherited furniture, a collection of books, a favourite colour: these are starting points, not afterthoughts. We plan space and light around the things that make a home recognisably someone’s.'],
      ['How bespoke decisions create a sense of individuality', 'Joinery sized to a family’s things, a window seat placed where the afternoon is best, a material chosen because it ages well with use. Individually small, together they make a home feel made for its people.'],
      ['Why personal design is more meaningful than following a trend', 'Trends date; habits rarely do. A home designed around the way people live keeps making sense long after a look has passed.'],
    ],
    pull: 'We plan space and light around the things that make a home recognisably someone’s.' },
  { id: 'understanding-material-choices', t: 'Beyond the Surface: Understanding Material Choices', cat: 'Materials and Finishes', img: 'bhavani-living', rel: 'bhavani', mins: 5,
    sum: 'An exploration of how materials influence the character, functionality and experience of an interior.',
    lead: 'Materials are often chosen last, from a sample board, as decoration. We treat them as part of the design itself: they decide how a room feels underfoot, how it sounds, how it holds light and how it will look in ten years.',
    s: [
      ['Material selection as an integral part of the design process', 'We begin thinking about materials alongside the plan. A stone floor changes how warm a room needs to feel elsewhere; a timber ceiling changes the lighting.'],
      ['Understanding texture, finish, colour and durability', 'A honed surface and a polished one of the same stone read as different materials. We consider how each finish will be touched, cleaned and lived with.'],
      ['How different materials interact with light and one another', 'Cane filters light, brass returns it warm, lime plaster softens it. We test combinations in the light of the actual room, at different times of day.'],
      ['The importance of material combinations and restraint', 'A few materials used with conviction make a calmer space than many used once each. Restraint lets each one be seen.'],
      ['Why material decisions should respond to the purpose of the space', 'A café counter and a bedroom wall ask different things of a surface. Purpose comes first; character follows from it.'],
    ],
    pull: 'A few materials used with conviction make a calmer space than many used once each.' },
  { id: 'design-method-and-reality', t: 'Design, Method and Reality: What Goes into Creating a Space?', cat: 'Design Process', img: 'smoor-office-sketch', rel: 'smoor', mins: 7,
    sum: 'A founder-led perspective on the decisions, coordination and practical considerations behind bringing a design from concept to completion.',
    lead: 'A beautiful image is the easy part. Turning it into a room that is built on time, works every day and still looks like the image is where most of the design actually happens.',
    s: [
      ['The difference between a visual idea and a workable design', 'A visualisation shows intent. A workable design adds dimensions, services, structure, budgets and the sequence in which trades arrive on site.'],
      ['Understanding the brief and setting priorities', 'Every project involves trade-offs. Agreeing early on what matters most gives every later decision a reference point.'],
      ['Planning, material decisions and detailing', 'Details are where design intent survives or gets lost. We draw junctions, edges and fixings so that what is built matches what was imagined.'],
      ['The relationship between design intent and execution', 'Drawings are a conversation with the people who build. Regular site coordination keeps that conversation going.'],
      ['Why the finished space is the result of many connected decisions', 'No single choice makes a space. Hundreds of small, connected decisions do, which is why the process matters as much as the result.'],
    ],
    pull: 'Details are where design intent survives or gets lost.' },
];

export const MARQUEE = ['Spaces that feel like you', 'Designed around the way you live', 'A more personal approach to space', 'Design that finds its place'];

export const LIGHTS = [
  ['off', 'light-off', 'Lights off', 'The architecture on its own: volume, curtains, the sculpted wall.'],
  ['sun', 'light-sun', 'Daylight', 'Sheer curtains drawn back. The double height lets daylight reach the back of the room.'],
  ['pendant', 'light-pendant', 'Pendant', 'The cloud pendants on, and the ceiling cove glows above them.'],
  ['cove', 'light-cove', 'Cove', 'Only the cove: a soft, indirect wash that makes the ceiling feel higher.'],
  ['all', 'light-all', 'Every layer', 'Pendants, cove and floor lamps together, for an evening with guests.'],
];

export const NAV = [
  ['projects.html', 'Projects', 'prakash-exterior'],
  ['services.html', 'Services', 'smoor-cafe'],
  ['about.html', 'About', 'prakash-study'],
  ['journal.html', 'Journal', 'bhavani-living'],
  ['contact.html', 'Contact', 'glr-corridor'],
];
