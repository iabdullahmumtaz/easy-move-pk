export const company = {
  name: "Easy Move PK",
  legal: "Easy Move PK Packers & Movers",
  tagline: "Moving made simple",
  phoneDisplay: "0304-4361861",
  phoneIntl: "+92 304 4361861",
  phoneTel: "+923044361861",
  whatsapp: "923044361861",
  email: "info@easymovepk.com",
  instagram: "https://www.instagram.com/Easymovepk",
  address: "496-2.C.1 Township Lahore Near Model Bazar, Lahore, Pakistan",
  addressShort: "Township, near Model Bazar, Lahore",
  maps: "https://www.google.com/maps/search/?api=1&query=496-2.C.1+Township+Lahore+Near+Model+Bazar+Lahore+Pakistan",
  hours: "Open 24 hours, 7 days a week",
  about:
    "Easy Move PK is a packing and moving company that stays with clients through the hectic part of shifting. The aim is a move that feels orderly: careful packing, clear communication, and a crew you can reach day or night.",
};

export type IconName =
  | "house"
  | "office"
  | "luggage"
  | "kitchen"
  | "loading"
  | "unloading"
  | "unpacking"
  | "storage"
  | "bed"
  | "ac-on"
  | "ac-off"
  | "ac-shift"
  | "ac-clean"
  | "ac-fix"
  | "ac-trade"
  | "car"
  | "truck";

export type Service = {
  slug: string;
  title: string;
  icon: IconName;
  short: string;
  summary: string;
  included: string[];
  steps: { title: string; text: string }[];
  faqs: { q: string; a: string }[];
};

export type Area = {
  slug: string;
  name: string;
  blurb: string;
  detail: string;
  notes: string[];
};

export type Faq = { q: string; a: string };

export type Project = {
  title: string;
  place: string;
  kind: string;
  text: string;
  points: string[];
};

export type Guide = {
  slug: string;
  title: string;
  date: string;
  category: string;
  excerpt: string;
  sections: { heading: string; paragraphs: string[] }[];
};

const step = (title: string, text: string) => ({ title, text });

export const services: Service[] = [
  {
    slug: "house-shifting",
    title: "House Shifting",
    icon: "house",
    short: "Full home moves for apartments, portions, and houses, from packing through placement.",
    summary:
      "House shifting covers the whole residential move: packing rooms, protecting furniture, loading, transport across Lahore, unloading, and placing items where you want them.",
    included: [
      "Room-by-room packing",
      "Furniture handling",
      "Loading and unloading",
      "Local transport in Lahore",
      "Placement at the new home",
      "Almost every area of Lahore",
    ],
    steps: [
      step("Share the home", "Tell us the pickup, drop-off, home size, and preferred date."),
      step("Plan the crew", "We match the move with the right team and vehicle."),
      step("Pack and load", "Clothes, kitchenware, and furniture are packed and loaded in order."),
      step("Deliver and place", "We unload and set furniture in the rooms you point out."),
    ],
    faqs: [
      {
        q: "Can you move a full house in one day?",
        a: "Many apartment and portion moves in Lahore are completed the same day. Larger homes are planned around volume, floors, and distance.",
      },
      {
        q: "Do I need to pack before you arrive?",
        a: "No. Packing can be part of the job. If you prefer to pack personal items yourself, tell us so the quote matches the work.",
      },
    ],
  },
  {
    slug: "office-shifting",
    title: "Office Shifting",
    icon: "office",
    short: "Office moves for desks, files, electronics, and furniture with as little downtime as possible.",
    summary:
      "Office shifting is planned around your working hours. We move workstations, files, electronics, and furniture so the business can reopen in the new space.",
    included: [
      "Workstation and desk moving",
      "File and record cartons",
      "Electronics handling",
      "Furniture dismantling where needed",
      "After-hours scheduling",
      "Placement in the new office",
    ],
    steps: [
      step("Walk through the office", "Share the floor, item list, and the day you need to be operational."),
      step("Label and pack", "Files and equipment are packed so teams can find them again."),
      step("Move in a set window", "Loading and transport are timed around the hours you choose."),
      step("Set up the new floor", "Desks and cartons are placed by the plan you give us."),
    ],
    faqs: [
      {
        q: "Can the move happen on a weekend?",
        a: "Yes. Share the window that keeps the office closed for the shortest time and we will plan around it.",
      },
    ],
  },
  {
    slug: "luggage-packing",
    title: "Luggage Packing",
    icon: "luggage",
    short: "Careful packing for clothes, bags, and personal belongings.",
    summary:
      "Luggage packing is for clothes, suitcases, and personal items that should stay together and easy to find after the move.",
    included: ["Clothing packs", "Suitcase handling", "Personal item sorting", "Labeled cartons"],
    steps: [
      step("Sort by room", "We group clothes and personal items before anything goes into a carton."),
      step("Pack and label", "Cartons are filled so they can be carried and identified on arrival."),
      step("Load with the move", "Packed luggage travels with the rest of the shipment."),
    ],
    faqs: [
      {
        q: "Should valuables stay with me?",
        a: "Keep cash, jewellery, and documents with you. Tell the crew about anything else that needs extra care.",
      },
    ],
  },
  {
    slug: "kitchen-packing",
    title: "Kitchen Packing",
    icon: "kitchen",
    short: "Wrapping for crockery, glass, appliances, and other fragile kitchen items.",
    summary:
      "Kitchen packing focuses on crockery, glassware, utensils, and appliances that break easily if they are stacked loose.",
    included: ["Crockery wrapping", "Glassware packs", "Utensil cartons", "Appliance protection"],
    steps: [
      step("Empty and sort", "We separate fragile pieces from everyday utensils."),
      step("Wrap each piece", "Plates, glasses, and jars are wrapped before they go into a carton."),
      step("Mark the cartons", "Kitchen boxes are labeled so unpacking starts in the right room."),
    ],
    faqs: [
      {
        q: "Do you pack the fridge and other appliances?",
        a: "Yes, when that work is included in the quote. Empty and defrost a fridge before moving day if you can.",
      },
    ],
  },
  {
    slug: "loading",
    title: "Loading",
    icon: "loading",
    short: "Organised loading for furniture, appliances, cartons, and heavy pieces.",
    summary:
      "Loading is the crew and the method: furniture, appliances, and cartons go onto the vehicle in an order that keeps the load stable.",
    included: ["Manpower", "Heavy-item handling", "Load order", "Basic protection while carrying"],
    steps: [
      step("Clear a path", "We check stairs, lifts, and doorways before the first piece moves."),
      step("Carry in order", "Heavier furniture is placed so later cartons sit securely."),
      step("Close the load", "The vehicle is checked before it leaves."),
    ],
    faqs: [
      {
        q: "Can I book loading without full packing?",
        a: "Yes. Say so on the quote form and we will price the manpower and vehicle you actually need.",
      },
    ],
  },
  {
    slug: "unloading",
    title: "Unloading",
    icon: "unloading",
    short: "Careful unloading and placement of furniture, appliances, and boxes.",
    summary:
      "Unloading puts the shipment into the new property and places furniture where you ask, instead of leaving everything at the door.",
    included: ["Carry-in", "Room placement", "Furniture positioning", "Carton stacking"],
    steps: [
      step("Check access", "We look at the lift, stairs, and parking before unloading starts."),
      step("Bring items in", "Furniture and cartons come off in a controlled order."),
      step("Place them", "You point to the room, and the crew sets the piece there."),
    ],
    faqs: [
      {
        q: "What if parking is far from the entrance?",
        a: "Tell us when you book. A longer carry changes the time and the crew size.",
      },
    ],
  },
  {
    slug: "unpacking",
    title: "Unpacking",
    icon: "unpacking",
    short: "Opening cartons and placing belongings after they arrive.",
    summary:
      "Unpacking support opens the cartons and helps place everyday items so the new home is usable sooner.",
    included: ["Carton opening", "Room sorting", "Placement of everyday items", "Debris gathered in one spot"],
    steps: [
      step("Start with essentials", "Kitchen, bedding, and bathroom cartons are opened first if you want."),
      step("Place items", "We put things on the surfaces you choose."),
      step("Leave the space usable", "Empty packing is gathered so you are not walking through it."),
    ],
    faqs: [
      {
        q: "Can unpacking be booked on a later day?",
        a: "Yes. Some clients want delivery one day and unpacking the next. Mention that in the quote.",
      },
    ],
  },
  {
    slug: "storage",
    title: "Storage",
    icon: "storage",
    short: "Short-term storage for household goods, furniture, and packed office items.",
    summary:
      "Storage is for the gap between homes or offices, when the new place is not ready or you need goods held for a while.",
    included: ["Household storage", "Furniture holding", "Packed cartons", "Office item storage"],
    steps: [
      step("List what will be stored", "Share the volume and how long you expect to need the space."),
      step("Pack and collect", "Items are packed and moved into storage."),
      step("Schedule the return", "We bring them out when the new address is ready."),
    ],
    faqs: [
      {
        q: "How long can goods stay in storage?",
        a: "Tell us the likely duration when you ask for a quote. The hold is planned around that period.",
      },
    ],
  },
  {
    slug: "bed-assembling",
    title: "Bed Assembling",
    icon: "bed",
    short: "Taking beds apart for the move and assembling them again at the new home.",
    summary:
      "Bed assembling covers dismantling selected beds so they can travel safely, then putting them back together after delivery.",
    included: ["Dismantling", "Hardware kept together", "Reassembly at the destination"],
    steps: [
      step("Check the bed type", "Tell us if it is a box bed, a frame, or a bunk."),
      step("Take it down", "Parts and fittings are kept with the bed."),
      step("Build it again", "We assemble it in the room you choose."),
    ],
    faqs: [
      {
        q: "Do you assemble every kind of furniture?",
        a: "Beds and selected household furniture, yes. Unusual fitted units should be mentioned before the quote.",
      },
    ],
  },
  {
    slug: "ac-installation",
    title: "AC Installation",
    icon: "ac-on",
    short: "Installation support for split and window air conditioners at the new property.",
    summary:
      "AC installation is the fitting of split and window units after a move, so cooling is ready in the new home or office.",
    included: ["Split AC fitting", "Window AC fitting", "Placement at the new site"],
    steps: [
      step("Tell us the units", "Share how many split or window units need fitting."),
      step("Install after access", "Work starts once the new property can be entered."),
      step("Leave the unit in place", "We finish the fitting we were booked to do."),
    ],
    faqs: [
      {
        q: "Is gas refilling included?",
        a: "Ask for it in the quote if you need it. Standard installation and extra servicing are confirmed separately.",
      },
    ],
  },
  {
    slug: "ac-uninstallation",
    title: "AC Uninstallation",
    icon: "ac-off",
    short: "Safe removal of split and window units before they are transported.",
    summary:
      "AC uninstallation removes split and window units before the move so they can be carried without damaging the wall or the unit.",
    included: ["Split unit removal", "Window unit removal", "Ready for transport"],
    steps: [
      step("Count the units", "Indoor and outdoor split units both need to be listed."),
      step("Disconnect and remove", "Units come down before furniture loading starts."),
      step("Hand them to the move", "Removed units travel with the rest of the shipment or are stored."),
    ],
    faqs: [
      {
        q: "Should the AC be removed on the same day as the move?",
        a: "Usually yes, just before loading. If the property needs the work earlier, say so when you book.",
      },
    ],
  },
  {
    slug: "ac-shifting",
    title: "AC Shifting",
    icon: "ac-shift",
    short: "Take the unit down, move it, and fit it at the new property.",
    summary:
      "AC shifting is the full handoff: uninstall before the move, carry the unit with your household belongings or on its own, and install it at the new address.",
    included: ["Uninstallation", "Transport with the move or as its own job", "Installation at the new property"],
    steps: [
      step("List the units", "Tell us how many split or window units are moving, and both addresses."),
      step("Remove and load", "The unit comes down before it is carried."),
      step("Fit it at the new home", "Installation is arranged once the new property can be entered."),
    ],
    faqs: [
      {
        q: "Can the AC travel with the rest of the house?",
        a: "Yes. It can go with the household load, or you can book the shift on its own.",
      },
    ],
  },
  {
    slug: "ac-service-cleaning",
    title: "AC Service & Cleaning",
    icon: "ac-clean",
    short: "A service and clean for a unit in Lahore, with or without a move.",
    summary:
      "AC service and cleaning is a standalone visit across Lahore. Book it for a unit that is staying, or after it has been shifted.",
    included: ["Service visit", "Cleaning", "Available across Lahore"],
    steps: [
      step("Tell us the unit", "Split or window, and the area in Lahore."),
      step("We come to the property", "The visit is booked for a time you can be there."),
      step("Service and clean", "The work you asked for is done on site."),
    ],
    faqs: [
      {
        q: "Do I have to be moving house?",
        a: "No. Service and cleaning can be booked on its own, anywhere we cover in Lahore.",
      },
    ],
  },
  {
    slug: "ac-troubleshooting",
    title: "AC Troubleshooting",
    icon: "ac-fix",
    short: "A technician visit when a unit will not start or will not cool.",
    summary:
      "AC troubleshooting is a technician visit in Lahore for a unit that is not starting or not cooling. It can be booked with a move or on its own.",
    included: ["Technician visit", "Split and window units", "Lahore coverage"],
    steps: [
      step("Describe the problem", "Tell us what the unit is doing, and where it is."),
      step("We visit", "A technician comes to the property."),
      step("You hear what it needs", "We tell you what we found before any further work is booked."),
    ],
    faqs: [
      {
        q: "Is this the same as installation?",
        a: "No. Troubleshooting is a visit for a unit that is already in place and not working properly. Installation and uninstallation are booked separately.",
      },
    ],
  },
  {
    slug: "ac-buy-sell",
    title: "AC Buy & Sell",
    icon: "ac-trade",
    short: "Inquiries if you want to buy an air conditioner or sell one in Lahore.",
    summary:
      "AC buy and sell is an inquiry service. Tell the team if you want to sell a unit you are leaving behind, or buy one for the new property.",
    included: ["Buy inquiries", "Sell inquiries", "Lahore"],
    steps: [
      step("Say buy or sell", "Tell us which one you need."),
      step("Share the unit", "Type, and the area in Lahore."),
      step("We reply", "The AC team answers on WhatsApp or by phone."),
    ],
    faqs: [
      {
        q: "Do you quote a price on the website?",
        a: "No. Send the unit details and the team replies with what is possible.",
      },
    ],
  },
  {
    slug: "car-carrier",
    title: "Car Carrier",
    icon: "car",
    short: "Vehicle transport inside Lahore, with your home move or on its own.",
    summary:
      "Car carrier service moves a vehicle inside Lahore when you do not want to drive it yourself. It can travel with the household move or as its own job. Both addresses stay in the city.",
    included: ["Vehicle pickup in Lahore", "Transport planning", "Delivery to a Lahore address"],
    steps: [
      step("Share the vehicle", "Tell us the car, the pickup, and where it needs to go."),
      step("Confirm the timing", "We align the carrier with the rest of the move when there is one."),
      step("Deliver", "The vehicle is handed over at the agreed point."),
    ],
    faqs: [
      {
        q: "Can the car travel with the household goods?",
        a: "They are planned together when you want both. Send both details in the same quote request.",
      },
    ],
  },
  {
    slug: "goods-transportation",
    title: "Goods Transportation",
    icon: "truck",
    short: "Transport for packed goods, furniture, and commercial loads inside Lahore.",
    summary:
      "Goods transportation is the vehicle and the trip: packed household goods, furniture, or commercial loads moved from one Lahore address to another.",
    included: ["Trips inside Lahore", "Furniture and packed goods", "Commercial loads"],
    steps: [
      step("Describe the load", "Volume, weight, and anything fragile change the vehicle."),
      step("Fix the route", "Pickup, drop-off, and date."),
      step("Move it", "The load is carried and unloaded at the destination."),
    ],
    faqs: [
      {
        q: "Do you only move full households?",
        a: "No. A partial load, a few large pieces, or a commercial shipment can be quoted on its own.",
      },
    ],
  },
];

export const areas: Area[] = [
  {
    slug: "dha",
    name: "DHA All Phases",
    blurb: "House and villa moves across DHA phases, including furniture and AC work.",
    detail:
      "DHA moves are often full houses: more furniture, longer carries inside the phase, and AC units that need to come down before loading. We plan the crew around the phase and the property size.",
    notes: ["Houses and portions", "Furniture and beds", "AC removal and fitting", "Packing for a full home"],
  },
  {
    slug: "bahria-town",
    name: "Bahria Town",
    blurb: "Villa and home shifting in Bahria Town, with packing and careful loading.",
    detail:
      "Bahria Town homes tend to be larger, so the quote starts with the number of rooms, floors, and how much packing you want included. The distance to the other Lahore address is part of the plan.",
    notes: ["Villas and houses", "Full packing", "Heavy furniture", "Moves to other Lahore areas"],
  },
  {
    slug: "johar-town",
    name: "Johar Town",
    blurb: "Apartment and house moves in Johar Town, including kitchen packing.",
    detail:
      "Johar Town work is a mix of apartments and houses. Lifts, stairs, and street parking change the loading time, so those details belong in the quote.",
    notes: ["Apartments and houses", "Kitchen packing", "Same-day local moves", "Storage if the next home is not ready"],
  },
  {
    slug: "model-town",
    name: "Model Town",
    blurb: "Residential shifting in Model Town, close to our Township office.",
    detail:
      "Model Town is one of the established residential areas we cover. Our office is in Township near Model Bazar, so local moves from this side of the city are straightforward to schedule.",
    notes: ["Houses and portions", "Local Lahore moves", "Furniture handling", "Quick call-outs from Township"],
  },
  {
    slug: "wapda-town",
    name: "Wapda Town",
    blurb: "Home shifting and packing for Wapda Town houses and apartments.",
    detail:
      "Wapda Town moves are planned like other residential jobs in Lahore: packing, loading, and a clear drop-off. Tell us the floor and whether a lift is available.",
    notes: ["Home shifting", "Packing", "Floor and lift access", "Office moves nearby on request"],
  },
  {
    slug: "gulberg",
    name: "Gulberg",
    blurb: "Home and office moves in Gulberg, including after-hours office work.",
    detail:
      "Gulberg mixes homes and offices. Commercial moves here are often booked outside working hours so desks and files can move while the business is closed.",
    notes: ["Office shifting", "Apartment moves", "After-hours windows", "File and electronics handling"],
  },
  {
    slug: "garden-town",
    name: "Garden Town",
    blurb: "Residential packing and moving in Garden Town.",
    detail:
      "Garden Town is a residential coverage area for house shifting, kitchen packing, and local transport to other parts of Lahore.",
    notes: ["House shifting", "Kitchen and luggage packing", "Local delivery", "Bed dismantling"],
  },
  {
    slug: "askari",
    name: "Askari Colonies",
    blurb: "Moves in Askari colonies for apartments, portions, and houses.",
    detail:
      "Askari moves need the right entry details. Share the colony, block, and any gate timing when you request a quote so the crew arrives ready.",
    notes: ["Apartments and houses", "Gate and block details", "Packing", "AC uninstallation"],
  },
  {
    slug: "cantt",
    name: "Cantt",
    blurb: "Moving support in Lahore Cantt and nearby residential streets.",
    detail:
      "Cantt coverage includes residential shifting and goods transport. If access is time-bound, put that in the message so the schedule matches the gate or street rules.",
    notes: ["Residential moves", "Timed access", "Goods transport", "Storage between addresses"],
  },
];

export const faqs: Faq[] = [
  {
    q: "How early should I book a move in Lahore?",
    a: "A local apartment move can often be arranged within a few days. End-of-month dates and full houses need more notice so the crew and vehicle are reserved.",
  },
  {
    q: "What do you need for a quote?",
    a: "Pickup, drop-off, a moving date, the service you want, and a short note about the home or office. Photos of heavy or fragile pieces help the quote stay accurate.",
  },
  {
    q: "Do you pack kitchens and luggage?",
    a: "Yes. Kitchen packing covers crockery, glass, and appliances. Luggage packing covers clothes and personal belongings. Both can be booked on their own or with a full house shift.",
  },
  {
    q: "Can you remove and refit an air conditioner?",
    a: "Yes. AC uninstallation takes split and window units down before the move. AC installation fits them at the new property. Mention how many units you have.",
  },
  {
    q: "What if the new home is not ready?",
    a: "We can hold packed goods in storage and deliver when you have the keys. Tell us the likely gap so storage is part of the quote.",
  },
  {
    q: "Which areas do you cover?",
    a: "We provide house shifting in all major parts of Lahore, including DHA (all phases), Bahria Town, Johar Town, Model Town, Wapda Town, Gulberg, Garden Town, Askari colonies, and Cantt. Service is only inside Lahore, and it covers almost every area of the city.",
  },
  {
    q: "Do you move outside Lahore?",
    a: "No. Pickup and drop-off both need to be inside Lahore. Within the city, that is almost every area, not only the major ones listed.",
  },
  {
    q: "When can I call?",
    a: "The office line 0304-4361861 and WhatsApp are open 24 hours, 7 days a week. Email info@easymovepk.com if you would rather write.",
  },
];

export const projects: Project[] = [
  {
    title: "Family house shift",
    place: "DHA, Lahore",
    kind: "House shifting",
    text: "A full home move: packing, furniture, beds, and AC units planned as one job rather than separate errands.",
    points: ["Room packing", "Bed dismantling", "AC removal", "Same-crew delivery"],
  },
  {
    title: "Office relocation",
    place: "Gulberg, Lahore",
    kind: "Office shifting",
    text: "Desks, files, and electronics moved in a closed window so the team can work from the new office the next day.",
    points: ["After-hours loading", "Labeled file cartons", "Electronics handled separately", "Placement by desk plan"],
  },
  {
    title: "Across Lahore",
    place: "One Lahore address to another",
    kind: "House shifting",
    text: "A household moved inside the city, with both addresses, the date, and the vehicle agreed before anything is packed.",
    points: ["Pickup in Lahore", "Drop-off in Lahore", "Furniture protection", "Almost any area in the city"],
  },
  {
    title: "Hold between homes",
    place: "Township storage",
    kind: "Storage",
    text: "Goods packed and held when the next keys are not ready, then delivered once the new address can take them.",
    points: ["Pack before storage", "A clear hold period", "Delivery when you call", "Placement on arrival"],
  },
];

export const guides: Guide[] = [
  {
    slug: "before-the-crew-arrives",
    title: "What to do before the crew arrives",
    date: "4 Aug 2026",
    category: "House shifting",
    excerpt: "A short list so moving morning in Lahore starts with access, not a search for keys and cartons.",
    sections: [
      {
        heading: "Clear the path",
        paragraphs: [
          "Move floor mats, shoe racks, and loose items away from the door the crew will use. If the building has a lift, check the hours and book it if the management asks you to.",
          "Tell us about a long carry from the street. That single detail changes how many people should be on the job.",
        ],
      },
      {
        heading: "Set aside what stays with you",
        paragraphs: [
          "Keep documents, cash, jewellery, medicines, and chargers in a bag you carry yourself. Do not leave them in a carton that will be loaded first.",
        ],
      },
      {
        heading: "Defrost and unplug",
        paragraphs: [
          "Empty the fridge the day before if it is traveling. Split ACs that we will remove should be listed in the quote, including outdoor units.",
        ],
      },
    ],
  },
  {
    slug: "kitchen-packing-notes",
    title: "How we pack a kitchen",
    date: "19 Sep 2026",
    category: "Kitchen packing",
    excerpt: "Plates, glass, and oil bottles need a different carton than bedsheets. This is the order we use.",
    sections: [
      {
        heading: "Fragile pieces first",
        paragraphs: [
          "Plates are wrapped and stood on their edge. Glasses are wrapped one by one. Lids are taped to their jars when that keeps a set together.",
        ],
      },
      {
        heading: "Appliances",
        paragraphs: [
          "Cords are taped to the appliance. A microwave or food processor is not packed under a stack of books. If an item is very heavy, it is carried on its own.",
        ],
      },
      {
        heading: "Labels that help on arrival",
        paragraphs: [
          "Kitchen cartons are marked as kitchen, and the box with the kettle and a few plates is marked so it can be opened first.",
        ],
      },
    ],
  },
  {
    slug: "lahore-apartment-checklist",
    title: "A checklist for an apartment move in Lahore",
    date: "7 Nov 2026",
    category: "Local moving",
    excerpt: "Floors, lifts, and parking decide the quote as much as the number of rooms.",
    sections: [
      {
        heading: "Write down both buildings",
        paragraphs: [
          "Note the floor at pickup and at drop-off, and whether each building has a working lift. A fifth-floor walk-up is a different job from a ground portion.",
        ],
      },
      {
        heading: "Parking",
        paragraphs: [
          "If the vehicle cannot stop at the gate, say how far the carry is. Narrow streets in older blocks sometimes mean a smaller vehicle and an extra trip.",
        ],
      },
      {
        heading: "What to send with the quote",
        paragraphs: [
          "A room count, a moving date, and two or three photos of large furniture are enough for most apartment quotes. Add AC units if they move with you.",
        ],
      },
    ],
  },
];

export const pricingFactors = [
  {
    title: "Distance",
    text: "Both addresses are inside Lahore. The distance between them changes the quote.",
  },
  {
    title: "Volume",
    text: "Rooms, furniture, and cartons decide the vehicle and the crew. A studio and a full house are not the same job.",
  },
  {
    title: "Packing",
    text: "Kitchen, luggage, and full-home packing are optional. The quote includes only the packing you ask for.",
  },
  {
    title: "Access",
    text: "Floors without a lift, a long carry from the street, and tight stairs add time.",
  },
  {
    title: "Extra work",
    text: "AC removal, bed assembly, storage days, and a car carrier are quoted on top of the move when you need them.",
  },
  {
    title: "Timing",
    text: "We are available 24/7. A tight window or an end-of-month date should be in the request so the crew can be reserved.",
  },
];

export const processSteps = [
  { title: "Tell us the move", text: "Pickup, drop-off, date, and the service you need. Photos help." },
  { title: "Get a clear quote", text: "We review the details and confirm the work before the crew is booked." },
  { title: "Pack", text: "Kitchen, luggage, or the full home, using the packing you asked for." },
  { title: "Load and transport", text: "Furniture and cartons are loaded and carried to the new address in Lahore." },
  { title: "Unload and place", text: "We bring items in and set furniture where you want it." },
];

export const reasons = [
  {
    title: "Careful handling",
    text: "Furniture, glass, and appliances are carried and packed so the load arrives in the condition it left.",
  },
  {
    title: "Clear pricing",
    text: "The move is reviewed before the quote is confirmed. You see the work you are booking.",
  },
  {
    title: "24/7 availability",
    text: "Call or WhatsApp 0304-4361861 any day, including late loading windows.",
  },
  {
    title: "Lahore coverage",
    text: "Almost every area of Lahore, including DHA, Bahria Town, Johar Town, Gulberg, Cantt, and the rest of the city.",
  },
];

export const trust = [
  { value: "24/7", label: "Support", text: "Moving help day and night" },
  { value: "500+", label: "Homes shifted", text: "Residential moving experience" },
  { value: "Lahore", label: "Only this city", text: "Pickup and drop-off stay in Lahore" },
  { value: "Citywide", label: "Almost every area", text: "Major blocks and the rest of Lahore" },
];

export const propertyTypes = ["Apartment", "Portion", "House", "Villa", "Office", "Shop", "A few items only"];

export const siteContent = {
  company,
  services,
  areas,
  faqs,
  projects,
  guides,
  pricingFactors,
  processSteps,
  reasons,
  trust,
  propertyTypes,
};

export type SiteContent = typeof siteContent;
