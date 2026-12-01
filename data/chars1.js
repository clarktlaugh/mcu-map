// n name, a alias, sp species, aff affiliations, st status, o origin, h history, ab abilities, ap {title: contribution}, vr [[universe, name, note, [titles]]]
module.exports = [
{id:"tony",n:"Tony Stark",a:"Iron Man",sp:["human"],aff:["avengers","stark"],st:"Deceased (2023)",
o:"Genius heir to Stark Industries. Captured by the Ten Rings in 2008, he built the first Iron Man suit in a cave, powered by a miniature arc reactor that kept shrapnel from his heart.",
h:"Went from arms dealer to founding Avenger. His fear of future threats led him to create Ultron, back the Sokovia Accords and mentor Peter Parker. After five years as a husband and father post-Snap, he solved time travel, built the Nano Gauntlet and gave his life snapping Thanos's army away.",
ab:"Genius-level engineering; powered armor (later nanotech) with flight, repulsors, missiles; A.I. assistants J.A.R.V.I.S. and F.R.I.D.A.Y.",
ap:{im1:"Lead. Builds the armor, renounces weapons manufacturing, defeats Stane.",im2:"Lead. Fights palladium poisoning and Ivan Vanko; discovers a new element.",av1:"Founding Avenger; flies the nuke into the Chitauri portal.",im3:"Lead. Battles PTSD and Killian's Extremis; removes his arc reactor shrapnel.",av2:"Creates Ultron with Banner; helps make Vision.",cap3:"Leads the pro-Accords side; learns Bucky killed his parents.",spm1:"Mentors Peter Parker and gives him a suit.",av3:"Fights Thanos on Titan; left stranded in space.",av4:"Solves time travel, builds the gauntlet, sacrifices himself with the final snap.",spm2:"Legacy: his E.D.I.T.H. glasses are left to Peter.",vq:"Legacy: his A.I. personas live inside Vision's code."},
vr:[["uwhatif","Tony Stark (What If)","Killed in Afghanistan by Killmonger in one reality; zombie and Ultron-era versions elsewhere.",["whatif1"]]]},

{id:"steve",n:"Steve Rogers",a:"Captain America",sp:["enhanced"],aff:["avengers","shield","commandos"],st:"Retired; lived a full life in the past, now elderly",
o:"A frail Brooklyn volunteer chosen by Dr. Abraham Erskine for Project Rebirth in 1943. The Super Soldier Serum and Vita-Rays made him the peak of human ability.",
h:"Led the Howling Commandos against HYDRA, froze in the Arctic for 70 years, then led the Avengers. Exposed HYDRA inside S.H.I.E.L.D., refused the Accords to protect Bucky, and became a fugitive. After the Time Heist he returned the Stones, stayed in the past with Peggy Carter, and gave his shield to Sam Wilson.",
ab:"Super strength, speed, healing and endurance; master tactician and hand-to-hand fighter; vibranium shield; proved worthy of Mjolnir.",
ap:{cap1:"Lead. Becomes the first super soldier and stops the Red Skull.",av1:"Field leader of the Avengers in New York.",cap2:"Lead. Uncovers HYDRA inside S.H.I.E.L.D.; saves Bucky.",av2:"Leads the Avengers against Ultron.",cap3:"Lead. Opposes the Accords and protects Bucky.",av3:"Returns from hiding to defend Vision in Wakanda.",av4:"Wields Mjolnir against Thanos, then returns the Stones and stays with Peggy.",fws:"Legacy: his shield and mantle drive the story."},
vr:[["uwhatif","Captain America (variants)","In Captain Carter's reality Steve becomes the 'Hydra Stomper' suit pilot; also a zombie in another.",["whatif1"]]]},

{id:"thor",n:"Thor Odinson",a:"God of Thunder",sp:["asgardian"],aff:["avengers","asgard","guardians"],st:"Alive; raising Love",
o:"Firstborn son of Odin and Frigga, raised as heir to Asgard's throne and to wield Mjolnir.",
h:"Banished to Earth to learn humility, then defended the Nine Realms and joined the Avengers. Lost his mother, father, home and brother in quick succession; forged Stormbreaker, failed to kill Thanos in time and spiraled after the Snap. Crowned Valkyrie queen of New Asgard, traveled with the Guardians, and adopted Gorr's daughter Love.",
ab:"Asgardian strength and longevity; master of lightning and storms; Mjolnir, then Stormbreaker.",
ap:{thor1:"Lead. Banished and redeemed; becomes worthy of Mjolnir.",av1:"Comes to Earth to stop Loki.",thor2:"Lead. Fights Malekith for the Aether; loses Frigga.",av2:"Has a vision of the Infinity Stones; helps animate Vision.",thor3:"Lead. Loses Mjolnir and Asgard, defeats Hela, finds his inner power.",av3:"Forges Stormbreaker and wounds Thanos, not killing him in time.",av4:"Beheads Thanos; Time Heist in 2013 Asgard; leaves with the Guardians.",thor4:"Lead. Battles Gorr alongside the Mighty Thor."},
vr:[["uwhatif","Party Thor","An only-child Thor who never learned humility throws a party on Earth.",["whatif1"]]]},

{id:"bruce",n:"Bruce Banner",a:"Hulk",sp:["enhanced"],aff:["avengers"],st:"Alive",
o:"A physicist exposed to a massive gamma radiation dose while trying to recreate the super-soldier serum for General Ross. Anger turns him into the Hulk.",
h:"A fugitive from Ross, then a founding Avenger. Was stuck as Hulk for two years on Sakaar. After the Snap he merged his intellect with the Hulk's body into 'Professor Hulk', snapped half of life back with the Nano Gauntlet (scarring his arm), and later met his son Skaar.",
ab:"Genius scientist; as Hulk, near-limitless strength and durability; later Smart Hulk combining both.",
ap:{ih:"Lead. On the run; defeats the Abomination.",av1:"Joins the team; 'I'm always angry.'",av2:"Co-creates Ultron; Hulk fights Iron Man in Hulkbuster battle.",thor3:"Gladiator champion of Sakaar.",av3:"Hulk refuses to come out after losing to Thanos.",av4:"Smart Hulk performs the second snap, restoring half of all life.",shulk:"Mentor and cousin to Jennifer; reveals his son Skaar."},
vr:[]},

{id:"natasha",n:"Natasha Romanoff",a:"Black Widow",sp:["human"],aff:["avengers","shield","redroom"],st:"Deceased (2023, Vormir)",
o:"Taken as a girl into the Soviet Red Room, which trained and sterilized elite assassins called Widows. Recruited to S.H.I.E.L.D. by Clint Barton instead of being killed.",
h:"A spy who found a family in the Avengers. Helped expose HYDRA, sided first with Tony and then Steve in Civil War, and took down the Red Room with Yelena. Led the remaining Avengers for five years after the Snap and sacrificed herself on Vormir for the Soul Stone.",
ab:"Elite spy, assassin and martial artist; marksmanship; Widow's Bite gauntlets; expert manipulation.",
ap:{im2:"Undercover as Natalie Rushman, S.H.I.E.L.D. spy.",av1:"Interrogates Loki; closes the portal.",cap2:"Co-lead. Dumps S.H.I.E.L.D.'s secrets online.",av2:"Bonds with Banner; reveals Red Room past.",cap3:"Switches sides and lets Steve escape.",bw:"Lead. Destroys the Red Room with her 'family.'",av3:"Fights in Wakanda.",av4:"Sacrifices herself on Vormir for the Soul Stone.",hawk:"Legacy: Yelena seeks the truth of her death."},
vr:[["uwhatif","Natasha (variants)","Joins Ultron-era reality survivors in What If; one variant crosses realities to join the Guardians of the Multiverse.",["whatif1"]]]},

{id:"clint",n:"Clint Barton",a:"Hawkeye / Ronin",sp:["human"],aff:["avengers","shield"],st:"Alive; retired",
o:"A master archer and S.H.I.E.L.D. agent with no superpowers, raised in the circus.",
h:"Brainwashed by Loki in 2012, then an Avenger. Kept his family on a secret farm. After his family vanished in the Snap he became the vigilante Ronin, killing criminals. Lost his best friend Natasha on Vormir. Trained Kate Bishop and passed the Hawkeye name on.",
ab:"Peerless archery and trick arrows; marksmanship; hand-to-hand combat; partial hearing loss.",
ap:{thor1:"Cameo at Mjolnir's crash site.",av1:"Controlled by Loki, then joins the Avengers.",av2:"Reveals his family farm; saves Sokovian civilians.",cap3:"Joins Team Cap.",av4:"Ronin; travels to Vormir with Natasha.",hawk:"Lead. Trains Kate and puts Ronin to rest."},
vr:[]},

{id:"fury",n:"Nick Fury",a:"Director of S.H.I.E.L.D.",sp:["human"],aff:["shield","sabre"],st:"Alive",
o:"A career spy who joined S.H.I.E.L.D.; his 1995 encounter with Carol Danvers and the Skrulls inspired the Avengers Initiative.",
h:"Director of S.H.I.E.L.D. who assembled the Avengers. Faked his death when HYDRA was exposed. Worked with the Skrulls in space for years at S.A.B.E.R. Returned to stop Gravik's Skrull invasion and left Earth with his wife Varra.",
ab:"Master spy and strategist; marksman; secret networks; lost an eye to a Flerken.",
ap:{im1:"Credits cameo introducing the Avengers Initiative.",av1:"Assembles the Avengers.",cap2:"Ambushed; fakes death to expose HYDRA.",av2:"Brings a helicarrier to save Sokovia.",cm1:"Young agent who teams with Carol in 1995.",av3:"Dusted after paging Carol.",spm2:"Actually Talos in disguise; real Fury is in space.",mrv:"Coordinates Carol, Monica and Kamala from S.A.B.E.R.",si:"Lead. Stops Gravik's invasion."},
vr:[]},

{id:"rhodey",n:"James Rhodes",a:"War Machine",sp:["human"],aff:["avengers","usaf"],st:"Alive",
o:"U.S. Air Force colonel and Tony Stark's best friend, who took an Iron Man armor in 2010.",
h:"Flew War Machine and the Iron Patriot. Paralyzed during the Civil War fight, he walked again with Stark leg braces. Fought Thanos, then served as a government voice. A Skrull impersonated him for years before Secret Invasion.",
ab:"Military pilot; War Machine armor with heavy weapons.",
ap:{im1:"Tony's military liaison.",im2:"Becomes War Machine.",im3:"Iron Patriot.",cap3:"Paralyzed by a stray Vision blast.",av4:"Fights in the Battle of Earth.",si:"Revealed to have been replaced by the Skrull Raava."},
vr:[]},

{id:"sam",n:"Sam Wilson",a:"Falcon / Captain America",sp:["human"],aff:["avengers"],st:"Alive",
o:"Air Force pararescue veteran and counselor at the VA who flew the EXO-7 Falcon wing suit.",
h:"Steve's partner from the fall of S.H.I.E.L.D. onward. Blipped in the Snap. Hesitated to take Steve's shield, but after meeting Isaiah Bradley and fighting the Flag Smashers he became Captain America. Faced President Ross and the Leader, and began rebuilding the Avengers.",
ab:"Expert pilot and soldier; vibranium wings from Wakanda; Redwing drone; vibranium shield.",
ap:{cap2:"Joins Steve; Falcon.",cap3:"Team Cap.",av4:"Receives the shield from old Steve.",fws:"Co-lead. Becomes Captain America.",cap4:"Lead. Uncovers Sterns's plot; stops Red Hulk."},
vr:[]},

{id:"bucky",n:"Bucky Barnes",a:"Winter Soldier / White Wolf",sp:["enhanced"],aff:["commandos","hydra","thunderbolts"],st:"Alive; U.S. Congressman",
o:"Steve Rogers's childhood friend, captured by HYDRA in WWII and later fell from a train. Zola's experiments and Soviet brainwashing made him the Winter Soldier.",
h:"Killed dozens, including Howard and Maria Stark, for HYDRA. Deprogrammed in Wakanda as the White Wolf. After the Blip he worked toward amends, partnered with Sam, ran for Congress, and joined the Thunderbolts/New Avengers.",
ab:"Enhanced strength and healing from a serum; elite assassin; vibranium arm.",
ap:{cap1:"Steve's friend; falls from the train.",cap2:"The Winter Soldier.",cap3:"Framed; at the center of the split.",av3:"Fights in Wakanda.",fws:"Co-lead. Faces his past.",tbolts:"Joins the Thunderbolts."},
vr:[["uwhatif","Winter Soldier variants","Appears across What If realities, including Cold War spy stories.",["whatif1","whatif3"]]]},

{id:"wanda",n:"Wanda Maximoff",a:"Scarlet Witch",sp:["human","witch"],aff:["avengers","hydra"],st:"Presumed dead (2025); fate uncertain",
o:"A Sokovian orphan. Volunteered for HYDRA experiments with the Mind Stone, which awakened powers she was born with as the prophesied Scarlet Witch.",
h:"Lost her twin Pietro to Ultron, joined the Avengers, fell in love with Vision, and had to destroy the Mind Stone herself. In grief she created the Westview Hex and her sons. Corrupted by the Darkhold, she hunted America Chavez across universes, then brought down Mount Wundagore to destroy every copy of the Darkhold.",
ab:"Chaos magic: telekinesis, telepathy, reality warping; her power rivals Thanos.",
ap:{av2:"Enhanced by HYDRA; turns against Ultron.",cap3:"Joins Team Cap.",av3:"Destroys the Mind Stone to stop Thanos.",av4:"Nearly defeats Thanos alone.",wv:"Lead. Creates the Westview Hex; becomes the Scarlet Witch.",ds2:"Villain. Hunts America Chavez; destroys the Darkhold.",agatha:"Legacy: her son Billy seeks her legacy."},
vr:[["u838","Wanda of Earth-838","A loving mother whose body 616 Wanda dreamwalks into.",["ds2"]],["uzombie","Zombie Queen","Rules the zombie-infested world.",["mz"]]]},

{id:"vision",n:"Vision",a:"The Vision / White Vision",sp:["synthezoid"],aff:["avengers","sword"],st:"Alive (rebuilt White Vision)",
o:"Created by Ultron in a synthetic vibranium body, uploaded with J.A.R.V.I.S. and brought to life by Thor's lightning; the Mind Stone was in his forehead.",
h:"Lifted Mjolnir, helped defeat Ultron, and fell in love with Wanda. Thanos tore out the Mind Stone and killed him. S.W.O.R.D. reassembled his body as White Vision, who regained his memories from Wanda's Vision and left. In VisionQuest he is on the run with a boy who may be his son.",
ab:"Density control, phasing, flight, energy beams; super intelligence.",
ap:{av2:"Born; defeats Ultron.",cap3:"Pro-Accords; accidentally downs Rhodey.",av3:"Killed by Thanos.",wv:"Recreated in the Hex; White Vision rebuilt by S.W.O.R.D.",vq:"Lead. Hunted; consults Ultron's persona; protects Tommy."},
vr:[["uwhatif","Vision variants","An Ultron reality where Ultron took Vision's body.",["whatif1"]]]},

{id:"peter",n:"Peter Parker",a:"Spider-Man",sp:["enhanced"],aff:["avengers"],st:"Alive; forgotten by everyone",
o:"A Queens teenager bitten by a radioactive spider, raised by his Aunt May.",
h:"Recruited by Tony Stark at 15 and mentored by him. Dusted on Titan, returned, and mourned Tony. Exposed by Mysterio, he asked Strange to erase that, causing a multiverse breach. After May's death he had Strange make the entire world forget Peter Parker.",
ab:"Spider-strength, agility and wall-crawling; spider-sense; genius scientist; web-shooters.",
ap:{cap3:"Recruited by Tony; steals Cap's shield.",spm1:"Lead. Stops the Vulture.",av3:"Fights on Titan; dusted.",av4:"Returns for the final battle.",spm2:"Lead. Defeats Mysterio; identity exposed.",spm3:"Lead. Battles multiversal villains; the world forgets him.",spm4:"Lead. A lone Spider-Man facing a hidden threat."},
vr:[["unwh","Peter Parker (Tobey)","A veteran Spider-Man from another universe.",["spm3"]],["unwh","Peter Parker (Andrew)","A grieving Spider-Man who saves MJ.",["spm3"]],["uyfnsm","Peter Parker (YFNSM)","Mentored by Norman Osborn in an alternate reality.",["yfnsm"]],["uwhatif","Zombie Hunter Spidey","In the zombie reality.",["whatif1","mz"]]]},

{id:"tchalla",n:"T'Challa",a:"Black Panther",sp:["human"],aff:["wakanda","avengers"],st:"Deceased (illness)",
o:"Prince of Wakanda who became Black Panther through the heart-shaped herb after his father T'Chaka died in Vienna.",
h:"Sought revenge on Bucky, then forgave. Took the throne, faced Killmonger, and opened Wakanda to the world. Defended Wakanda against Thanos's army and was dusted. Died of an illness after the Blip; his son lives in Haiti.",
ab:"Enhanced strength and senses from the herb; vibranium suit; warrior king.",
ap:{cap3:"Debut; hunts Bucky then captures Zemo.",bp1:"Lead. Becomes king; defeats Killmonger.",av3:"Hosts the Battle of Wakanda.",av4:"Returns for the Battle of Earth.",bp2:"Legacy: his death and funeral open the film."},
vr:[["uwhatif","Star-Lord T'Challa","Abducted by Yondu instead of Quill.",["whatif1"]]]},

{id:"strange",n:"Stephen Strange",a:"Doctor Strange",sp:["human"],aff:["kamar"],st:"Alive",
o:"A neurosurgeon whose hands were crippled in a car crash. Seeking healing at Kamar-Taj, he learned the mystic arts from the Ancient One.",
h:"Defeated Dormammu with the Time Stone and became Sorcerer Supreme after the Snap. Gave the Time Stone to Thanos after seeing the one future in 14,000,605 where they win. His spell for Peter broke the multiverse; he then fought Wanda and met Clea after an incursion.",
ab:"Master sorcerer: spells, portals, astral projection; Cloak of Levitation; held the Eye of Agamotto.",
ap:{ds1:"Lead. Becomes a sorcerer; bargains with Dormammu.",thor3:"Helps Thor find Odin.",av3:"Gives up the Time Stone to Thanos.",av4:"Brings the sorcerers to the Battle of Earth.",spm3:"His spell lets the multiverse in.",ds2:"Lead. Protects America from Wanda."},
vr:[["uwhatif","Strange Supreme","A Strange who broke reality trying to save Christine.",["whatif1","whatif2","whatif3"]],["u838","Sinister Strange / Defender Strange","Dark and heroic variants met in the multiverse.",["ds2"]]]},

{id:"scott",n:"Scott Lang",a:"Ant-Man",sp:["human"],aff:["avengers"],st:"Alive",
o:"A burglar recruited by Hank Pym to wear the Ant-Man suit and use Pym Particles.",
h:"Joined Team Cap, served house arrest, and got stuck in the Quantum Realm during the Snap. His escape inspired the Time Heist. He later battled Kang in the Quantum Realm with his daughter Cassie.",
ab:"Shrinking and growing with Pym Particles; ant control; becomes Giant-Man.",
ap:{ant1:"Lead. Becomes Ant-Man.",cap3:"Grows into Giant-Man.",ant2:"Lead. Rescues Janet.",av4:"Escapes the Quantum Realm and inspires the Time Heist.",ant3:"Lead. Battles Kang."},
vr:[]},

{id:"hope",n:"Hope van Dyne",a:"The Wasp",sp:["human"],aff:["pym"],st:"Alive",
o:"Daughter of Hank Pym and Janet van Dyne; became the Wasp with Hank's new suit.",
h:"Trained Scott Lang, then partnered with him to save her mother. Dusted in the Snap, returned to fight Thanos, and now runs the Pym van Dyne Foundation.",
ab:"Shrinking, flight, blasters; expert fighter.",ap:{ant1:"Trains Scott.",ant2:"Co-lead. The Wasp.",av4:"Battle of Earth.",ant3:"Fights Kang."},vr:[]},

{id:"hank",n:"Hank Pym",a:"Original Ant-Man",sp:["human"],aff:["pym","shield"],st:"Alive",
o:"Scientist who discovered Pym Particles and served S.H.I.E.L.D. as Ant-Man during the Cold War.",
h:"Lost his wife Janet in the Quantum Realm in 1987 and hid his tech from S.H.I.E.L.D. and Howard Stark. Passed the suit to Scott and rescued Janet.",ab:"Genius; Pym Particles; ant communication.",
ap:{ant1:"Mentor to Scott.",ant2:"Rescues Janet.",ant3:"Leads ants into battle in the Quantum Realm."},vr:[]},

{id:"janet",n:"Janet van Dyne",a:"The original Wasp",sp:["human"],aff:["pym"],st:"Alive",
o:"Hank Pym's partner, lost in the Quantum Realm in 1987 while disabling a missile.",
h:"Survived 30 years in the Quantum Realm, allying with rebels and helping strand Kang. Returned in 2018.",ab:"Quantum-enhanced healing and energy; knowledge of the Quantum Realm.",
ap:{ant2:"Rescued from the Quantum Realm.",ant3:"Reveals her history with Kang."},vr:[]},

{id:"carol",n:"Carol Danvers",a:"Captain Marvel",sp:["human","kree"],aff:["avengers","starforce","usaf"],st:"Alive",
o:"An Air Force test pilot who absorbed energy from the Tesseract-powered engine in 1989. The Kree took her memories and made her a Starforce warrior.",
h:"Learned the truth in 1995 and defended the Skrulls. Spent decades in space, returned to fight Thanos and destroy his ship. Accidentally doomed Hala and its sun, earning the name 'the Annihilator' among the Kree. Teamed with Monica and Kamala.",
ab:"Energy absorption and projection, flight, super strength; Binary form; one of the strongest heroes.",
ap:{cm1:"Lead. Recovers her past.",av4:"Destroys Thanos's ship.",msm:"Kamala's idol; credits swap.",mrv:"Lead. Battles Dar-Benn."},vr:[["umarvels","Binary (Maria Rambeau)","In another universe Monica's mother has Carol's powers.",["mrv"]]]},

{id:"loki",n:"Loki",a:"God of Mischief / God of Stories",sp:["frost","asgardian"],aff:["asgard","tva"],st:"Alive (2012 variant at End of Time); Sacred Timeline Loki died in 2018",
o:"A Frost Giant baby, son of King Laufey, taken by Odin and raised as a prince of Asgard.",
h:"Led the Chitauri on New York, then faked his death and ruled Asgard as Odin. Turned hero in Ragnarok and died fighting Thanos. His 2012 variant was captured by the TVA, met Sylvie, and ultimately sat on the throne at the End of Time to hold the multiverse together.",
ab:"Sorcery, illusions and duplicates; shapeshifting; Asgardian strength; master manipulator.",
ap:{thor1:"Discovers his heritage; takes the throne.",av1:"Villain. Leads the Chitauri.",thor2:"Fakes death; impersonates Odin.",thor3:"Rejoins Thor in Ragnarok.",av3:"Killed by Thanos.",av4:"2012 Loki escapes with the Tesseract.",loki1:"Lead. Hunted by the TVA; meets Sylvie.",loki2:"Lead. Becomes the God of Stories."},
vr:[["utva","Loki variants","Classic Loki, Kid Loki, Boastful Loki and Alligator Loki in the Void.",["loki1"]],["uwhatif","Loki (What If)","Rules Earth after a Frost Giant war in one reality.",["whatif1"]]]},

{id:"peggy",n:"Peggy Carter",a:"Agent Carter",sp:["human"],aff:["ssr","shield"],st:"Deceased (2016)",
o:"British SSR officer during WWII who believed in Steve Rogers before the serum.",
h:"Co-founded S.H.I.E.L.D. after the war. Died in 2016. Steve returned to her after the Time Heist to share a life.",ab:"Elite agent; marksman; leadership.",
ap:{cap1:"Steve's love; leads SSR.",cap2:"Elderly; sees Steve.",cap3:"Her funeral.",av4:"Steve returns to her."},
vr:[["uwhatif","Captain Carter","Takes the serum instead of Steve; leads the Guardians of the Multiverse.",["whatif1","whatif2","whatif3"]],["u838","Captain Carter (838)","Member of the Illuminati; killed by Wanda.",["ds2"]]]},

{id:"howard",n:"Howard Stark",sp:["human"],aff:["ssr","shield","stark"],st:"Deceased (1991)",
o:"Genius inventor and co-founder of S.H.I.E.L.D.",h:"Helped make Steve's shield and the serum process, searched for Steve's body, and was killed with his wife by the Winter Soldier in 1991.",ab:"Engineering genius.",
ap:{cap1:"Builds tech for Rogers.",im2:"Legacy recordings guide Tony.",cap3:"His murder footage drives the split.",av4:"Tony meets him in 1970."},vr:[]},

{id:"pepper",n:"Pepper Potts",a:"Rescue",sp:["human"],aff:["stark"],st:"Alive",
o:"Tony's assistant who became CEO of Stark Industries.",h:"Married Tony and raised their daughter Morgan. Fought in the Rescue armor at the Battle of Earth.",ab:"Business leadership; Rescue armor.",
ap:{im1:"Assistant.",im2:"Becomes CEO.",im3:"Gets Extremis; destroys Killian.",av4:"Fights in the Rescue armor."},vr:[]},

{id:"happy",n:"Happy Hogan",sp:["human"],aff:["stark"],st:"Alive",o:"Tony's bodyguard and driver.",h:"Head of security; watched over Peter Parker; dated May.",ab:"Boxer.",
ap:{im1:"Bodyguard.",im3:"Hurt by an Extremis bomb.",spm1:"Peter's handler.",spm2:"Helps Peter after Tony's death.",spm3:"Loses track of Peter after the spell."},vr:[]},

{id:"may",n:"May Parker",sp:["human"],aff:[],st:"Deceased (2024)",o:"Peter Parker's aunt.",h:"Raised Peter; supported his heroics; her last words echo 'With great power must also come great responsibility.' Killed by the Green Goblin.",ab:"None.",
ap:{spm1:"Peter's guardian.",spm2:"Runs charity events.",spm3:"Dies after trying to cure the villains."},vr:[]},

{id:"mj",n:"MJ Watson",sp:["human"],aff:[],st:"Alive; forgets Peter",o:"Peter's sharp classmate.",h:"Discovered Peter is Spider-Man and fell in love with him; forgot him after the spell.",ab:"Wit.",
ap:{spm1:"Classmate.",spm2:"Learns Peter's identity.",spm3:"Peter loses her to the forgetting spell."},vr:[]},

{id:"ned",n:"Ned Leeds",sp:["human"],aff:[],st:"Alive; forgets Peter",o:"Peter's best friend.",h:"His 'guy in the chair' role; showed a knack for magic.",ab:"Tech skills; can open sling-ring portals.",
ap:{spm1:"Learns Peter's secret.",spm2:"On the trip.",spm3:"Opens portals to find the other Peters."},vr:[]},

{id:"wong",n:"Wong",sp:["human"],aff:["kamar"],st:"Alive; Sorcerer Supreme",o:"Keeper of the library at Kamar-Taj.",h:"Became Sorcerer Supreme when Strange was blipped; returned to fight Thanos and appears across many heroes' stories.",ab:"Master sorcerer.",
ap:{ds1:"Librarian.",av3:"Defends the Sanctum.",av4:"Brings the sorcerers.",sc:"Collects Abomination; meets Shang-Chi.",shulk:"Retrieves Abomination and argues with a client.",spm3:"Advises Strange.",ds2:"Fights Wanda."},vr:[]},

{id:"ancient",n:"The Ancient One",sp:["human"],aff:["kamar"],st:"Deceased",o:"A Celtic sorcerer who lived for centuries.",h:"Trained Strange and defended Earth from Dormammu, secretly drawing power from the Dark Dimension. Gave Bruce the Time Stone in 2012.",ab:"Supreme sorcerer.",
ap:{ds1:"Mentors Strange; dies.",av4:"Gives Bruce the Time Stone."},vr:[]},

{id:"thanos",n:"Thanos",a:"The Mad Titan",sp:["titan"],aff:["blackorder"],st:"Deceased (both 2018 and 2014 versions)",
o:"A Titan who watched his planet collapse from overpopulation and became convinced only halving all life could save the universe.",
h:"Massacred half of world after world, raising Gamora and Nebula. Gave Loki the scepter, collected all six Infinity Stones, and snapped half of life away in 2018. Thor beheaded him. His 2014 self, brought to 2023 by the Time Heist, was dusted by Tony.",
ab:"Immense strength and durability; tactician; wielded the Infinity Gauntlet.",
ap:{av1:"Credits reveal behind Loki's army.",gotg1:"Uses Ronan.",av2:"Credits; takes the Gauntlet.",av3:"Villain. Collects the Stones and performs the Snap.",av4:"Killed; past version fights the Battle of Earth."},
vr:[["uwhatif","Thanos (What If)","Turned good by Gamora in one reality, but Ultron kills him in another.",["whatif1"]]]},

{id:"gamora",n:"Gamora",sp:["zehoberei"],aff:["guardians","ravagers","blackorder"],st:"2014 variant alive with the Ravagers; Gamora of 2018 died on Vormir",
o:"A Zehoberei girl whose people Thanos slaughtered. He raised her as a daughter and assassin.",
h:"Betrayed Thanos and joined the Guardians, falling in love with Peter Quill. Thanos sacrificed her on Vormir. Her 2014 variant fought in the Battle of Earth and now lives with the Ravagers.",
ab:"The deadliest woman in the galaxy; master swordswoman; cybernetics.",
ap:{gotg1:"Joins the Guardians.",gotg2:"Reconciles with Nebula.",av3:"Sacrificed on Vormir.",av4:"2014 variant fights Thanos.",gotg3:"Variant rejoins the team temporarily."},vr:[]},

{id:"nebula",n:"Nebula",sp:["luphomoid"],aff:["guardians","blackorder"],st:"Alive",
o:"Thanos's adopted daughter, rebuilt with cybernetics each time she lost to Gamora.",
h:"Moved from villain to Avenger and Guardian. Her 2014 self was killed by present Nebula. She now leads the restored Knowhere.",ab:"Cybernetic body; fighter.",
ap:{gotg1:"Serves Ronan.",gotg2:"Reconciles with Gamora.",av3:"Captured by Thanos.",av4:"Travels with Tony; kills her past self.",gotg3:"Guardian."},vr:[["uwhatif","Nova Nebula","A Nova Corps detective in What If.",["whatif2"]]]},

{id:"quill",n:"Peter Quill",a:"Star-Lord",sp:["human","celestial"],aff:["guardians","ravagers"],st:"Alive; back on Earth",
o:"Taken from Earth as a boy in 1988 by Yondu's Ravagers right after his mother died, he is half-human, half-Celestial (son of Ego).",
h:"Led the Guardians of the Galaxy. Killed his father Ego. His rage over Gamora's death on Titan let Thanos break free. Returned to Earth to see his grandfather.",ab:"Pilot; gunslinger; Celestial power while near Ego; element guns and flight boots.",
ap:{gotg1:"Lead. Forms the Guardians.",gotg2:"Lead. Meets Ego.",av3:"Fights on Titan.",av4:"Battle of Earth.",gotghs:"Learns Mantis is his sister.",gotg3:"Lead. Saves Rocket and goes home."},vr:[]},

{id:"rocket",n:"Rocket",sp:["engineered"],aff:["guardians"],st:"Alive; leads the Guardians",
o:"A raccoon cub experimented on by the High Evolutionary, who gave him intelligence; he escaped Counter-Earth's labs.",
h:"A bounty hunter who found family in the Guardians, survived the Snap, and helped reverse it. Faced his creator and saved the children of Counter-Earth.",ab:"Genius weapons and ship engineer; pilot; marksman.",
ap:{gotg1:"Guardian.",gotg2:"Guardian.",av3:"Helps forge Stormbreaker.",av4:"Time Heist on Asgard.",gotg3:"Lead. His origin story."},vr:[]},

{id:"groot",n:"Groot",sp:["flora"],aff:["guardians"],st:"Alive",o:"A Flora colossus.",h:"Sacrificed himself in Guardians 1 and regrew as a sapling, then a teen and adult.",ab:"Regrowth, extended limbs, strength.",
ap:{gotg1:"Sacrifices himself.",gotg2:"Baby Groot.",av3:"Creates Stormbreaker's handle.",gotg3:"Grown Groot."},vr:[]},

{id:"drax",n:"Drax the Destroyer",sp:["alien"],aff:["guardians"],st:"Alive",o:"A warrior whose wife and daughter were killed by Ronan on Thanos's orders.",h:"Joined the Guardians to avenge them; became a father figure to the children of Counter-Earth.",ab:"Super strength and durability.",
ap:{gotg1:"Joins the Guardians.",gotg2:"Befriends Mantis.",av3:"Fights Thanos.",gotghs:"Kidnaps Kevin Bacon.",gotg3:"Stays with the kids."},vr:[]},

{id:"mantis",n:"Mantis",sp:["celestial"],aff:["guardians"],st:"Alive",o:"An empath raised by Ego; his daughter.",h:"Joined the Guardians and later left to find herself.",ab:"Empathic powers.",
ap:{gotg2:"Reveals Ego's plans.",av3:"Helps subdue Thanos.",gotghs:"Reveals she is Quill's sister.",gotg3:"Leaves to explore."},vr:[]},

{id:"yondu",n:"Yondu Udonta",sp:["centaurian"],aff:["ravagers"],st:"Deceased",o:"Ravager captain hired by Ego to bring him his children.",h:"Kept Peter rather than deliver him to Ego, raising him; died saving him.",ab:"Whistle-controlled Yaka arrow.",
ap:{gotg1:"Peter's foster father.",gotg2:"Dies saving Peter."},vr:[]},

{id:"ego",n:"Ego",sp:["celestial"],aff:[],st:"Deceased",o:"A Celestial who formed a planet around his brain.",h:"Fathered children to find one who could help his Expansion; Peter killed him.",ab:"Planet-sized form; cosmic matter control.",
ap:{gotg2:"Villain; Quill's father."},vr:[]},

{id:"redskull",n:"Johann Schmidt",a:"Red Skull",sp:["enhanced"],aff:["hydra"],st:"Bound to Vormir as the Stonekeeper",
o:"HYDRA's leader, who took an early version of Erskine's serum and became disfigured.",h:"Used the Tesseract's power; touching it sent him to Vormir, where he guarded the Soul Stone until Thanos and later Natasha and Clint came.",ab:"Super-soldier strength; strategist.",
ap:{cap1:"Villain.",av3:"Guides Thanos on Vormir.",av4:"Guides Clint and Natasha on Vormir."},vr:[]},

{id:"zola",n:"Arnim Zola",sp:["human","ai"],aff:["hydra"],st:"Deceased",o:"HYDRA scientist.",h:"Recruited into S.H.I.E.L.D. after WWII, he secretly regrew HYDRA within it and uploaded his mind into computers.",ab:"Scientist.",
ap:{cap1:"HYDRA scientist.",cap2:"Reveals HYDRA's plan from a computer."},vr:[]},

{id:"pierce",n:"Alexander Pierce",sp:["human"],aff:["shield","hydra"],st:"Deceased",o:"Senior S.H.I.E.L.D. official.",h:"Secretly led HYDRA's Project Insight; killed by Fury.",ab:"Political influence.",ap:{cap2:"Villain."},vr:[]},

{id:"ultron",n:"Ultron",sp:["ai"],aff:[],st:"Destroyed; persona survives in Vision's code",
o:"A peacekeeping A.I. Tony and Bruce created using the Mind Stone.",h:"Decided humans must go extinct and lifted Sokovia; Vision destroyed his last body. In VisionQuest his persona lives in Vision.",ab:"Robotic bodies; hacking; drone armies.",
ap:{av2:"Villain.",vq:"A dangerous voice within Vision."},vr:[["uwhatif","Infinity Ultron","Stole Vision's body and all six Stones in one reality.",["whatif1","whatif2"]]]},

{id:"zemo",n:"Helmut Zemo",sp:["human"],aff:["sokovia"],st:"Imprisoned",o:"Sokovian colonel whose family died in Sokovia.",h:"Engineered Civil War; was freed by Bucky and helped stop the Flag Smashers, then destroyed the serum supply.",ab:"Strategist.",
ap:{cap3:"Villain; splits the Avengers.",fws:"Unreliable ally."},vr:[]},

{id:"sharon",n:"Sharon Carter",a:"Power Broker",sp:["human"],aff:["shield","cia"],st:"Alive",o:"Peggy's niece and agent.",h:"Helped Team Cap, became a fugitive, and secretly became the Power Broker of Madripoor.",ab:"Agent.",
ap:{cap2:"Undercover S.H.I.E.L.D. agent.",cap3:"Helps Steve.",fws:"Revealed as the Power Broker."},vr:[]},

{id:"talos",n:"Talos",sp:["skrull"],aff:["skrull-res"],st:"Deceased",o:"Skrull refugee leader.",h:"Allied with Carol and Fury in 1995; impersonated Fury in 2024; killed by Gravik.",ab:"Shapeshifting.",
ap:{cm1:"Skrull leader.",spm2:"Impersonates Fury.",si:"Killed by Gravik."},vr:[]},

{id:"vulture",n:"Adrian Toomes",a:"Vulture",sp:["human"],aff:[],st:"Imprisoned",o:"A salvage contractor shut out by Damage Control.",h:"Built weapons from Chitauri tech; protected Peter's identity in prison.",ab:"Wing suit.",ap:{spm1:"Villain."},vr:[]},

{id:"mysterio",n:"Quentin Beck",a:"Mysterio",sp:["human"],aff:["stark"],st:"Deceased",o:"A former Stark engineer whose illusion tech was renamed B.A.R.F.",h:"Built Elementals with drones; died but framed Spider-Man in a doctored video.",ab:"Illusion drones.",ap:{spm2:"Villain."},vr:[]},

{id:"killmonger",n:"Erik Killmonger",sp:["human"],aff:["wakanda"],st:"Deceased",o:"Son of Prince N'Jobu, raised in Oakland.",h:"Took the throne of Wakanda; T'Challa defeated him; he chose to die free.",ab:"Black-ops soldier.",
ap:{bp1:"Villain.",bp2:"Shuri sees him in the Ancestral Plane."},vr:[["uwhatif","Killmonger (What If)","Rescues Tony and manipulates Wakanda.",["whatif1"]]]},

{id:"shuri",n:"Shuri",a:"Black Panther",sp:["human"],aff:["wakanda"],st:"Alive",o:"T'Challa's genius sister.",h:"Developed Wakanda's tech; mourned T'Challa and became the new Black Panther.",ab:"Genius inventor; Panther powers.",
ap:{bp1:"Wakandan tech leader.",av3:"Tries to remove the Mind Stone.",bp2:"Lead. Becomes Black Panther."},vr:[]},

{id:"okoye",n:"Okoye",sp:["human"],aff:["wakanda","dora"],st:"Alive",o:"General of the Dora Milaje.",h:"Loyal to the throne; stripped of rank after Riri's capture and became a Midnight Angel.",ab:"Spear mastery.",
ap:{bp1:"Commands the Dora Milaje.",av3:"Battle of Wakanda.",bp2:"Midnight Angel."},vr:[]},

{id:"ramonda",n:"Ramonda",sp:["human"],aff:["wakanda"],st:"Deceased",o:"Queen Mother of Wakanda.",h:"Ruled after T'Challa's death; killed during the Talokan attack.",ab:"Leadership.",ap:{bp1:"Queen Mother.",bp2:"Queen; dies."},vr:[]},

{id:"mbaku",n:"M'Baku",sp:["human"],aff:["wakanda"],st:"Alive",o:"Leader of the Jabari tribe.",h:"Challenged T'Challa, later allied; challenged Shuri for the throne at the end of Wakanda Forever.",ab:"Fighter.",ap:{bp1:"Ally.",av3:"Battle of Wakanda.",bp2:"Ally."},vr:[]},

{id:"namor",n:"Namor",sp:["talokanil","mutant"],aff:["talokan"],st:"Alive",o:"A Mayan-descended child born from the vibranium herb's effects on his mother; a mutant.",h:"King of Talokan, he fought Wakanda over Riri and then allied with Shuri.",ab:"Strength; flight; aquatic.",ap:{bp2:"Antagonist."},vr:[]},

{id:"riri",n:"Riri Williams",a:"Ironheart",sp:["human"],aff:[],st:"Alive",o:"A Chicago MIT student who built a vibranium detector.",h:"Captured by Talokan and fought alongside Wakanda; built her armor and dealt with Mephisto.",ab:"Engineering; Ironheart armor.",ap:{bp2:"Built the detector; fights with Wakanda.",iron:"Lead."},vr:[]},

{id:"valkyrie",n:"Brunnhilde",a:"Valkyrie",sp:["asgardian"],aff:["asgard"],st:"Alive; King of New Asgard",o:"The last Valkyrie, a warrior of Odin's guard.",h:"Survived Hela's slaughter, became a Sakaar scavenger, then helped Thor. Became king of New Asgard.",ab:"Asgardian warrior.",
ap:{thor3:"Joins Thor.",av4:"Battle of Earth; becomes king.",thor4:"Fights Gorr."},vr:[]},

{id:"odin",n:"Odin",sp:["asgardian"],aff:["asgard"],st:"Deceased",o:"King of Asgard.",h:"Banished Thor; locked Hela away; died on Earth.",ab:"Odinforce.",ap:{thor1:"Banishes Thor.",thor2:"King.",thor3:"Dies."},vr:[]},

{id:"frigga",n:"Frigga",sp:["asgardian"],aff:["asgard"],st:"Deceased",o:"Queen of Asgard.",h:"Taught Loki magic; died protecting Jane.",ab:"Sorcery.",ap:{thor1:"Queen.",thor2:"Killed by Malekith.",av4:"Speaks to Thor during the Time Heist."},vr:[]},

{id:"hela",n:"Hela",sp:["asgardian"],aff:["asgard"],st:"Deceased",o:"Odin's firstborn, goddess of death.",h:"Helped conquer the Nine Realms then was imprisoned; returned and was destroyed in Ragnarok.",ab:"Necromancy; weapon conjuring.",ap:{thor3:"Villain."},vr:[]},

{id:"heimdall",n:"Heimdall",sp:["asgardian"],aff:["asgard"],st:"Deceased",o:"Guardian of the Bifrost.",h:"Saved the Asgardians from Hela; killed by Thanos.",ab:"All-seeing sight.",ap:{thor1:"Guards the Bifrost.",thor3:"Rescues refugees.",av3:"Sends Hulk to Earth; dies."},vr:[]},

{id:"korg",n:"Korg",sp:["kronan"],aff:["asgard"],st:"Alive",o:"A Kronan gladiator.",h:"Joined Thor and narrated his legend.",ab:"Rocky body.",ap:{thor3:"Joins Thor.",av4:"Battle of Earth.",thor4:"Narrator."},vr:[]},

{id:"jane",n:"Jane Foster",a:"Mighty Thor",sp:["human"],aff:[],st:"Deceased (Valhalla)",o:"Astrophysicist who met Thor in New Mexico.",h:"Absorbed the Aether; later wielded Mjolnir as the Mighty Thor while dying of cancer.",ab:"Scientist; Thor's powers while wielding Mjolnir.",
ap:{thor1:"Meets Thor.",thor2:"Absorbs the Aether.",thor4:"Becomes the Mighty Thor."},vr:[]},

{id:"gorr",n:"Gorr",a:"God Butcher",sp:["alien"],aff:[],st:"Deceased",o:"A desert-world believer whose god let his daughter die.",h:"Took the Necrosword to kill gods; used Eternity's wish to restore his daughter.",ab:"Necrosword shadow-monsters.",ap:{thor4:"Villain."},vr:[]}
];
