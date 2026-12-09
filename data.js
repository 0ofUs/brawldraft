/* =====================================================================
   BrawlDraft — META + COUNTER DATA
   This is the ONLY file you need to edit when the meta changes.
   Open it in Notepad (or VS Code), change names/lists, save, refresh the page.

   Rules for editing:
   - Brawler names must match the "brawlers" list at the bottom exactly
     (e.g. "Mr. P", "R-T", "8-Bit", "Larry & Lawrie", "Thunder Frogs").
   - Keep the quotes and commas. If the page goes blank after an edit,
     you probably deleted a comma or quote (press F12 > Console to see the line).
   ===================================================================== */

window.BRAWL_DATA = {

  // Change this when you update the lists below.
  updated: "2026-12-09",

  sources: [
    "Brawl Planet tier list (win rates, all modes, Dec 9 2026)",
    "BrawlMetrics tier list (5M battles, Dec 9 2026)",
    "Brawl-Up tier list (meta index, Dec 9 2026)",
    "bobby - brawl stars: 'The ENTIRE Meta Explained in 10 Minutes' (YouTube, Dec 8 2026)",
    "Brawler roster + icons: Brawlify (brawlify.com)"
  ],

  /* ---------------------------------------------------------------
     OVERALL TIERS (all modes). Blend of the 3 stat sites + bobby's
     ranked picks. Move names between rows to change a tier.
     --------------------------------------------------------------- */
  tiers: {
    S: ["Vince", "Thunder Frogs", "Lou", "Mandy", "Amber", "Cosmo"],
    A: ["Nori", "Rico", "Ruffs", "Surge", "Brock", "Najia", "Bolt", "Hank", "R-T", "Starr Nova",
        "Melodie", "Chester", "Griff", "Stu", "Janet", "Mina", "Moe", "Doug", "Gale", "Draco"],
    B: ["Mr. P", "Chuck", "Gray", "Lumi", "Finx", "Ash", "Pierce", "Trunk", "Glowy", "Squeak", "Bo",
        "Shade", "Gigi", "Lola", "Gus", "Alli", "Wendy", "Bibi", "Kaze", "Damian", "Juju", "Clancy",
        "Sirius", "Carl", "Angelo", "Mortis", "Nani"],
    C: ["Pearl", "Emz", "Maisie", "8-Bit", "Buster", "Colette", "Willow", "Sam", "Meeple", "Ziggy",
        "Bull", "Colt", "Belle", "Kit", "Rosa", "Mico", "Bea", "Spike", "Jessie", "Piper", "Cordelius",
        "Pam", "Edgar", "El Primo", "Fang", "Jae-Yong", "Charlie", "Max"],
    D: ["Sprout", "Kenji", "Berry", "Otis", "Sandy", "Ollie", "Shelly", "Frank", "Darryl",
        "Larry & Lawrie", "Tara", "Eve", "Tick", "Buzz", "Grom", "Jacky", "Penny", "Bonnie", "Nita",
        "Lily", "Poco", "Byron", "Meg", "Barley", "Leon", "Dynamike", "Gene", "Crow"]
  },

  /* ---------------------------------------------------------------
     PER-MODE META (ranked 3v3 modes).
     top  = best picks in this mode right now
     good = strong mode-specific picks
     bans = what to ban (in order)
     tips = short draft tips shown on screen
     --------------------------------------------------------------- */
  modes: {
    "Gem Grab": {
      top:  ["Vince", "Thunder Frogs", "Lou", "Amber", "Wendy", "Bolt"],
      good: ["Chester", "Janet", "Ruffs", "Stu", "Surge", "Griff", "Gale", "Cosmo", "Rico", "Mortis"],
      bans: ["Vince", "Lou", "Amber"],
      tips: ["Other team has first pick? Ban Vince.",
             "Pair a control brawler with an anti-tank (e.g. Amber/Thunder Frogs/Janet + Lou/Surge/Chester)."]
    },
    "Brawl Ball": {
      top:  ["Thunder Frogs", "Vince", "Lou", "Amber", "Cosmo"],
      good: ["Chester", "Stu", "Surge", "Bolt", "Mandy", "Draco", "Hank", "Ruffs", "Griff", "Max"],
      bans: ["Vince", "Lou", "Amber"],
      tips: ["Other team has first pick? Ban Vince.",
             "Pair control + anti-tank. If a teammate already has Lou, take a control brawler."]
    },
    "Hot Zone": {
      top:  ["Vince", "Thunder Frogs", "Amber", "Lou", "Hank"],
      good: ["Wendy", "Draco", "Glowy", "Stu", "Ruffs", "Surge", "Chester", "Griff", "Tick"],
      bans: ["Vince", "Lou", "Amber"],
      tips: ["Other team has first pick? Ban Vince.",
             "Control + anti-tank pairs win zones."]
    },
    "Heist": {
      top:  ["Nori", "Vince", "Hank", "R-T", "8-Bit", "Colette"],
      good: ["Colt", "Darryl", "Nita", "Mico", "Brock", "Maisie", "Melodie", "Edgar", "Carl", "Gigi", "Thunder Frogs", "Bull"],
      bans: ["Vince", "Nori", "8-Bit"],
      tips: ["Ban Vince, then Nori or 8-Bit.",
             "If YOU have first pick, ban Colette (she counters both Nori and 8-Bit).",
             "Heist picks are about raw safe damage."]
    },
    "Bounty": {
      top:  ["Mandy", "Najia", "Vince", "Nani", "Cosmo", "Wendy"],
      good: ["Brock", "Angelo", "Gus", "Belle", "Pierce", "Gray", "Piper", "Byron", "Squeak", "Thunder Frogs", "Bolt", "Fang"],
      bans: ["Vince", "Mandy", "Najia"],
      tips: ["Ban Vince + Mandy or Najia.",
             "Late pick Nani is very strong (Mandy and the other snipers aren't good into her) unless they have Max or Mortis.",
             "Facing Brock? Max. Facing a squishy sniper comp? Mortis.",
             "Don't take Brock early: assassins and Max counter him."]
    },
    "Knockout": {
      top:  ["Mandy", "Najia", "Vince", "Nani", "Thunder Frogs", "Cosmo"],
      good: ["Brock", "Angelo", "Gus", "Belle", "Pierce", "Gray", "Piper", "R-T", "Pearl", "Byron", "Squeak", "Wendy", "Fang"],
      bans: ["Vince", "Mandy", "Najia"],
      tips: ["Ban Vince + Mandy or Najia.",
             "R-T and Pearl are great late in Knockout rounds (high HP + damage).",
             "Late pick Nani beats the other snipers unless they have Max or Mortis.",
             "Facing Brock? Max."]
    }
  },

  /* ---------------------------------------------------------------
     MAPS per mode -> map type: "open" (long range wins),
     "closed" (lots of walls/bushes: throwers/short range win),
     "mixed", or null = not sure (set it if you know).
     --------------------------------------------------------------- */
  maps: {
    "Gem Grab": {
      // new in the November 2026 update:
      "Emotional Detachment": null, "Don't Leaf Me": null, "Ravenous Rapids": null,
      "Hard Rock Mine": "mixed", "Crystal Arcade": "mixed", "Deathcap Trap": "mixed", "Gem Fort": "closed",
      "Undermine": "mixed", "Double Swoosh": "closed", "Rustic Arcade": "mixed", "Open Space": "open",
      "Lilygear Lake": null, "Local Restaurants": null, "On A Roll": null, "Storage Sector": null,
      "Whisper Vale": null, "Extreme Nonchalance": null, "Atlas": null, "Afterparty": null,
      "Railroad Robbery": null, "Snake Pit": null, "Fortress Fall": null, "Picturesque": null,
      "Satomi Springs": null, "Ancestral Roots": null, "Bottom Two": null, "Let Me Dance": null, "Dungeon Train": null
    },
    "Brawl Ball": {
      // new in the November 2026 update:
      "Human Nature": null, "Passing Through": null, "Front Tackle": null,
      "Backyard Bowl": "mixed", "Triple Dribble": "mixed", "Pinhole Punt": "open", "Sneaky Fields": "closed",
      "Super Beach": "mixed", "Pinball Dreams": "mixed", "Center Stage": "mixed", "Beach Ball": "open",
      "Sunny Soccer": "closed", "Priceless Cactus": null, "Rooftop Runners": null, "Grass Knot": null,
      "Spiraling Out": null, "Sidetrack": null, "Flute Chutes": null, "Grab The Moment": null,
      "Singed Earth": null, "Nutmeg": null, "Goalies": null, "No Good Deed": null, "Bustling Business": null,
      "Deadlock": null, "In Demand": null, "Pump It Up": null
    },
    "Hot Zone": {
      // new in the November 2026 update:
      "Framework": null, "Sectioned": null, "Sunken Harbor": null,
      "Open Business": "mixed", "Parallel Plays": "mixed", "Ring Of Fire": "mixed", "Dueling Beetles": "mixed",
      "Open Zone": "open", "Fishing Bed": null, "Abracadabra": null, "In The Liminal": null, "Playmaker": null,
      "Back Shuffle": null, "Zone Splitting": null, "Ticket To Die": null, "Tax Evasion": null,
      "Golden Bay": null, "Hyacinth House": null, "Reach For The Stars": null, "Under Pressure": null, "Tread Carefully": null
    },
    "Heist": {
      // new in the November 2026 update:
      "Printstream": null, "Fires Across": null, "On The Lookout": null,
      "Kaboom Canyon": "mixed", "Safe Zone": "open", "Hot Potato": "closed", "Bridge Too Far": "mixed",
      "Pit Stop": "mixed", "Gg 2.0": null, "Plain Text": null, "Subway Turfers": null, "Zip Zap Zoom": null,
      "Corner Cave": null, "All Things Wicked": null, "Photic Doom": null, "Aridity": null, "Quintillion": null,
      "Tuning Fork": null, "Perpetual Motion": null, "Eating Good": null, "Hot Tubs": null, "Jedna": null
    },
    "Bounty": {
      // new in the November 2026 update:
      "Endothermic Shift": null, "Eye Of The Beholder": null, "Sudden Movement": null,
      "Shooting Star": "open", "Hideout": "closed", "Layer Cake": "mixed", "Dry Season": "mixed",
      "No Excuses": null, "Dont Turn Around": null, "Side By Side": null, "Brace For Impact": null,
      "Starrburst": null, "Wall Hugging": "closed", "Choral Chambers": null, "Watermelons": null,
      "Hit And Run": null, "Supercut": null, "Tasty Berry": null, "Alchemy": null
    },
    "Knockout": {
      // new in the November 2026 update:
      "Sound Waves": null, "Dry Run": null, "Pincer Movement": null,
      "Goldarm Gulch": "mixed", "Belles Rock": "mixed", "Deep End": "mixed", "Flaring Phoenix": "mixed",
      "Flowing Springs": "mixed", "New Perspective": "mixed", "Out In The Open": "open",
      "Healthy Middle Ground": null, "New Horizons": null, "Four Levels": null, "Double Decker": null,
      "Streets With No Name": null, "Think Ahead": null, "Call Of The Water": null, "Party For You": null,
      "Chivalry": null, "Konnakol": null, "Pinned Down": null, "Opening Move": null, "Crab Claws": null,
      "Please Remain Standing": null, "Jungle Top": null, "Leaping Dogs": null, "Stroke Of Luck": null
    }
  },

  /* Map picture ids (brawlify.com/maps/<id>). Optional: a map without an id just shows its name. */
  mapIds: {
    "Hard Rock Mine": 15001319, "Crystal Arcade": 15000008, "Deathcap Trap": 15000009, "Gem Fort": 15000010,
    "Undermine": 15001321, "Double Swoosh": 15001320, "Rustic Arcade": 15000343, "Open Space": 15000499,
    "Lilygear Lake": 15000931, "Local Restaurants": 15000932, "On A Roll": 15001026, "Storage Sector": 15001027,
    "Whisper Vale": 15001051, "Extreme Nonchalance": 15001052, "Atlas": 15001089, "Afterparty": 15001090,
    "Railroad Robbery": 15001123, "Snake Pit": 15001171, "Fortress Fall": 15001172, "Picturesque": 15001208,
    "Satomi Springs": 15001209, "Ancestral Roots": 15001246, "Bottom Two": 15001274, "Let Me Dance": 15001275,
    "Dungeon Train": 15001332, "Backyard Bowl": 15000024, "Triple Dribble": 15001312, "Pinhole Punt": 15000026,
    "Sneaky Fields": 15001311, "Super Beach": 15000051, "Pinball Dreams": 15000118, "Center Stage": 15000132,
    "Beach Ball": 15001310, "Sunny Soccer": 15000144, "Priceless Cactus": 15000928, "Rooftop Runners": 15000929,
    "Grass Knot": 15001020, "Spiraling Out": 15001021, "Sidetrack": 15001053, "Flute Chutes": 15001093,
    "Grab The Moment": 15001094, "Singed Earth": 15001167, "Nutmeg": 15001168, "Goalies": 15001204,
    "No Good Deed": 15001205, "Bustling Business": 15001270, "Deadlock": 15001271, "In Demand": 15001330,
    "Pump It Up": 15001331, "Open Business": 15000292, "Parallel Plays": 15000293, "Ring Of Fire": 15000300,
    "Dueling Beetles": 15000306, "Open Zone": 15000527, "Fishing Bed": 15000927, "Abracadabra": 15001022,
    "In The Liminal": 15001023, "Playmaker": 15001057, "Back Shuffle": 15001092, "Zone Splitting": 15001125,
    "Ticket To Die": 15001126, "Tax Evasion": 15001165, "Golden Bay": 15001202, "Hyacinth House": 15001203,
    "Reach For The Stars": 15001268, "Under Pressure": 15001269, "Tread Carefully": 15001329, "Kaboom Canyon": 15000018,
    "Safe Zone": 15000019, "Hot Potato": 15000053, "Bridge Too Far": 15000072, "Pit Stop": 15000137,
    "Gg 2.0": 15000900, "Plain Text": 15000933, "Subway Turfers": 15001024, "Zip Zap Zoom": 15001062,
    "Corner Cave": 15001063, "All Things Wicked": 15001098, "Photic Doom": 15001099, "Aridity": 15001169,
    "Quintillion": 15001170, "Tuning Fork": 15001206, "Perpetual Motion": 15001207, "Eating Good": 15001245,
    "Hot Tubs": 15001272, "Jedna": 15001273, "Shooting Star": 15000005, "Hideout": 15000022,
    "Layer Cake": 15000082, "Dry Season": 15000083, "No Excuses": 15000295, "Dont Turn Around": 15000553,
    "Side By Side": 15000554, "Brace For Impact": 15000935, "Starrburst": 15001067, "Wall Hugging": 15001175,
    "Choral Chambers": 15001176, "Watermelons": 15001219, "Hit And Run": 15001220, "Supercut": 15001287,
    "Tasty Berry": 15001288, "Alchemy": 15001336, "Goldarm Gulch": 15001316, "Belles Rock": 15001317,
    "Deep End": 15000429, "Flaring Phoenix": 15000440, "Flowing Springs": 15000502, "New Perspective": 15000528,
    "Out In The Open": 15001318, "Healthy Middle Ground": 15000581, "New Horizons": 15000703, "Four Levels": 15000734,
    "Double Decker": 15001018, "Streets With No Name": 15001019, "Think Ahead": 15001058, "Call Of The Water": 15001059,
    "Party For You": 15001095, "Chivalry": 15001127, "Konnakol": 15001173, "Pinned Down": 15001179,
    "Opening Move": 15001210, "Crab Claws": 15001211, "Please Remain Standing": 15001247, "Jungle Top": 15001276,
    "Leaping Dogs": 15001277, "Stroke Of Luck": 15001333
  },

  /* ---------------------------------------------------------------
     HARD COUNTERS: enemy -> [ [counter pick, short reason], ... ]
     These are shown first and weigh the most. Add/remove freely.
     (Entries marked "guess" are newer brawlers with less data.)
     --------------------------------------------------------------- */
  counters: {
    "Shelly":        [["Piper", "outranges her"], ["Mandy", "outranges her"], ["Barley", "hits her over walls"], ["Brock", "kites her from range"]],
    "Colt":          [["Edgar", "jumps the squishy Colt"], ["Mortis", "dashes onto him"], ["Bull", "eats shots, kills up close"], ["Kenji", "dives his low HP"]],
    "Bull":          [["Colette", "% damage shreds tanks"], ["Lou", "freezes his charge"], ["Shelly", "out-bursts him up close"], ["Cordelius", "isolates and kills tanks"]],
    "Brock":         [["Max", "bobby: facing Brock, always Max"], ["Mortis", "dives him"], ["Edgar", "jumps him"], ["Mico", "jumps on him"]],
    "Rico":          [["Edgar", "jumps over his bounces"], ["Bibi", "tanks shots, knocks back"], ["Darryl", "rolls onto him"], ["Kenji", "dives him"]],
    "Spike":         [["Edgar", "jumps the squishy"], ["Mico", "jumps him"], ["Leon", "sneaks up on him"], ["Fang", "dives him"]],
    "Barley":        [["Mortis", "dashes onto throwers"], ["Edgar", "jumps throwers"], ["Mico", "jumps throwers"], ["Piper", "snipes him in the open"]],
    "Jessie":        [["Mortis", "kills her + turret fast"], ["Edgar", "jumps her"], ["Emz", "clears turret and her"]],
    "Nita":          [["Colette", "shreds the bear"], ["Shelly", "bursts Nita + bear"], ["Emz", "hits Nita and bear together"]],
    "Dynamike":      [["Mortis", "dashes onto throwers"], ["Edgar", "jumps throwers"], ["Stu", "dashes over his bombs"], ["Mico", "jumps throwers"]],
    "El Primo":      [["Colette", "% damage shreds tanks"], ["Lou", "freezes him"], ["Shelly", "point-blank burst"], ["Gale", "knocks him away"]],
    "Mortis":        [["Shelly", "point-blank burst"], ["Bull", "out-bursts him"], ["Jacky", "pulls and melts him"], ["Gale", "knocks him back"]],
    "Crow":          [["Bull", "too tanky for poison"], ["Edgar", "jumps the squishy Crow"], ["Shelly", "bursts him"]],
    "Poco":          [["Crow", "poison cuts healing"], ["Wendy", "grenade stops healing"], ["El Primo", "Poco can't stop him"], ["Edgar", "out-damages his heals"]],
    "Bo":            [["Piper", "outranges him"], ["Mandy", "outranges him"], ["Brock", "outranges him"]],
    "Piper":         [["Edgar", "jumps her"], ["Mortis", "dives her"], ["Mico", "jumps her"], ["Leon", "sneaks onto her"]],
    "Pam":           [["Crow", "poison cuts heals"], ["Colette", "shreds her big HP"], ["Edgar", "jumps her"]],
    "Tara":          [["Bull", "bursts her"], ["Darryl", "rolls in and bursts"], ["Edgar", "jumps her"]],
    "Darryl":        [["Colette", "% damage shreds tanks"], ["Shelly", "point-blank burst"], ["Cordelius", "isolates tanks"], ["Lou", "freezes his roll"]],
    "Penny":         [["Mortis", "dives her"], ["Edgar", "jumps her"], ["Stu", "dashes in"]],
    "Frank":         [["Colette", "% damage shreds tanks"], ["Lou", "freezes his windup"], ["Shelly", "bursts him"], ["Cordelius", "isolates tanks"]],
    "Gene":          [["Edgar", "jumps him"], ["Bull", "bursts him"], ["Mortis", "dives him"]],
    "Tick":          [["Mortis", "dashes onto throwers"], ["Edgar", "jumps throwers"], ["Mico", "jumps throwers"], ["Stu", "dashes onto him"]],
    "Leon":          [["Bo", "mines + reveal"], ["Trunk", "ants reveal him"], ["Shelly", "bursts him"], ["Bull", "out-bursts him"]],
    "Rosa":          [["Colette", "% damage shreds tanks"], ["Emz", "slows and pierces"], ["Cordelius", "isolates tanks"], ["Lou", "freezes her"]],
    "Carl":          [["Bull", "bursts him"], ["Mortis", "dives him"], ["Edgar", "jumps him"]],
    "Bibi":          [["Colette", "% damage shreds tanks"], ["Cordelius", "isolates tanks"], ["Lou", "freezes her"], ["Emz", "keeps her away"]],
    "8-Bit":         [["Colette", "bobby: Colette counters 8-Bit"], ["Edgar", "jumps him"], ["Mortis", "dives him"], ["Mico", "jumps him"]],
    "Sandy":         [["Bo", "reveals the sandstorm"], ["Trunk", "ants reveal hidden foes"], ["Mandy", "outranges him"]],
    "Bea":           [["Edgar", "jumps her"], ["Mortis", "dives her"], ["Mico", "jumps her"]],
    "Emz":           [["Piper", "outranges her"], ["Brock", "outranges her"], ["Belle", "outranges her"]],
    "Mr. P":         [["Nori", "bobby: dives control brawlers"], ["Edgar", "jumps him"], ["Mortis", "dives him"]],
    "Max":           [["Lou", "freezes the speedster"], ["Gale", "knocks her away"], ["Frank", "Max can't out-damage him"]],
    "Jacky":         [["Colette", "% damage shreds tanks"], ["Emz", "keeps her away"], ["Lou", "freezes her"]],
    "Gale":          [["Piper", "outranges him"], ["Belle", "outranges him"], ["Mandy", "outranges him"]],
    "Nani":          [["Max", "bobby: Max beats Nani"], ["Mortis", "bobby: dives Nani"], ["Edgar", "jumps her"]],
    "Sprout":        [["Stu", "bobby: dash + wall break beats Sprout"], ["Mortis", "dashes onto throwers"], ["Edgar", "jumps throwers"], ["Mico", "jumps throwers"]],
    "Surge":         [["Gale", "knocks him back"], ["Piper", "outranges him early"], ["Edgar", "jumps him"]],
    "Colette":       [["Edgar", "jumps her"], ["Mortis", "dives her"], ["Mandy", "outranges her"]],
    "Amber":         [["Mortis", "bobby: Amber has no stun vs assassins"], ["Edgar", "jumps her"], ["Melodie", "dives her"], ["Nori", "dives control brawlers"]],
    "Lou":           [["Mandy", "outranges him"], ["Piper", "outranges him"], ["Barley", "throws over walls"]],
    "Byron":         [["Edgar", "jumps him"], ["Mortis", "dives him"], ["Mico", "jumps him"], ["Crow", "poison cuts heals"]],
    "Edgar":         [["Shelly", "shreds him when he jumps"], ["Bull", "out-bursts him"], ["Bibi", "knocks him back"], ["Jacky", "pulls and melts him"]],
    "Ruffs":         [["Edgar", "jumps him"], ["Mortis", "dives him"], ["Nori", "dives control brawlers"]],
    "Stu":           [["Gale", "knocks him back"], ["Lou", "freezes him"], ["Shelly", "bursts him"], ["Cosmo", "trap blocks dashes"]],
    "Belle":         [["Edgar", "jumps her"], ["Mortis", "dives her"], ["Fang", "bobby: she has no stun"]],
    "Squeak":        [["Edgar", "jumps him"], ["Mortis", "dives him"], ["Mico", "jumps him"]],
    "Grom":          [["Mortis", "dashes onto throwers"], ["Edgar", "jumps throwers"], ["Mico", "jumps throwers"], ["El Primo", "Grom can't hit him"]],
    "Buzz":          [["Shelly", "bursts him"], ["Bull", "out-bursts him"], ["Rosa", "tanks and punches"]],
    "Griff":         [["Piper", "outranges him"], ["Edgar", "jumps him"], ["Mortis", "dives him"]],
    "Ash":           [["Colette", "% damage shreds tanks"], ["Lou", "freezes him"], ["Emz", "keeps him away"], ["Shelly", "bursts him"]],
    "Meg":           [["Colette", "% damage shreds the mech"], ["Lou", "freezes her"], ["Emz", "keeps her away"]],
    "Lola":          [["Edgar", "jumps her"], ["Mortis", "dives her"], ["Bull", "bursts her"]],
    "Fang":          [["Shelly", "bursts him"], ["Bull", "out-bursts him"], ["Bibi", "knocks him back"], ["Lou", "freezes his dash"]],
    "Eve":           [["Edgar", "jumps her"], ["Mortis", "dives her"], ["Mico", "jumps her"]],
    "Janet":         [["Edgar", "jumps her"], ["Mortis", "dives her"], ["Mico", "jumps her"]],
    "Bonnie":        [["Edgar", "jumps her"], ["Mico", "jumps her"], ["Bull", "out-bursts Clyde"]],
    "Otis":          [["Piper", "outranges him"], ["Brock", "outranges him"], ["Mandy", "outranges him"]],
    "Sam":           [["Shelly", "bursts him"], ["Bull", "out-bursts him"], ["Gale", "knocks him back"]],
    "Gus":           [["Edgar", "jumps him"], ["Mortis", "dives him"], ["Mico", "jumps him"]],
    "Buster":        [["Barley", "lobs over his shield"], ["Colette", "% damage shreds tanks"], ["Lou", "freezes him"]],
    "Chester":       [["Edgar", "jumps him"], ["Piper", "outranges him"], ["Mandy", "outranges him"]],
    "Gray":          [["Edgar", "jumps him"], ["Mortis", "dives him"], ["Mico", "jumps him"]],
    "Mandy":         [["Nani", "bobby: Mandy isn't good into Nani"], ["Mortis", "dives her"], ["Edgar", "jumps her"], ["Max", "closes the gap fast"]],
    "R-T":           [["Edgar", "jumps him"], ["Mortis", "dives him"], ["Fang", "dives him"]],
    "Willow":        [["Mortis", "dashes onto throwers"], ["Edgar", "jumps throwers"], ["Mico", "jumps throwers"]],
    "Maisie":        [["Piper", "outranges her"], ["Barley", "hits her over walls"], ["Sprout", "hits her over walls"]],
    "Hank":          [["Colette", "% damage shreds tanks"], ["Lou", "freezes him"], ["Emz", "keeps him away"], ["Surge", "anti-tank damage"]],
    "Cordelius":     [["Shelly", "bursts him"], ["Bull", "out-bursts him"], ["Gale", "knocks him back"]],
    "Doug":          [["Crow", "poison cuts heals"], ["Colette", "% damage"], ["Wendy", "grenade stops healing"]],
    "Pearl":         [["Edgar", "jumps her"], ["Mortis", "dives her"], ["Piper", "outranges her"]],
    "Chuck":         [["Edgar", "jumps him"], ["Mortis", "dives him"], ["Mico", "jumps him"]],
    "Charlie":       [["Edgar", "jumps her"], ["Bull", "bursts her"], ["Piper", "outranges her"]],
    "Mico":          [["Shelly", "bursts him"], ["Bull", "out-bursts him"], ["Rosa", "tanks and punches"]],
    "Kit":           [["Shelly", "bursts him"], ["Bull", "out-bursts him"], ["Rosa", "tanks and punches"]],
    "Larry & Lawrie":[["Mortis", "dashes onto throwers"], ["Edgar", "jumps throwers"], ["Mico", "jumps throwers"]],
    "Melodie":       [["Shelly", "bursts her"], ["Bull", "out-bursts her"], ["Gale", "knocks her back"], ["Cosmo", "trap blocks dashes"]],
    "Angelo":        [["Edgar", "jumps him"], ["Mortis", "dives him"], ["Mico", "jumps him"]],
    "Draco":         [["Colette", "% damage shreds tanks"], ["Lou", "freezes him"], ["Cordelius", "isolates tanks"]],
    "Lily":          [["Shelly", "bursts her"], ["Bull", "out-bursts her"], ["Gale", "knocks her back"]],
    "Berry":         [["Crow", "poison cuts heals"], ["Wendy", "grenade stops healing"], ["Mortis", "dives him"]],
    "Clancy":        [["Edgar", "jumps him"], ["Mortis", "dives him"], ["Mandy", "outranges him"]],
    "Moe":           [["Shelly", "bursts him"], ["Bull", "out-bursts him"], ["Gale", "knocks him back"]],
    "Kenji":         [["Shelly", "bursts him"], ["Bull", "out-bursts him"], ["Gale", "knocks him back"], ["Lou", "freezes him"]],
    "Shade":         [["Shelly", "bursts it"], ["Bull", "out-bursts it"], ["Lou", "freezes it"]],
    "Juju":          [["Mortis", "dashes onto throwers"], ["Edgar", "jumps throwers"], ["Mico", "jumps throwers"]],
    "Meeple":        [["Mortis", "dashes onto throwers"], ["Edgar", "jumps throwers"], ["Mico", "jumps throwers"]],
    "Ollie":         [["Colette", "% damage shreds tanks"], ["Lou", "freezes him"], ["Cordelius", "isolates tanks"]],
    "Lumi":          [["Edgar", "jumps her"], ["Mortis", "dives her"], ["Piper", "outranges her"]],
    "Finx":          [["Edgar", "jumps him"], ["Mortis", "dives him"], ["Mico", "jumps him"]],
    "Jae-Yong":      [["Crow", "poison cuts heals"], ["Wendy", "grenade stops healing"], ["Edgar", "jumps him"]],
    "Kaze":          [["Shelly", "bursts her"], ["Bull", "out-bursts her"], ["Gale", "knocks her back"]],
    "Alli":          [["Shelly", "bursts her"], ["Bull", "out-bursts her"], ["Gale", "knocks her back"]],
    "Trunk":         [["Colette", "% damage shreds tanks"], ["Lou", "freezes him"], ["Cordelius", "isolates tanks"]],
    "Mina":          [["Piper", "outranges her"], ["Gale", "knocks her back"], ["Bull", "out-bursts her"]],
    "Ziggy":         [["Mortis", "dives him"], ["Edgar", "jumps him"], ["Mico", "jumps him"]],
    "Pierce":        [["Mortis", "dives him"], ["Edgar", "jumps him"], ["Mico", "jumps him"]],
    "Gigi":          [["Shelly", "bursts her"], ["Bull", "out-bursts her"], ["Trunk", "ants reveal her"]],
    "Glowy":         [["Crow", "poison cuts heals"], ["Wendy", "grenade stops healing"], ["Edgar", "jumps him"]],              // guess
    "Sirius":        [["Emz", "clears his shadows"], ["Pierce", "pierces through shadows"], ["Edgar", "jumps him"]],          // guess
    "Najia":         [["Mortis", "bobby: Mortis counters her"], ["Edgar", "jumps her"], ["Mico", "jumps her"]],
    "Damian":        [["Colette", "% damage shreds tanks"], ["Lou", "freezes him"], ["Cordelius", "isolates tanks"]],         // guess
    "Starr Nova":    [["Shelly", "bursts her"], ["Bull", "out-bursts her"], ["Lou", "freezes her"]],                       // guess
    "Bolt":          [["Lou", "freeze kills his speed"], ["Cosmo", "trap blocks his moves"], ["Colette", "% damage shreds tanks"], ["Gale", "knocks him back"]],
    "Nori":          [["Colette", "bobby: Colette counters Nori"], ["Shelly", "bursts him"], ["Bull", "out-bursts him"]],
    "Wendy":         [["Edgar", "dives past her shields"], ["Mortis", "dives her"], ["Mico", "jumps her"]],                // guess
    "Cosmo":         [["Mandy", "outranges him"], ["Piper", "outranges him"], ["Barley", "throws over walls"]],           // guess
    "Vince":         [["Mandy", "bobby: snipers/throwers counter Vince"], ["Thunder Frogs", "throws over his bugs"], ["Brock", "outranges him"], ["Nani", "outranges him"]],
    "Thunder Frogs": [["Nori", "roots and dives them"], ["Bolt", "rolls in between throws"], ["Edgar", "jumps throwers"], ["Lou", "freezes them"]]
  },

  /* ---------------------------------------------------------------
     GENERAL COUNTER RULES based on each brawler's traits (tags below).
     has = trait of YOUR pick, vs = trait of the ENEMY.
     map (optional) = only on "open" or "closed" maps.
     --------------------------------------------------------------- */
  rules: [
    { has: "antiTank",  vs: "tank",     pts: 2,   why: "hard counters tanks" },
    { has: "cc",        vs: "tank",     pts: 1,   why: "stops tank pushes" },
    { has: "antiDive",  vs: "assassin", pts: 2,   why: "punishes divers" },
    { has: "burst",     vs: "assassin", pts: 1,   why: "bursts divers up close" },
    { has: "tank",      vs: "assassin", pts: 1,   why: "too tanky to burst down" },
    { has: "assassin",  vs: "sniper",   pts: 1.5, why: "dives fragile snipers" },
    { has: "assassin",  vs: "thrower",  pts: 2,   why: "jumps on throwers" },
    { has: "mobile",    vs: "thrower",  pts: 1,   why: "closes the gap on throwers" },
    { has: "assassin",  vs: "control",  pts: 1,   why: "gets in control brawlers' faces" },
    { has: "wallbreak", vs: "thrower",  pts: 1,   why: "breaks their cover" },
    { has: "antiHeal",  vs: "heal",     pts: 2,   why: "cuts their healing" },
    { has: "pierce",    vs: "summon",   pts: 1.5, why: "clears pets/turrets" },
    { has: "area",      vs: "summon",   pts: 1,   why: "area damage clears pets" },
    { has: "reveal",    vs: "stealth",  pts: 2,   why: "reveals hidden enemies" },
    { has: "area",      vs: "stealth",  pts: 1,   why: "area damage finds hidden foes" },
    { has: "cc",        vs: "mobile",   pts: 1,   why: "stops their dashes" },
    { has: "sniper",    vs: "thrower",  pts: 1,   map: "open",   why: "outranges throwers in the open" },
    { has: "sniper",    vs: "tank",     pts: 1,   map: "open",   why: "kites tanks in the open" },
    { has: "sniper",    vs: "control",  pts: 1,   map: "open",   why: "outranges zone control" },
    { has: "thrower",   vs: "sniper",   pts: 1,   map: "closed", why: "hits snipers behind walls" },
    { has: "thrower",   vs: "tank",     pts: 1,   map: "closed", why: "chips tanks from behind walls" }
  ],

  /* Team pairing (bobby): always pair a CONTROL brawler with an ANTI-TANK. */
  pairing: { a: "control", b: "antiTank", pts: 1.5 },

  /* Mode -> traits that fit the mode (small bonus). */
  modeFit: {
    "Gem Grab":   ["control", "heal", "shield", "area"],
    "Brawl Ball": ["tank", "wallbreak", "assassin", "mobile"],
    "Hot Zone":   ["area", "control", "tank", "heal"],
    "Heist":      ["heist"],
    "Bounty":     ["sniper", "poke"],
    "Knockout":   ["sniper", "poke", "thrower"]
  },

  /* What each trait means (shown in the app). */
  tagNames: {
    tank: "Tank", assassin: "Assassin", thrower: "Thrower", sniper: "Sniper", control: "Control",
    antiTank: "Anti-tank", burst: "Burst", cc: "Stun/slow/knockback", area: "Area damage", heal: "Healer",
    shield: "Shields team", wallbreak: "Wall break", mobile: "Dashes/jumps", stealth: "Invisibility",
    summon: "Pets/turrets", pierce: "Piercing", antiHeal: "Anti-heal", reveal: "Reveals invisible",
    heist: "Big safe damage", antiDive: "Anti-assassin", poke: "Long-range poke"
  },

  /* ---------------------------------------------------------------
     BRAWLERS: [name, brawlify id (for the icon), class, range, traits]
     range: S = short, M = mid, L = long
     New brawler? Add a line. The id is the number in the brawler's
     brawlify.com URL (e.g. brawlify.com/brawlers/16000111).
     --------------------------------------------------------------- */
  brawlers: [
    ["Shelly", 16000000, "Damage Dealer", "S", "burst antiTank antiDive"],
    ["Colt", 16000001, "Damage Dealer", "L", "poke heist wallbreak"],
    ["Bull", 16000002, "Tank", "S", "tank burst heist mobile antiTank antiDive"],
    ["Brock", 16000003, "Marksman", "L", "sniper poke wallbreak heist"],
    ["Rico", 16000004, "Damage Dealer", "L", "poke heist"],
    ["Spike", 16000005, "Damage Dealer", "M", "area control cc antiTank"],
    ["Barley", 16000006, "Artillery", "M", "thrower area"],
    ["Jessie", 16000007, "Controller", "M", "summon poke control"],
    ["Nita", 16000008, "Damage Dealer", "M", "summon heist"],
    ["Dynamike", 16000009, "Artillery", "M", "thrower burst wallbreak"],
    ["El Primo", 16000010, "Tank", "S", "tank mobile cc wallbreak"],
    ["Mortis", 16000011, "Assassin", "S", "assassin mobile"],
    ["Crow", 16000012, "Assassin", "M", "antiHeal poke mobile"],
    ["Poco", 16000013, "Support", "M", "heal area"],
    ["Bo", 16000014, "Controller", "L", "control area reveal cc"],
    ["Piper", 16000015, "Marksman", "L", "sniper poke"],
    ["Pam", 16000016, "Support", "M", "heal summon"],
    ["Tara", 16000017, "Damage Dealer", "M", "pierce cc control"],
    ["Darryl", 16000018, "Tank", "S", "tank mobile burst heist"],
    ["Penny", 16000019, "Controller", "M", "thrower summon pierce"],
    ["Frank", 16000020, "Tank", "M", "tank cc wallbreak"],
    ["Gene", 16000021, "Controller", "M", "cc control poke"],
    ["Tick", 16000022, "Artillery", "L", "thrower area summon"],
    ["Leon", 16000023, "Assassin", "M", "assassin stealth"],
    ["Rosa", 16000024, "Tank", "S", "tank antiDive"],
    ["Carl", 16000025, "Damage Dealer", "M", "pierce heist area"],
    ["Bibi", 16000026, "Tank", "S", "tank antiDive cc"],
    ["8-Bit", 16000027, "Damage Dealer", "L", "heist poke summon"],
    ["Sandy", 16000028, "Controller", "M", "stealth area pierce control"],
    ["Bea", 16000029, "Marksman", "L", "sniper burst cc"],
    ["Emz", 16000030, "Controller", "M", "area antiTank pierce cc control"],
    ["Mr. P", 16000031, "Controller", "L", "summon thrower control"],
    ["Max", 16000032, "Support", "M", "mobile poke"],
    ["Jacky", 16000034, "Tank", "S", "tank antiDive wallbreak"],
    ["Gale", 16000035, "Controller", "M", "cc control antiDive"],
    ["Nani", 16000036, "Marksman", "L", "sniper burst"],
    ["Sprout", 16000037, "Artillery", "M", "thrower area control"],
    ["Surge", 16000038, "Damage Dealer", "M", "antiTank mobile burst"],
    ["Colette", 16000039, "Damage Dealer", "M", "antiTank heist"],
    ["Amber", 16000040, "Controller", "M", "area control antiTank"],
    ["Lou", 16000041, "Controller", "M", "cc control antiTank area"],
    ["Byron", 16000042, "Support", "L", "heal poke sniper"],
    ["Edgar", 16000043, "Assassin", "S", "assassin mobile heist"],
    ["Ruffs", 16000044, "Support", "L", "control poke"],
    ["Stu", 16000045, "Assassin", "M", "mobile burst control wallbreak"],
    ["Belle", 16000046, "Marksman", "L", "sniper poke"],
    ["Squeak", 16000047, "Controller", "M", "area control"],
    ["Grom", 16000048, "Artillery", "L", "thrower wallbreak area"],
    ["Buzz", 16000049, "Assassin", "S", "assassin cc mobile"],
    ["Griff", 16000050, "Controller", "M", "burst antiTank control"],
    ["Ash", 16000051, "Tank", "S", "tank area"],
    ["Meg", 16000052, "Tank", "M", "tank heist"],
    ["Lola", 16000053, "Damage Dealer", "M", "poke summon"],
    ["Fang", 16000054, "Assassin", "S", "assassin mobile"],
    ["Eve", 16000056, "Damage Dealer", "L", "summon poke"],
    ["Janet", 16000057, "Marksman", "L", "sniper mobile control"],
    ["Bonnie", 16000058, "Marksman", "L", "sniper mobile burst"],
    ["Otis", 16000059, "Controller", "M", "cc control antiDive"],
    ["Sam", 16000060, "Assassin", "S", "assassin mobile burst"],
    ["Gus", 16000061, "Support", "L", "shield poke sniper"],
    ["Buster", 16000062, "Tank", "M", "tank shield"],
    ["Chester", 16000063, "Damage Dealer", "M", "antiTank burst"],
    ["Gray", 16000064, "Support", "L", "mobile poke sniper"],
    ["Mandy", 16000065, "Marksman", "L", "sniper"],
    ["R-T", 16000066, "Damage Dealer", "L", "poke heist"],
    ["Willow", 16000067, "Controller", "M", "thrower cc control"],
    ["Maisie", 16000068, "Marksman", "L", "sniper antiDive heist"],
    ["Hank", 16000069, "Tank", "S", "tank burst heist area"],
    ["Cordelius", 16000070, "Assassin", "M", "assassin antiTank cc"],
    ["Doug", 16000071, "Support", "S", "heal tank"],
    ["Pearl", 16000072, "Damage Dealer", "M", "burst heist"],
    ["Chuck", 16000073, "Controller", "L", "mobile pierce heist"],
    ["Charlie", 16000074, "Controller", "M", "cc summon"],
    ["Mico", 16000075, "Assassin", "M", "assassin mobile heist"],
    ["Kit", 16000076, "Support", "S", "assassin heal mobile"],
    ["Larry & Lawrie", 16000077, "Artillery", "M", "thrower summon"],
    ["Melodie", 16000078, "Assassin", "M", "assassin mobile burst"],
    ["Angelo", 16000079, "Marksman", "L", "sniper area"],
    ["Draco", 16000080, "Tank", "S", "tank area mobile"],
    ["Lily", 16000081, "Assassin", "S", "assassin stealth mobile"],
    ["Berry", 16000082, "Support", "M", "heal mobile"],
    ["Clancy", 16000083, "Damage Dealer", "M", "heist burst"],
    ["Moe", 16000084, "Damage Dealer", "M", "wallbreak mobile burst"],
    ["Kenji", 16000085, "Assassin", "S", "assassin mobile burst"],
    ["Shade", 16000086, "Assassin", "M", "assassin mobile"],
    ["Juju", 16000087, "Artillery", "M", "thrower summon stealth area"],
    ["Meeple", 16000089, "Controller", "M", "thrower area cc"],
    ["Ollie", 16000090, "Tank", "S", "tank cc mobile"],
    ["Lumi", 16000091, "Damage Dealer", "M", "area burst cc"],
    ["Finx", 16000092, "Controller", "L", "cc control area"],
    ["Jae-Yong", 16000093, "Support", "M", "heal pierce cc"],
    ["Kaze", 16000094, "Assassin", "S", "assassin mobile stealth cc"],
    ["Alli", 16000095, "Assassin", "S", "assassin mobile burst"],
    ["Trunk", 16000096, "Tank", "S", "tank reveal area"],
    ["Mina", 16000097, "Damage Dealer", "M", "burst mobile cc"],
    ["Ziggy", 16000098, "Controller", "L", "area cc control thrower"],
    ["Pierce", 16000099, "Marksman", "L", "sniper pierce antiDive"],
    ["Gigi", 16000100, "Assassin", "M", "assassin stealth heist"],
    ["Glowy", 16000101, "Support", "M", "heal mobile"],
    ["Sirius", 16000102, "Controller", "M", "summon control"],
    ["Najia", 16000103, "Damage Dealer", "L", "poke antiTank"],
    ["Damian", 16000104, "Tank", "S", "tank cc wallbreak"],
    ["Starr Nova", 16000105, "Assassin", "S", "assassin mobile heal burst"],
    ["Bolt", 16000106, "Tank", "S", "tank mobile wallbreak cc"],
    ["Nori", 16000107, "Assassin", "M", "assassin cc mobile heist"],
    ["Wendy", 16000108, "Support", "M", "shield antiHeal cc control"],
    ["Cosmo", 16000109, "Controller", "M", "cc control antiDive reveal"],
    ["Vince", 16000110, "Damage Dealer", "M", "summon burst area"],
    ["Thunder Frogs", 16000111, "Artillery", "M", "thrower area control heal"]
  ]
};
