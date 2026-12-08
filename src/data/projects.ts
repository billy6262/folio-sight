import type { Project } from "@/types";

// Screenshots are imported so Vite fingerprints and serves them as hashed assets.
import orcaMap from "@/assets/projects/orca-map.png";
import orcaCharts from "@/assets/projects/orca-charts.png";
import orcaReports from "@/assets/projects/orca-reports.png";
import cookbookEventBoard from "@/assets/projects/cookbook-event-board.png";
import cookbookPlanner from "@/assets/projects/cookbook-planner.png";
import cookbookRecipes from "@/assets/projects/cookbook-recipes.png";

export const projects: Project[] = [
  {
    slug: "orca-tracker",
    tier: "flagship",
    name: "Orca Tracker",
    tagline: "Predicting orca presence in the Puget Sound so vessel speed restrictions can be targeted rather than blanket.",
    summary:
      "A machine learning web application that predicts the probability of orca presence across 25 zones of the Puget Sound over a 48-hour horizon. Built as my computer science capstone, it uses the OpenAI API to parse 40,000+ free-text sighting reports from Orca Network into structured records, then trains a separate XGBoost classifier for each zone. Mean AUC across all zones and time buckets is 0.856.",
    period: "2025 · WGU Capstone",
    domain: "orca.amdorchak.top",
    badges: ["React", "Django", "XGBoost", "OpenAI API", "Docker"],
    tech: [
      {
        label: "Frontend",
        items: ["React 18", "Vite", "React Router", "Leaflet", "Recharts", "D3", "Bootstrap 5"],
      },
      {
        label: "Backend",
        items: ["Django", "Django REST Framework", "PostgreSQL", "Gunicorn", "Docker Compose"],
      },
      {
        label: "Data & ML",
        items: ["XGBoost", "pandas", "Jupyter", "OpenAI API", "SQL feature pipelines"],
      },
    ],
    links: [
      { label: "Live site", href: "https://orca.amdorchak.top", kind: "live" },
      { label: "Source", href: "https://github.com/billy6262/orca-tracker", kind: "source" },
      { label: "API docs", href: "https://orca.amdorchak.top/api/docs/", kind: "docs" },
    ],
    highlights: [
      "Each of the 25 zones gets its own binary classifier rather than one general model across all of them, which lets each model specialize in the movement patterns of that specific area. Separate sets of models cover each 6-hour prediction window.",
      "Generated absence reports supply the negative signal the raw data lacks. A zone is eligible if it has had no sighting in the last 2 hours and none in an adjacent zone in the last 3, and the generated reports are weighted by seasonal and hourly reporting averages for that zone. At a 1:3 ratio of sightings to absences this brings the training set to over 180,000 datapoints.",
      "Feature engineering breaks each timestamp into month, hour, day of week, and a sun-up flag, which separates seasonal movement from variation in how many people are around to file a report. SQL queries build rolling report counts for each zone, its immediate neighbors, and its second-degree neighbors to give the models some geospatial context.",
      "The OpenAI API handles the initial parse of the block-text reports into tabulated records, sorting each into one of 25 standardized zones and discarding entries too thin to identify zone, time, and species. Sampling put transcription accuracy at roughly 98%, which was judged to be within the margin of error for the task.",
      "Mean AUC of 0.856 across all zones and buckets. Calibration is the weaker result, and in the 0-6 hour bucket the model predicts about three times more sightings than actually occur, but a false negative is more costly than a false positive here, so the predictions still carry value.",
      "The public API is deliberately GET-only and the Django admin is disabled on the hosted build, so the exposed surface is a read path and nothing else.",
    ],
    sections: [
      {
        heading: "The problem",
        body: [
          "Noise pollution is one of the main pressures on the Southern Resident orca population, and commercial vessels are the largest emitters of marine noise. Research (Scott & Mayer, 2023) indicates that the decline in the resident population since the 1990s may be tied to increases in commercial marine traffic.",
          "The usual regulatory lever is a vessel speed restriction, and reductions in speed have been shown to have an appreciable effect on noise. The difficulty is deciding where to apply them. Restrictions are generally drawn from historical sighting density and then imposed seasonally or year-round across the whole area, which ends up covering a good deal of water the whales are not using at that time of year or that hour of the day.",
          "Conservation efforts of this sort have faced consistent criticism from commercial marine industry leaders, who allege that the restrictions placed on them severely restrict their ability to conduct commerce. In ports where marine traffic is a large share of the local economy that is a real cost, and in exchange the whales get less protection than the footprint of the restriction would suggest.",
        ],
      },
      {
        heading: "The approach",
        body: [
          "Rather than aggregating sightings into a static surface, the model treats presence as something to forecast. Reports are ingested continuously, features are built per zone and per time bucket, and an XGBoost classifier returns a probability of orca presence in each zone over the next 48 hours.",
          "The intended use is targeted rather than blanket restriction. A professional mariner can reduce speed in the zones where presence is actually likely, and a regulator has a defensible basis for drawing a narrower boundary. The scope of the project is limited to the predictive ability of the models and not their utility as a regulatory tool, as the barrier to evaluating the latter is too great.",
        ],
      },
      {
        heading: "Making crowd-sourced data usable",
        body: [
          "The data is provided by Orca Network, a volunteer organization focused on marine mammal conservation in the Puget Sound, who gave consent for its use. Their members report sightings as free text through the website, and the historical records are presented as blocks of text grouped by month, going back to 2003.",
          "The format is wildly inconsistent. Locations are usually given as landmarks rather than coordinates, and are often the location of the reporter rather than the animal. A variety of synonyms get used for the same species, and some reports identify a specific specimen by number instead. The only consistently reliable fields are date and time, since those are set when the report is submitted.",
          "Given the volume, tabulating the reports by hand was not an option. The OpenAI API is instructed to take each block of text, sort the sighting into one of 25 standardized zones, and record the time and species, discarding any entry without enough information to identify all three. That single step is what turned an unusable feed into something a gradient boosted tree can learn from.",
        ],
      },
      {
        heading: "Results",
        body: [
          "The initial approach used three 16-hour time windows and a single general classifier across all zones from the SKLearn library. It was not well suited to the dataset and produced an AUC low enough to be unusable. Swapping in an XGBoost classifier while leaving the rest of the approach unchanged returned very similar results, which indicated the problem was the approach and not the model.",
          "The redesign shortened the windows to 6 hours, gave each zone its own classifier, and introduced the generated absence reports so the models had negative signal to learn avoidance patterns from. That produced a mean AUC of 0.856 across all zones and buckets, which by most standards is considered good to excellent discriminatory ability.",
          "Accuracy is the weaker result. Outside of high-confidence predictions the model does not capture absences well, and the confusion matrix for the 0-6 hour bucket shows roughly three times more predicted sightings than actually occur. It does a fairly good job of not missing a sighting when there is one, though, and of the two possible miscalibrations a false negative is the more costly here, so the predictions remain of value.",
        ],
      },
      {
        heading: "What I would change",
        body: [
          "Report frequency is the main practical limitation. New reports currently arrive through an email inbox that is only sent weekly, and there are often a couple of days missing between them, so live predictions are frequently dated. Pulling from the Orca Network Facebook page, which carries the same information on a near-live basis, would address this. It had no effect on the statistical assessment of the models, but it matters a great deal for their function as an early warning system.",
          "On the models themselves, I suspect the 1:3 ratio of sightings to generated absences is responsible for the calibration problem, and that a more conservative 1:1 ratio would probably do better, though that would require further study to validate. Very little time was spent optimizing once a working approach was found. Given more time I think the current dataset could support roughly double the accuracy and an AUC at or near 0.90. The primary limiting factor in this study was time.",
        ],
      },
    ],
    screenshots: [
      {
        src: orcaMap,
        alt: "Map of the Puget Sound with zone polygons shaded by predicted orca presence, a column of time bucket buttons on the left, and a panel listing the top five zones by probability.",
        caption:
          "The map view. Zones are shaded by predicted presence for the selected bucket, and the panel lists the five highest-probability zones for that window, here Hood Canal at 88.3%. The buttons down the left step through the full 48-hour horizon in 6-hour increments.",
      },
      {
        src: orcaCharts,
        alt: "Two charts over a selectable date range: a bar chart of orca sightings by zone and a donut chart of sightings by hour of day.",
        caption:
          "Descriptive views over the historical record, covering 25,657 sightings in the range shown. The breakdown by hour is part of what motivated splitting the timestamp into separate hour and sun-up features for the model.",
      },
      {
        src: orcaReports,
        alt: "A list of individual orca sighting records, each showing zone, timestamp, count, direction of travel, and the time since the previous sighting.",
        caption:
          "The parsed report feed. Each record is what the ingestion stage produced out of a block of free text: zone, timestamp, count, direction, and the interval since the last sighting in that zone.",
      },
    ],
  },
  {
    slug: "easyecookbook",
    tier: "flagship",
    name: "EasyEcookBook",
    tagline: "A self-hosted cookbook that covers the whole process, from saving a recipe to coordinating who brings what.",
    summary:
      "A full-stack digital cookbook that covers the part of the process most recipe sites stop short of: planning a week of meals, generating a shopping list scaled to that plan, and coordinating a potluck among people who do not have accounts. The event planner is the feature that shaped the architecture, as supporting guests without accounts required moving permissions from the view level to the object level across the entire API.",
    period: "2025 — Present",
    domain: "cook.amdorchak.top",
    badges: ["TypeScript", "React", "Django 5", "PostgreSQL", "Docker"],
    tech: [
      {
        label: "Frontend",
        items: [
          "React 18",
          "TypeScript",
          "Vite",
          "Tailwind CSS",
          "TanStack Query",
          "React Router 7",
          "react-hook-form + Zod",
          "dnd-kit",
        ],
      },
      {
        label: "Backend",
        items: [
          "Django 5",
          "Django REST Framework",
          "PostgreSQL",
          "Postgres full-text search",
          "JWT auth",
          "MinIO (S3)",
        ],
      },
      {
        label: "Infrastructure",
        items: ["Docker Compose", "nginx", "GitHub Actions", "Automated dependency audits"],
      },
    ],
    links: [
      { label: "Live site", href: "https://cook.amdorchak.top", kind: "live" },
    ],
    highlights: [
      "Event dishes take one of three forms: a recipe linked from the cookbook, a custom entry for something that is not in it, or an open request where the coordinator asks for a category and leaves the choice to whoever claims it. A dish can be marked to allow multiple fulfillments when more than one person is contributing to it.",
      "Guests take part through an invite link rather than an account. Each participant is issued a UUID4 token scoped to the single event it was created for, passed in an X-Guest-Token header that middleware resolves to a participant record before the view runs.",
      "Invite links carry optional use limits and an expiry date, so a coordinator can hand out a link that stops working after a set number of people have joined or after the event has passed.",
      "Ingredients are claimed individually, against either a dish or one specific fulfillment of it, which lets two people splitting a dish divide the shopping between them without having to coordinate separately.",
      "Cook Mode strips the screen down to the current step and holds a screen wake lock so a tablet on the counter does not sleep partway through a recipe. Step progress is persisted locally, so closing the page does not lose your position.",
      "Object-level permissions across recipes, collections, and events, written per object rather than per endpoint. A later security pass over that work found and closed several IDOR holes and hardened the Django settings.",
    ],
    sections: [
      {
        heading: "Why build another recipe app",
        body: [
          "Recipe sites are generally optimized around finding a recipe once. The parts of the process that follow are mostly left to the person doing the cooking: deciding what to make over a week, turning that into a single shopping trip, remembering that the last batch needed ten more minutes, or splitting a holiday meal across several kitchens.",
          "This project covers that arc instead. Save the recipe, plan the week, generate the list scaled to it, cook from it, and record what happened. Each feature was added because the one before it left something unfinished.",
        ],
      },
      {
        heading: "The event planner",
        body: [
          "The event planner is the part of the application that most shaped its architecture. A coordinator creates an event, adds the dishes it needs, and shares an invite link. Dishes come in three forms: a recipe linked from the cookbook, a custom entry for something that is not in it, and an open request where the coordinator asks for a category, such as a salad or a dessert, and leaves the choice to whoever claims it. A dish can be marked as allowing multiple fulfillments when more than one person is contributing to it.",
          "Underneath the dishes, individual ingredients can be claimed against either a dish or one specific fulfillment of it. This is what allows two people splitting a single dish to divide the shopping between them without having to coordinate separately.",
          "The constraint that drove the design is that most of the people at a potluck will not create an account, and requiring them to is how the feature goes unused. Events are therefore reachable by invite link. Each participant is issued a UUID4 guest token scoped to that single event and passed in an X-Guest-Token header, which middleware resolves to a participant record before the view runs. A guest can claim a dish and check off ingredients, and gets none of the account-holder surface.",
          "That single requirement is what pushed permissions from the view level to the object level across the entire API. It is a larger surface to get right than endpoint-level checks, and a later security pass over that work found and closed several IDOR holes. That is the risk this approach carries, and the reason the checks are now written per object rather than per endpoint.",
        ],
      },
      {
        heading: "Keeping the interface out of the way",
        body: [
          "A good portion of the people using the event planner arrive from a text message, on a phone, having never seen the application before. The join page is therefore a single centered card that asks only for a name. There is no signup, no email verification, and no introduction to work through.",
          "The event board itself is one page. Dishes, participants, and the ingredients nobody has claimed yet are all visible without navigating anywhere, so someone can see what is still needed and claim it in a tap or two.",
          "Cook Mode is the other place this mattered. It reduces the screen to the current step and holds a screen wake lock so a tablet on the counter does not sleep partway through, with step progress persisted locally so closing the page does not lose your position.",
          "State is server-driven throughout. TanStack Query owns the cache and mutations invalidate only the keys they actually affect, which keeps the board consistent for everyone looking at it at the same time without any hand-written refresh logic.",
        ],
      },
      {
        heading: "What I would change",
        body: [
          "Notifications are the obvious gap. The signal handlers for participant joins and dish claims are wired up but currently do nothing, as sending mail on them would require a worker process and a queue the project does not run yet. For now a coordinator has to open the board to see what has changed, which is workable for a dinner party and would not be for anything larger.",
          "Guest tokens are stored in the client's localStorage, keyed per event. That is adequate for the threat model, since a token grants access to one event and nothing else, but it does mean a guest who clears their browser data loses their claims and has to rejoin through the invite link. Tying the token to a short confirmation link sent by email would fix it, which puts it behind the same missing mail infrastructure as the notifications.",
        ],
      },
    ],
    screenshots: [
      {
        src: cookbookEventBoard,
        alt: "Event board for a gathering called Pizza Night, showing invite link controls above a list of dishes tagged as open request, dish, or recipe, with claim buttons beside individual ingredients.",
        caption:
          "The event board. All three dish types are visible here — an open request, a custom dish, and a linked recipe — above the invite controls with their optional use limit and expiry. Ingredients carry their own claim buttons, which is what lets two contributors split a single dish between them.",
      },
      {
        src: cookbookPlanner,
        alt: "Meal planner page with an upcoming column, a ready-to-cook column, and saved meal templates, each card carrying a status badge reading Shopped, Planned, or Template.",
        caption:
          "The meal planner. Meals move through planned, shopped, and cooked, and the ready-to-cook column flags anything that was shopped for but left uncooked past a configurable number of days.",
      },
      {
        src: cookbookRecipes,
        alt: "Recipe library laid out as a card grid with cover images, tags, and per-card plan buttons, above a search field and category and tag filters.",
        caption:
          "The recipe library, with full-text search across titles and descriptions and filtering by category and tag. The plan button on each card is the entry point into the meal planner.",
      },
    ],
  },

  // ---------------------------------------------------------------- secondary

  {
    slug: "crown-vic-gauges",
    tier: "secondary",
    name: "Crown Vic Digital Gauge System",
    tagline: "Four ESP32s on a CAN bus, driving a mechanical speedometer cable.",
    summary:
      "A multi-node instrumentation system for a 2007 Crown Victoria. Sensor nodes read wheel speed, GPS, and engine senders and broadcast over a 500 kbps CAN backbone; a motor node closes the loop by spinning the original mechanical speedometer cable with a BLDC motor; a round LVGL touch display shows everything and logs to microSD.",
    badges: ["C++", "ESP-IDF", "CAN bus", "SimpleFOC", "LVGL"],
    tech: [
      { label: "Firmware", items: ["C / C++", "Arduino", "ESP-IDF 5.x", "TWAI (CAN)", "SimpleFOC", "TinyGPSPlus"] },
      { label: "Display", items: ["LVGL 9", "esp_lvgl_port", "Waveshare P4 BSP", "microSD logging"] },
      { label: "Hardware", items: ["ESP32", "SN65HVD230 transceivers", "VR speed sensor", "BLDC motor"] },
    ],
    links: [],
    highlights: [
      "A shared bus.h defines packed CAN frames, scaling, and node/parameter IDs as the single canonical contract every node compiles against.",
      "Classic CAN 2.0 at 500 kbps with one transceiver per node and 120 Ω termination at both ends; nodes broadcast, consumers listen, and configuration is peer messaging on a separate command/ack pair.",
      "The motor node converts CAN speed frames into closed-loop BLDC field-oriented control, so a stock mechanical gauge reads correctly from a digital source.",
    ],
  },
  {
    slug: "f100-radio",
    tier: "secondary",
    name: "1957 Ford F100 Bluetooth Radio",
    tagline: "A vintage dial face hiding a modern A2DP head unit.",
    summary:
      "An ESP32 Bluetooth head unit for a classic truck. The phone streams over A2DP to an I²S DAC, while a 320×480 display renders an ivory analog clock face with period-correct serif numerals and a scrolling track readout. Two rotary encoders handle volume and transport, and the radio sleeps and wakes off the car's ACC line.",
    badges: ["C++", "ESP32", "A2DP", "LovyanGFX", "I²S"],
    tech: [
      { label: "Firmware", items: ["C++", "Arduino", "ESP32 A2DP sink", "AVRCP", "Deep sleep (ext0)"] },
      { label: "Display", items: ["LovyanGFX", "ST7796S 320×480", "FT6336U capacitive touch"] },
      { label: "Hardware", items: ["ESP32-WROOM-32", "PCM5102A I²S DAC", "EC11 encoders", "12V→5V buck"] },
    ],
    links: [],
    highlights: [
      "Acts as the A2DP sink: the phone pushes AVRCP metadata and play state, and the radio sends transport commands and absolute volume back.",
      "Runs on constant 12 V with an analog ACC sense line through a divider and zener clamp, so it deep-sleeps with the key off and wakes on ext0 when the key turns.",
      "The whole UI is a drawn analog dial — hour and minute hands, no second hand, with a centre medallion carrying the scrolling title and artist.",
    ],
  },
  {
    slug: "homelab",
    tier: "secondary",
    name: "Self-Hosted Homelab",
    tagline: "Every site on this domain runs on hardware I administer.",
    summary:
      "The infrastructure behind orca.amdorchak.top, cook.amdorchak.top, and this portfolio. A Raspberry Pi running Apache2 reverse-proxies Dockerized application backends, TLS terminates against Cloudflare origin certificates, and a dynamic DNS client I wrote in C++ keeps the domain pointed at a residential connection.",
    badges: ["Linux", "Apache2", "Docker", "Cloudflare", "C++"],
    tech: [
      { label: "Edge", items: ["Apache2 reverse proxy", "Cloudflare origin TLS", "nftables", "WireGuard"] },
      { label: "Services", items: ["Docker Compose", "nginx", "PostgreSQL", "MinIO"] },
      { label: "Tooling", items: ["C++", "CMake", "vcpkg", "Debian"] },
    ],
    links: [],
    highlights: [
      "Custom Cloudflare DDNS client written in C++ with CMake and vcpkg — it watches the WAN address and updates the DNS record so a residential IP can host public services reliably.",
      "Apache2 fronts multiple independent application stacks on one host, each in its own Docker Compose project, with Cloudflare origin certificates so traffic is encrypted end to end.",
      "WireGuard and nftables provide remote administration without exposing management interfaces to the public internet.",
    ],
  },
  {
    slug: "package-router",
    tier: "secondary",
    name: "Christofides–Serdyukov Package Router",
    tagline: "A traveling salesman solver with a hand-built hash table underneath.",
    summary:
      "A delivery routing program that solves a constrained variant of the traveling salesman problem using the Christofides–Serdyukov approximation — minimum spanning trees, minimum-weight matching, and Eulerian cycles — to schedule packages across a fleet of trucks under deadline and capacity constraints.",
    period: "WGU C950",
    badges: ["Python", "Algorithms", "Data structures"],
    tech: [
      { label: "Implementation", items: ["Python", "Custom hash table", "Graph / edge modeling", "Recursion"] },
    ],
    links: [],
    highlights: [
      "Chaining hash table implemented from scratch — no dict — for package lookup by ID with the required insert and lookup interface.",
      "Builds the distance graph from CSV inputs and constructs tours via Eulerian cycles over the matched spanning tree.",
      "Enforces real constraints: delivery deadlines, truck capacity, packages restricted to specific trucks, and one address that is not corrected until partway through the day.",
    ],
  },
  {
    slug: "coursework",
    tier: "secondary",
    name: "Spring Boot API & ESP32 Sensor Probe",
    tagline: "Smaller builds from coursework and the workbench.",
    summary:
      "A Java Spring Boot REST backend built for WGU D288, and a pair of ESP32 sketches implementing a UDP request/response temperature probe — a sensor node that answers on demand rather than polling, keeping the radio asleep between reads.",
    badges: ["Java", "Spring Boot", "C++", "Arduino", "UDP"],
    tech: [
      { label: "Spring Boot", items: ["Java", "Spring Boot", "REST APIs", "MySQL"] },
      { label: "Sensor probe", items: ["C++", "Arduino", "ESP32", "UDP sockets"] },
    ],
    links: [],
    highlights: [
      "Spring Boot service exposing a REST API over a relational schema, developed against a GitLab CI workflow.",
      "The temperature probe splits into a requester and a reader sketch, so the sensor only wakes and transmits when something asks — the difference between days and months on a battery.",
    ],
  },
];

export const flagshipProjects = projects.filter((p) => p.tier === "flagship");
export const secondaryProjects = projects.filter((p) => p.tier === "secondary");

export function getProjectBySlug(slug: string | undefined): Project | undefined {
  return projects.find((p) => p.slug === slug);
}
