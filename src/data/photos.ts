export type CrewPhoto = {
  src: string;
  alt: string;
  caption: string;
  services: string[];
};

export const crewPhotos: CrewPhoto[] = [
  {
    src: "/crew/sofa-truck.jpg",
    alt: "Easy Move PK crew carrying a wrapped sofa beside the branded truck",
    caption: "A wrapped sofa leaving the house, with the truck at the gate.",
    services: ["house-shifting", "loading", "goods-transportation"],
  },
  {
    src: "/crew/fridge-ramp.jpg",
    alt: "Crew rolling a wrapped fridge up the truck ramp",
    caption: "A fridge strapped and rolled up the ramp.",
    services: ["house-shifting", "loading"],
  },
  {
    src: "/crew/fridge-street.jpg",
    alt: "Crew loading a wrapped fridge from the street into the Easy Move truck",
    caption: "Street loading when the truck cannot sit at the door.",
    services: ["loading", "unloading", "goods-transportation"],
  },
  {
    src: "/crew/armchair.jpg",
    alt: "Two movers carrying a plastic-wrapped armchair out of a Lahore house",
    caption: "Furniture wrapped before it leaves the room.",
    services: ["house-shifting", "loading"],
  },
  {
    src: "/crew/blue-sofa.jpg",
    alt: "Two movers carrying a strapped, wrapped sofa across a courtyard",
    caption: "Sofas are strapped so the wrap stays on through the carry.",
    services: ["house-shifting"],
  },
  {
    src: "/crew/mattress-steps.jpg",
    alt: "Crew carrying a wrapped mattress down the front steps",
    caption: "Mattresses come out wrapped, even on a stair carry.",
    services: ["house-shifting", "bed-assembling"],
  },
  {
    src: "/crew/sofa-carry.jpg",
    alt: "Crew carrying a wrapped sofa while another mover brings cartons",
    caption: "Furniture and cartons move in the same trip.",
    services: ["house-shifting", "unloading"],
  },
  {
    src: "/crew/kitchen.jpg",
    alt: "Easy Move crew wrapping plates and glassware at a dining table",
    caption: "Plates and glass wrapped one piece at a time.",
    services: ["kitchen-packing", "luggage-packing"],
  },
  {
    src: "/crew/ac.jpg",
    alt: "Crew lifting a split air conditioner off the wall",
    caption: "Split units come off the wall before the room is cleared.",
    services: ["ac-installation", "ac-uninstallation", "ac-shifting", "ac-service-cleaning", "ac-troubleshooting", "ac-buy-sell"],
  },
  {
    src: "/crew/bed.jpg",
    alt: "Crew dismantling a wooden bed and covering the mattress",
    caption: "Beds are taken apart, and the hardware is bagged for the new room.",
    services: ["bed-assembling", "house-shifting"],
  },
  {
    src: "/crew/fan.jpg",
    alt: "Crew removing a ceiling fan before a house move",
    caption: "Ceiling fans come down when the room is being cleared.",
    services: ["house-shifting"],
  },
];

export function photosFor(slug: string) {
  return crewPhotos.filter((photo) => photo.services.includes(slug));
}
