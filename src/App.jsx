import { useState } from "react";

// ── REAL 2026 Greater Victoria Summer Camps ─────────────────────────────────
// Sources: littlelocal.com, westernadventures.ca, vikesrec.ca, bgcsvi.org,
//          qwanoes.ca, falcongymnastics.com, jdfsoccer.ca, royalsoccerclub.com,
//          whitecapsfcyouth.com, campsteam.ca, bytecamp.ca, victoriagymnastics.com
//          inspiresportsvictoria.com, pedalheads.com, kidsklub.ca, bgcsvi.org
// ────────────────────────────────────────────────────────────────────────────

const camps = [

  // ── 🏛 MUNICIPAL / COMMUNITY CENTRES ───────────────────────────────────────
  {
    id:1, name:"City of Victoria Day Camps", org:"City of Victoria",
    cat:"Municipal", type:"Multi-Activity", region:"Victoria",
    location:"Crystal Pool & community centres", age:[3,15], ageLabel:"Ages 3–15",
    price:"$150–$300", priceNum:200, dates:"Jun 29 – Sep 4", duration:"Weekly",
    desc:"City-run camps from 'My First Summer Camp' (ages 3–5) to Teen Adventure. Arts, sports & multi-activity options all summer.",
    emoji:"🏙️", color:"#2980B9",
    url:"https://www.victoria.ca/parks-recreation/recreation", phone:"250-361-0600",
  },
  {
    id:2, name:"Saanich Recreation Day Camps", org:"Saanich Parks Recreation",
    cat:"Municipal", type:"Multi-Activity", region:"Saanich",
    location:"G.R. Pearkes · Cedar Hill · Gordon Head · Commonwealth Place",
    age:[5,17], ageLabel:"Ages 5–17",
    price:"$125–$350", priceNum:200, dates:"Jul 6 – Aug 28", duration:"Weekly",
    desc:"Hundreds of camps at 4 rec centres. Sports, arts, swimming & specialty themes. Partner camps include Kaleidoscope Theatre.",
    emoji:"🏞️", color:"#1E8449",
    url:"https://www.saanich.ca/EN/main/parks-recreation-community/recreation/saanich-day-camps.html", phone:"250-475-5400",
  },
  {
    id:3, name:"Saanich SNPP Playground Camps", org:"Saanich Neighbourhood Playground Program",
    cat:"Municipal", type:"Outdoor", region:"Saanich",
    location:"Marigold · Meadow · Glanford · Horner · Reynolds · Copley Parks",
    age:[5,10], ageLabel:"Ages 5.5–10",
    price:"$100–$180", priceNum:130, dates:"Jul 6 – Aug 28", duration:"Weekly",
    desc:"Most affordable option! Fully outdoor rain-or-shine. Games, crafts, walking trips & free play at 6 neighbourhood parks.",
    emoji:"🌳", color:"#27AE60",
    url:"https://www.saanich.ca/EN/main/parks-recreation-community/community-services/snpp.html", phone:"250-475-5400",
  },
  {
    id:4, name:"West Shore Parks & Rec Camps (WSPR)", org:"West Shore Parks & Recreation",
    cat:"Municipal", type:"Multi-Activity", region:"Langford",
    location:"Juan de Fuca Recreation Centre, Langford/Colwood",
    age:[3,16], ageLabel:"Ages 3–16",
    price:"$150–$350", priceNum:220, dates:"Jun 29 – Sep 4", duration:"Weekly",
    desc:"Move.Learn.Play philosophy. Sports, arts, technology, nature & specialty programs. Multiple Westshore locations.",
    emoji:"🏋️", color:"#1A5276",
    url:"https://www.wspr.ca/programs-registration/activity-guide", phone:"250-474-2080",
  },
  {
    id:5, name:"Panorama Recreation Camps", org:"Panorama Recreation",
    cat:"Municipal", type:"Multi-Activity", region:"Sidney",
    location:"Sidney / North Saanich — Saanich Peninsula",
    age:[4,16], ageLabel:"Ages 4–16",
    price:"$150–$350", priceNum:220, dates:"Jun 29 – Sep 4", duration:"Weekly",
    desc:"50+ camp options on the Saanich Peninsula. Multi-sport, arts & crafts, nature adventure, STEM & specialty themes.",
    emoji:"🌊", color:"#2E86C1",
    url:"https://www.panoramarecreation.ca/program-information/camps", phone:"250-656-7271",
  },
  {
    id:6, name:"SEAPARC Rec Camps", org:"SEAPARC Community Recreation",
    cat:"Municipal", type:"Multi-Activity", region:"Sooke",
    location:"2168 Phillips Road, Sooke",
    age:[5,10], ageLabel:"Ages 5–10",
    price:"$150–$250", priceNum:190, dates:"Jun 29 – Aug 28", duration:"Weekly",
    desc:"Community rec camps in Sooke. Sports, games & creative activities. Before care from 8 AM available.",
    emoji:"🦅", color:"#1ABC9C",
    url:"https://www.seaparc.ca/program-information/activity-guide", phone:"250-642-7529",
  },
  {
    id:7, name:"Oak Bay Recreation Camps", org:"Oak Bay Parks Recreation & Culture",
    cat:"Municipal", type:"Multi-Activity", region:"Victoria",
    location:"Oak Bay Rec Centre & Henderson Rec Centre",
    age:[5,15], ageLabel:"Ages 5–15",
    price:"$150–$300", priceNum:200, dates:"Jul 6 – Aug 28", duration:"Weekly",
    desc:"Swimming, crafts, sports, out-trips & active play at two Oak Bay facilities. Safe, inclusive environment.",
    emoji:"🏊", color:"#5DADE2",
    url:"https://www.oakbay.ca/parks-recreation/active-living-guide/", phone:"250-595-7946",
  },
  {
    id:8, name:"Esquimalt Recreation Camps", org:"Esquimalt Parks & Recreation",
    cat:"Municipal", type:"Multi-Activity", region:"Victoria",
    location:"527 Fraser Street, Esquimalt",
    age:[3,12], ageLabel:"Ages 3–12",
    price:"$150–$300", priceNum:180, dates:"Jun 29 – Aug 28", duration:"Weekly",
    desc:"General + specialty camps: science, coding, soccer & theatre. Extended before/after care available at central Esquimalt Rec Centre.",
    emoji:"🎯", color:"#148F77",
    url:"https://www.esquimalt.ca/camps", phone:"250-412-8500",
  },

  // ── 🌲 OUTDOOR / ADVENTURE ──────────────────────────────────────────────────
  {
    id:9, name:"WEA Classic Day Camp", org:"Western Educational Adventures",
    cat:"Outdoor/Adventure", type:"Outdoor", region:"Victoria",
    location:"Various parks, Greater Victoria",
    age:[6,11], ageLabel:"Ages 6–11",
    price:"$375–$430", priceNum:399, dates:"Jun 29 – Sep 4", duration:"Weekly",
    desc:"Victoria's favourite outdoor camp! Kayaking, archery, hiking, fire-building & wilderness skills. Friday full-day hike included.",
    emoji:"🏕️", color:"#1E8449",
    url:"https://www.westernadventures.ca/summer-camps.htm", phone:"250-888-1622",
  },
  {
    id:10, name:"WEA Adventure X Day Camp", org:"Western Educational Adventures",
    cat:"Outdoor/Adventure", type:"Outdoor", region:"Victoria",
    location:"Various parks, Greater Victoria",
    age:[9,14], ageLabel:"Ages 9–14",
    price:"$399–$450", priceNum:429, dates:"Jun 29 – Sep 4", duration:"Weekly",
    desc:"Advanced: wilderness navigation, fishing, kayaking, paddleboarding, outdoor cooking & marine exploration. Kids choose activities!",
    emoji:"🧭", color:"#D35400",
    url:"https://www.westernadventures.ca/sum-pgm-adventure-x-victoria-summer-day-camp.htm", phone:"250-888-1622",
  },
  {
    id:11, name:"WEA Wild Paws – Saanich (Beaver Lake)", org:"Western Educational Adventures",
    cat:"Outdoor/Adventure", type:"Outdoor", region:"Saanich",
    location:"Beaver Lake Park, Saanich",
    age:[6,11], ageLabel:"Ages 6–11",
    price:"$325–$375", priceNum:349, dates:"Jun 29 – Sep 4", duration:"Weekly",
    desc:"Extended-hours camp for working families. Canoeing at Beaver Lake, shelter-building, hiking & swimming.",
    emoji:"🦫", color:"#148F77",
    url:"https://www.westernadventures.ca/sum-pgm-wild-paws-saanich-langford-day-camp.htm", phone:"250-888-1622",
  },
  {
    id:12, name:"WEA Wild Paws – Langford", org:"Western Educational Adventures",
    cat:"Outdoor/Adventure", type:"Outdoor", region:"Langford",
    location:"West Hills Park, Langford",
    age:[6,11], ageLabel:"Ages 6–11",
    price:"$325–$375", priceNum:349, dates:"Jun 29 – Sep 4", duration:"Weekly",
    desc:"Same great WEA outdoor adventures for working families, conveniently located in the Westshore.",
    emoji:"🐾", color:"#E67E22",
    url:"https://www.westernadventures.ca/sum-pgm-wild-paws-saanich-langford-day-camp.htm", phone:"250-888-1622",
  },
  {
    id:13, name:"WEA Wild Paws – Sooke", org:"Western Educational Adventures",
    cat:"Outdoor/Adventure", type:"Outdoor", region:"Sooke",
    location:"Fred Milne Park, Sooke",
    age:[6,11], ageLabel:"Ages 6–11",
    price:"$325–$375", priceNum:349, dates:"Jun 29 – Sep 4", duration:"Weekly",
    desc:"Outdoor adventure in Sooke. Canoeing, shelter-building, hiking, navigation, geocaching & swimming.",
    emoji:"🌲", color:"#145A32",
    url:"https://www.westernadventures.ca/sum-pgm-wild-paws-saanich-langford-day-camp.htm", phone:"250-888-1622",
  },
  {
    id:14, name:"WEA Overnight Camp (6-Day)", org:"Western Educational Adventures",
    cat:"Outdoor/Adventure", type:"Overnight", region:"Sooke",
    location:"Camp Jubilee, 9548 West Coast Rd, Sooke",
    age:[8,17], ageLabel:"Ages 8–17",
    price:"$850–$999", priceNum:899, dates:"Jun 29 – Sep 4", duration:"6 Days",
    desc:"Sun–Fri sleepaway. Canoeing, kayaking, hiking, geocaching & backcountry overnight. 13-day option includes 4-night expedition.",
    emoji:"🌙", color:"#6C3483",
    url:"https://www.westernadventures.ca/summer-overnight-camps-victoria.htm", phone:"250-888-1622",
  },
  {
    id:15, name:"YMCA Camp Thunderbird", org:"YMCA-YWCA of Vancouver Island",
    cat:"Outdoor/Adventure", type:"Outdoor", region:"Sooke",
    location:"Camp Thunderbird, Sooke Hills",
    age:[5,11], ageLabel:"Ages 5–11",
    price:"$450–$600", priceNum:520, dates:"Jun 29 – Aug 28", duration:"Weekly",
    desc:"Full-day in the Sooke Hills: canoeing, kayaking, archery, rock climbing, swimming & hiking. Bus included from Victoria & Langford.",
    emoji:"⛺", color:"#E74C3C",
    url:"https://vancouverislandy.com/program-services/outdoor-education-overview/summer-camp-overview/", phone:"250-386-7511",
  },
  {
    id:16, name:"WildPlay Adventure Camps", org:"WildPlay Victoria",
    cat:"Outdoor/Adventure", type:"Outdoor", region:"Langford",
    location:"1767 Island Hwy, Colwood (West Shore Parks grounds)",
    age:[5,14], ageLabel:"Ages 5–14",
    price:"$225–$375", priceNum:295, dates:"Jun 29 – Sep 4", duration:"Weekly",
    desc:"Aerial obstacle park: zip lines & rope courses! Full-week camps (ages 10–14) and Mini half-day camps (ages 5–8).",
    emoji:"🪂", color:"#27AE60",
    url:"https://www.wildplay.com/camps", phone:"250-590-7529",
  },

  // ── ⚽ SPORTS CLUBS ─────────────────────────────────────────────────────────
  {
    id:17, name:"Vikes Sports Camps (UVic)", org:"UVic Vikes Recreation",
    cat:"Sports Club", type:"Sports", region:"Saanich",
    location:"UVic Campus, 3800 Finnerty Rd, Saanich",
    age:[5,17], ageLabel:"Ages 5–17",
    price:"$189–$299", priceNum:249, dates:"Jul 7 – Aug 28", duration:"Weekly",
    desc:"Basketball, soccer, volleyball, track & field, climbing & outdoor camps. Coached by Vikes varsity athletes. Before/after care available.",
    emoji:"🏀", color:"#003087",
    url:"https://vikesrec.ca/camps/", phone:"250-721-8400",
  },
  {
    id:18, name:"JDF Soccer Summer Camp", org:"Juan de Fuca FC (JDF)",
    cat:"Sports Club", type:"Sports", region:"Langford",
    location:"Velodrome Turf, Westshore Parks & Rec, 1767 Island Hwy",
    age:[6,13], ageLabel:"U7–U13",
    price:"~$200–$250", priceNum:220, dates:"Jul 20–24 & Jul 27–31", duration:"2 Weeks",
    desc:"Full-day camp by certified JDF Technical coaches. Skill drills, fun games & team scrimmages. Before/after care available. All levels welcome.",
    emoji:"⚽", color:"#196F3D",
    url:"https://www.jdfsoccer.ca/summer-camps/", phone:"250-474-2080",
  },
  {
    id:19, name:"Whitecaps FC Prospects Camp – Victoria", org:"Whitecaps FC Youth",
    cat:"Sports Club", type:"Sports", region:"Victoria",
    location:"Finlayson Turf, Victoria",
    age:[8,12], ageLabel:"U9–U12",
    price:"$265 (Early Bird $250)", priceNum:265, dates:"Jul 20–24", duration:"1 Week",
    desc:"Half-day 9am–12pm. Experienced players. Led by Whitecaps FC Head Coaches. Game-like activities. Whitecaps t-shirt included.",
    emoji:"🎽", color:"#0047AB",
    url:"https://whitecapsfcyouth.com/victoria-summer-camp/", phone:"604-669-9283",
  },
  {
    id:20, name:"Royal Soccer Club Summer Camp", org:"Royal Soccer Club",
    cat:"Sports Club", type:"Sports", region:"Victoria",
    location:"Various Victoria venues",
    age:[4,14], ageLabel:"Ages 4–14",
    price:"~$200–$250/week", priceNum:220, dates:"Jun 29 – Sep 4", duration:"Weekly",
    desc:"Jun 29–Sep 4 (10 weeks). Morning & afternoon sessions. Sibling discount & early bird pricing. Personal development, team building & fun.",
    emoji:"🥅", color:"#A93226",
    url:"https://royalsoccerclub.com/summer-camp-locations/british-columbia/victoria/", phone:"1-888-308-7767",
  },
  {
    id:21, name:"Pacific FC Trident Youth Camps", org:"Pacific FC Youth Academy",
    cat:"Sports Club", type:"Sports", region:"Langford",
    location:"Starlight Stadium area, Langford",
    age:[6,14], ageLabel:"Ages 6–14",
    price:"~$200–$300", priceNum:250, dates:"Jul–Aug 2026", duration:"Weekly",
    desc:"Train with Pacific FC first-team coaches & players. CPL pro-club coaching experience. Supplemental soccer development.",
    emoji:"🌊", color:"#FF6600",
    url:"https://www.canpl.ca/pacificfc/pfcyouth/home-page", phone:"250-590-0711",
  },

  // ── 🤸 GYMNASTICS ───────────────────────────────────────────────────────────
  {
    id:22, name:"Victoria Gymnastics Summer Camps", org:"Victoria Gymnastics",
    cat:"Gymnastics", type:"Sports", region:"Victoria",
    location:"Westshore — Victoria Gymnastics facility",
    age:[3,12], ageLabel:"Ages 3.5–12",
    price:"$166–$195+GST/week", priceNum:190, dates:"Jul–Aug 2026", duration:"Weekly",
    desc:"Kindergym through Recreation levels. Morning (9–12) & afternoon (1–4) sessions. 3 months of gym time condensed into 1 week!",
    emoji:"🤸", color:"#8E44AD",
    url:"https://www.victoriagymnastics.com/programs/other/summer-camps-2023", phone:"250-478-4148",
  },
  {
    id:23, name:"Inspire Sports Victoria Gym Camps", org:"Inspire Sports Victoria",
    cat:"Gymnastics", type:"Sports", region:"Victoria",
    location:"Inspire Sports Victoria — supercentre facility",
    age:[4,16], ageLabel:"Ages 4–16",
    price:"~$200–$320", priceNum:250, dates:"Jun 29 – Sep 4", duration:"Weekly",
    desc:"Gymnastics, parkour & trampoline/tumbling (CANJUMP). Recreational to Olympic-level training. Certified coaches. Registration open!",
    emoji:"🏅", color:"#E74C3C",
    url:"https://www.inspiresportsvictoria.com/camps", phone:"250-412-3030",
  },
  {
    id:24, name:"Falcon Gymnastics Summer Camps", org:"Falcon Gymnastics Club",
    cat:"Gymnastics", type:"Sports", region:"Victoria",
    location:"Falcon Gymnastics, Victoria",
    age:[5,14], ageLabel:"Ages 5–14",
    price:"~$175–$250", priceNum:210, dates:"Jul–Aug 2026", duration:"Weekly",
    desc:"Beginner to advanced gymnastics. Competitive club with 43-year history. Garden City Invitational host club.",
    emoji:"🦅", color:"#C0392B",
    url:"https://falcongymnastics.com/camps/summer-camps/", phone:"250-383-3838",
  },
  {
    id:25, name:"West Coast Rhythmic Gymnastics Camps", org:"West Coast Rhythmic Gymnastics",
    cat:"Gymnastics", type:"Sports", region:"Victoria",
    location:"Victoria — West Coast RG facility",
    age:[3,18], ageLabel:"Ages 3+",
    price:"~$180–$280", priceNum:220, dates:"Jul–Aug 2026", duration:"Weekly",
    desc:"40+ year club. Recreational, Pre-Competitive & Competitive levels. Ribbon, ball, hoop & clubs. Girls & boys welcome.",
    emoji:"🎀", color:"#E91E63",
    url:"https://westcoastrhythmics.ca/", phone:"250-380-7277",
  },

  // ── 💻 CODING / STEM ────────────────────────────────────────────────────────
  {
    id:26, name:"Camp STEAM – Victoria", org:"Camp STEAM Canada",
    cat:"Coding/STEM", type:"Coding & STEM", region:"Victoria",
    location:"Victoria & Langford locations",
    age:[6,13], ageLabel:"Ages 6–13",
    price:"~$300–$400", priceNum:350, dates:"Jul–Aug 2026", duration:"Weekly",
    desc:"4 engaging STEAM themes each running twice. Impact activities: code messages to ISS, NASA challenges, world record attempts!",
    emoji:"🚀", color:"#0D47A1",
    url:"https://campsteam.ca/summer-camps/victoria/", phone:"1-888-855-1776",
  },
  {
    id:27, name:"Byte Camp – Victoria", org:"Byte Camp",
    cat:"Coding/STEM", type:"Coding & STEM", region:"Victoria",
    location:"Victoria — confirmed locations TBA",
    age:[8,17], ageLabel:"Ages 8–17",
    price:"~$350–$450", priceNum:395, dates:"Jul–Aug 2026", duration:"Weekly",
    desc:"Coding, 3D animation, game design, music/video production, 3D printing & app building. University & college student instructors.",
    emoji:"💾", color:"#1565C0",
    url:"https://bytecamp.ca/calendar/", phone:"1-888-299-8324",
  },
  {
    id:28, name:"Science Venture STEM Camps", org:"Science Venture (UVic)",
    cat:"Coding/STEM", type:"Coding & STEM", region:"Saanich",
    location:"MacLaurin Building, UVic, 3800 Finnerty Rd",
    age:[5,17], ageLabel:"K–Grade 12",
    price:"$250–$400", priceNum:300, dates:"Jul 6 – Aug 22", duration:"Weekly",
    desc:"30+ year program. Hands-on science, engineering, coding & maker programs led by UVic students.",
    emoji:"🔬", color:"#00796B",
    url:"https://www.scienceventure.ca/", phone:"250-472-4694",
  },
  {
    id:29, name:"SMUS Building AI Overnight Camp", org:"St. Michaels University School",
    cat:"Coding/STEM", type:"Coding & STEM", region:"Victoria",
    location:"3400 Richmond Road, Victoria",
    age:[13,17], ageLabel:"Ages 13–17",
    price:"$2,800 domestic / $4,500 intl", priceNum:2800, dates:"Jul 5–18", duration:"2 Weeks",
    desc:"Byte Camp U partnership: deep-dive AI concepts. Advanced level. Overnight residential on campus.",
    emoji:"🤖", color:"#1ABC9C",
    url:"https://www.smus.ca/camps/overnight/buildingAI", phone:"250-370-6170",
  },

  // ── 🎭 ARTS / THEATRE / DANCE ───────────────────────────────────────────────
  {
    id:30, name:"Kaleidoscope Theatre Camps", org:"Kaleidoscope Theatre for Young People",
    cat:"Arts/Theatre/Dance", type:"Arts & Theatre", region:"Victoria",
    location:"620 Herald St, Victoria; GNS & Saanich Rec Centres",
    age:[5,18], ageLabel:"Ages 5–18",
    price:"$200–$380", priceNum:280, dates:"Jul 6 – Aug 28", duration:"Weekly",
    desc:"50+ years of professional youth theatre! Camp Curtain Call, Stage Stars, Show Biz Kids & Acting Adventures. Multiple venues.",
    emoji:"🎭", color:"#7B241C",
    url:"https://kaleidoscope.bc.ca/programs-types/summer-camps/", phone:"250-383-8124",
  },
  {
    id:31, name:"Ballet Victoria Summer Intensive", org:"Ballet Victoria",
    cat:"Arts/Theatre/Dance", type:"Arts & Theatre", region:"Victoria",
    location:"Ballet Victoria — Victoria",
    age:[8,18], ageLabel:"Ages 8–18",
    price:"~$300–$500", priceNum:380, dates:"Jul–Aug 2026", duration:"Weekly",
    desc:"Led by principal dancers of Ballet Victoria. Challenging dance experience. Professional faculty with unique technical & artistic coaching.",
    emoji:"🩰", color:"#AD1457",
    url:"https://www.balletvictoria.ca/", phone:"250-380-2430",
  },
  {
    id:32, name:"Victoria Academy of Ballet Summer Camp", org:"Victoria Academy of Ballet",
    cat:"Arts/Theatre/Dance", type:"Arts & Theatre", region:"Victoria",
    location:"Victoria Academy of Ballet",
    age:[4,18], ageLabel:"Ages 4+",
    price:"~$250–$400", priceNum:300, dates:"Jul–Aug 2026", duration:"Weekly",
    desc:"Ballet, jazz, contemporary, character & conditioning. Pre-pointe/pointe work. Technique, artistic development & performance.",
    emoji:"👠", color:"#C2185B",
    url:"https://www.victoriaacademyofballet.com/", phone:"250-370-9280",
  },
  {
    id:33, name:"AGGV Visual Arts Camps", org:"Art Gallery of Greater Victoria",
    cat:"Arts/Theatre/Dance", type:"Arts & Theatre", region:"Victoria",
    location:"1040 Moss Street, Victoria",
    age:[5,18], ageLabel:"Ages 5–18",
    price:"$200–$350", priceNum:250, dates:"Jul 6 – Aug 22", duration:"Half-day/Weekly",
    desc:"Half-day visual arts in AGGV's historic studios. Small classes, artist-grade materials, inspired by world-class gallery collection. Bursaries available.",
    emoji:"🎨", color:"#CB4335",
    url:"https://shop.aggv.ca/collections/spring-summer-break-camps", phone:"250-384-4101",
  },
  {
    id:34, name:"The Paint Box Art Camps", org:"The Paint Box",
    cat:"Arts/Theatre/Dance", type:"Arts & Theatre", region:"Victoria",
    location:"1284 Gladstone Ave, Victoria",
    age:[4,14], ageLabel:"Ages 4–14",
    price:"$200–$350", priceNum:250, dates:"Jul 6 – Aug 28", duration:"Weekly",
    desc:"Themed camps, max 10 students. Drawing, painting, comic book making, 3D sculpture & more.",
    emoji:"🖌️", color:"#E74C3C",
    url:"http://www.thepaintbox-victoria.com/summer-art-camps.html", phone:"250-590-8556",
  },
  {
    id:35, name:"McTavish Academy of Art Camps", org:"McTavish Academy of Art",
    cat:"Arts/Theatre/Dance", type:"Arts & Theatre", region:"Sidney",
    location:"1720 McTavish Road, North Saanich",
    age:[5,15], ageLabel:"Ages 5–15",
    price:"$275–$400", priceNum:320, dates:"Jul 6 – Aug 22", duration:"Weekly",
    desc:"18,000 sq ft on 4.2 acres. Art & Nature, Science Meets Art, mural painting, sewing & mixed media. Indoor + outdoor covered studios.",
    emoji:"🖼️", color:"#A04000",
    url:"https://mctavishacademy.ca/summer-camps/", phone:"250-656-2042",
  },
  {
    id:36, name:"Birdhouse Creative Studio Camps", org:"Birdhouse Creative Studio",
    cat:"Arts/Theatre/Dance", type:"Arts & Theatre", region:"Langford",
    location:"#137 – 1335 Bear Mountain Pkwy, Langford",
    age:[4,12], ageLabel:"Ages 4–12",
    price:"$200–$300", priceNum:240, dates:"Jul 6 – Aug 22", duration:"Weekly",
    desc:"Hands-on creativity: cardboard arcades, dream builds, slime, puppets & nature art. Big imagination weekly themes!",
    emoji:"🏠", color:"#FD79A8",
    url:"https://www.birdhousecreativestudio.com/summer-camps", phone:"250-391-6888",
  },

  // ── 🏫 PRIVATE SCHOOLS ──────────────────────────────────────────────────────
  {
    id:37, name:"SMUS Day Camps (50+ options)", org:"St. Michaels University School",
    cat:"Private School", type:"Multi-Activity", region:"Victoria",
    location:"3400 Richmond Road, Victoria",
    age:[3,17], ageLabel:"Ages 3–17",
    price:"$295–$495", priceNum:350, dates:"Jul 5 – Aug 14", duration:"Weekly",
    desc:"50+ weekly camps: arts, sports, digital media, STEM & performing arts. Two campuses. One of Victoria's most extensive programs.",
    emoji:"🏫", color:"#1F618D",
    url:"https://www.smus.ca/camps/day", phone:"250-370-6170",
  },
  {
    id:38, name:"GNS Summer Camps (Oceanfront)", org:"Glenlyon Norfolk School",
    cat:"Private School", type:"Multi-Activity", region:"Victoria",
    location:"1701 Beach Drive, Victoria (oceanfront campus)",
    age:[4,17], ageLabel:"Ages 4–17",
    price:"$250–$500", priceNum:320, dates:"Jul 6 – Aug 22", duration:"Weekly",
    desc:"Stunning oceanfront campus! Kayaking, volleyball, field hockey, AI coding, coastal adventure & Kaleidoscope musical theatre.",
    emoji:"⛵", color:"#2471A3",
    url:"https://www.mygns.ca/community/camps/gns-summer-camps/", phone:"250-370-6800",
  },
  {
    id:39, name:"Saint Margaret's School Camps", org:"Saint Margaret's School",
    cat:"Private School", type:"Multi-Activity", region:"Victoria",
    location:"1080 Lucas Avenue, Victoria",
    age:[5,19], ageLabel:"Ages 5–19",
    price:"$250–$450", priceNum:300, dates:"Jul 6 – Aug 22", duration:"Weekly",
    desc:"Sports, science, visual arts, coding, sewing, musical theatre, volleyball & basketball on SMS's 22-acre campus.",
    emoji:"🌿", color:"#27AE60",
    url:"https://www.stmarg.ca/pages/summer-camps-2026", phone:"250-479-7171",
  },
  {
    id:40, name:"CCCS Summer Camps", org:"Christ Church Cathedral School (CCCS)",
    cat:"Private School", type:"Multi-Activity", region:"Victoria",
    location:"Christ Church Cathedral School, Victoria",
    age:[4,14], ageLabel:"Ages 4–14",
    price:"~$250–$400", priceNum:300, dates:"Jul–Aug 2026", duration:"Weekly",
    desc:"IB World Continuum School. Inquiry-based learning, arts, athletics & camps across two unique campuses.",
    emoji:"⛪", color:"#784212",
    url:"https://www.christchurchcathedralschool.ca/", phone:"250-383-1923",
  },

  // ── 🙏 FAITH-BASED / CHURCH CAMPS ──────────────────────────────────────────
  {
    id:41, name:"Camp Qwanoes – Christian Adventure", org:"Camp Qwanoes",
    cat:"Faith/Church", type:"Overnight", region:"Victoria",
    location:"Cowichan Bay, Vancouver Island (between Victoria & Nanaimo)",
    age:[8,18], ageLabel:"Ages 8–18",
    price:"$225 deposit / ~$800–$1,100 full", priceNum:900, dates:"Jun–Aug 2026", duration:"Weekly (overnight)",
    desc:"Est. 1966. 55-acre waterfront. 75+ activities: wakeboarding, archery, mountain boarding & SkyScraper. Christian faith-based, all backgrounds welcome.",
    emoji:"✝️", color:"#1A5276",
    url:"https://qwanoes.ca/summer/", phone:"250-748-7560",
  },
  {
    id:42, name:"BGC South Vancouver Island Camps", org:"BGC South Vancouver Island",
    cat:"Faith/Church", type:"Multi-Activity", region:"Victoria",
    location:"Multiple clubs across Greater Victoria & Sooke",
    age:[5,12], ageLabel:"Ages 5–12",
    price:"Low-cost / subsidized", priceNum:100, dates:"Jun 29 – Sep 4", duration:"Weekly",
    desc:"Affordable community camps for all families. RISE Youth Camp in Sooke also available. Inclusion support provided. Registration opens April 23.",
    emoji:"💚", color:"#1E8449",
    url:"https://bgcsvi.org/programs/summer-camps/", phone:"250-386-8464",
  },

  // ── 🚴 SPECIALTY / PRIVATE ──────────────────────────────────────────────────
  {
    id:43, name:"Pedalheads Bike Camps", org:"Pedalheads",
    cat:"Specialty/Private", type:"Sports", region:"Victoria",
    location:"Multiple Victoria locations",
    age:[2,12], ageLabel:"Ages 2–12",
    price:"$175–$295", priceNum:220, dates:"Jun 22 – Sep 4", duration:"Weekly",
    desc:"Learn-to-ride & trail biking. From training wheels to road-ready. Certified instructors, small groups, structured level system.",
    emoji:"🚲", color:"#F39C12",
    url:"https://pedalheads.com/en/camp", phone:"1-800-353-3836",
  },
  {
    id:44, name:"Kids Klub Summer Camps", org:"Kids Klub",
    cat:"Specialty/Private", type:"Multi-Activity", region:"Saanich",
    location:"Beaver Lake · Pearkes · Torquay · Northridge · Western & more",
    age:[5,12], ageLabel:"Ages 5–12",
    price:"$260–$320", priceNum:280, dates:"Jun 29 – Aug 28", duration:"Weekly",
    desc:"Licensed childcare + fun out-trips: Bug Zoo, Butterfly Gardens, beaches, bowling & movies. All excursions included in weekly fee.",
    emoji:"🌈", color:"#E67E22",
    url:"https://www.kidsklub.ca/summer-day-camps", phone:"250-881-1223",
  },
  {
    id:45, name:"Braefoot Community Specialty Camps", org:"Braefoot Community Association",
    cat:"Specialty/Private", type:"Multi-Activity", region:"Victoria",
    location:"Braefoot Park, 4440 Chatterton Way, Victoria",
    age:[3,12], ageLabel:"Ages 3–12",
    price:"$200–$350", priceNum:250, dates:"Jun 29 – Aug 28", duration:"Weekly",
    desc:"Unique themes: baseball (with HarbourCats!), road hockey, kayaking, earth science, space exploration & wilderness survival. Before/after care.",
    emoji:"🏡", color:"#D35400",
    url:"https://www.braefoot.ca/summer-camps", phone:"250-477-6221",
  },
  {
    id:46, name:"HarbourCats MLB PlayBall Camp", org:"Victoria HarbourCats",
    cat:"Specialty/Private", type:"Sports", region:"Victoria",
    location:"Wilson's Group Stadium, Royal Athletic Park",
    age:[5,12], ageLabel:"Ages 5–12",
    price:"FREE", priceNum:0, dates:"Jun 6 (Sat) 12–3pm", duration:"1 Day",
    desc:"FREE MLB PlayBall camp sponsored by A&W. Jun 6, 12–3pm at Royal Athletic Park. Boys & girls, all levels. Max 100 spots.",
    emoji:"⚾", color:"#E74C3C",
    url:"https://harbourcats.com/harbourcats-announce-2026-aw-summer-kids-camps/", phone:"778-265-0327",
  },
  {
    id:47, name:"HarbourCats Indoor Baseball Camps", org:"Victoria HarbourCats",
    cat:"Specialty/Private", type:"Sports", region:"Victoria",
    location:"Edwards Family Training Centre, Cook St, Victoria",
    age:[12,17], ageLabel:"Ages 12–17",
    price:"$200–$250/week · All 8 weeks $1,900", priceNum:225, dates:"Jul 7 – Aug 28 (half-day)", duration:"Weekly",
    desc:"Indoor half-day 1–4pm. Run by HarbourCats & Collegiate Cats. Max 15/week. Weekly or full-season option.",
    emoji:"🧢", color:"#2C3E50",
    url:"https://harbourcats.com/harbourcats-announce-2026-aw-summer-kids-camps/", phone:"778-265-0327",
  },
  {
    id:48, name:"Rex Sports Volleyball & Multi-Sport", org:"Rex Sports",
    cat:"Specialty/Private", type:"Sports", region:"Victoria",
    location:"Victoria — various venues",
    age:[8,17], ageLabel:"Ages 8–17",
    price:"~$150–$250", priceNum:200, dates:"Jun 29 – Sep 4", duration:"Weekly",
    desc:"Fun-first sports camps. Basketball, volleyball & multi-sport. Recreational & skill-building focus. South Island Volleyball partner.",
    emoji:"🏐", color:"#1565C0",
    url:"https://rexsports.ca/", phone:"250-888-0000",
  },
  {
    id:49, name:"Highland Pacific Golf Junior Camps", org:"Highland Pacific Golf",
    cat:"Specialty/Private", type:"Sports", region:"Victoria",
    location:"Highland Pacific Golf, Victoria",
    age:[7,17], ageLabel:"Ages 7–17",
    price:"~$250–$350", priceNum:295, dates:"Jul–Aug 2026", duration:"Weekly",
    desc:"18-hole championship course. Junior golf camps for all skill levels. Friendly, relaxed atmosphere on one of Victoria's best courses.",
    emoji:"⛳", color:"#2E7D32",
    url:"https://www.highlandpacific.com/", phone:"250-474-4444",
  },
  {
    id:50, name:"PISE Inclusive Sport Camps", org:"Pacific Institute for Sport Excellence",
    cat:"Specialty/Private", type:"Sports", region:"Saanich",
    location:"PISE — 4371 Interurban Rd, Saanich",
    age:[5,17], ageLabel:"All ages & abilities",
    price:"~$150–$300", priceNum:200, dates:"Jun 29 – Sep 4", duration:"Weekly",
    desc:"Coed, inclusive. Cricket, cycling, boccia, wheelchair basketball, Zumba, archery, orienteering, acro yoga & slacklining.",
    emoji:"♿", color:"#0277BD",
    url:"https://www.pise.ca/", phone:"250-220-2500",
  },

  // ── 💚 BGC SOUTH VANCOUVER ISLAND ──────────────────────────────────────────
  {
    id:51, name:"BGC SVI – Summer Day Camps", org:"BGC South Vancouver Island",
    cat:"Community/Non-Profit", type:"Multi-Activity", region:"Victoria",
    location:"Multiple club locations across Greater Victoria",
    age:[5,12], ageLabel:"Ages 5–12",
    price:"Low-cost / subsidized", priceNum:99, dates:"Jun 29 – Sep 4", duration:"Weekly",
    desc:"Affordable, inclusive day camps at BGC club sites across Victoria. Arts, sports, games & daily activities. Inclusion support available. Registration opens Apr 23.",
    emoji:"💚", color:"#1E8449",
    url:"https://bgcsvi.org/programs/summer-camps/", phone:"250-386-8464",
  },
  {
    id:52, name:"BGC Camp Wildwood – Overnight", org:"BGC South Vancouver Island",
    cat:"Community/Non-Profit", type:"Overnight", region:"Sooke",
    location:"Camp Wildwood, Sooke BC",
    age:[8,16], ageLabel:"Ages 8–16",
    price:"Subsidized / sliding scale", priceNum:150, dates:"Jul–Aug 2026", duration:"Weekly (overnight)",
    desc:"BGC's overnight camp in Sooke. Nature-based programming, campfires, canoeing & team activities. Subsidized rates for BGC families. Inclusive environment.",
    emoji:"🌲", color:"#27AE60",
    url:"https://bgcsvi.org/programs/campwildwood/", phone:"250-386-8464",
  },
  {
    id:53, name:"BGC RISE Youth Camp – Sooke", org:"BGC South Vancouver Island",
    cat:"Community/Non-Profit", type:"Multi-Activity", region:"Sooke",
    location:"Sooke BGC Club location",
    age:[10,16], ageLabel:"Ages 10–16",
    price:"Low-cost / subsidized", priceNum:99, dates:"Jul–Aug 2026", duration:"Weekly",
    desc:"Teen-focused summer camp in Sooke. Leadership skills, outdoor challenges, community involvement & youth empowerment.",
    emoji:"🌟", color:"#16A085",
    url:"https://bgcsvi.org/programs/summer-camps/", phone:"250-386-8464",
  },

  // ── 🏀 PRIVATE SPORTS ACADEMIES ────────────────────────────────────────────
  {
    id:54, name:"Jumpshot Basketball Academy Camps", org:"Jumpshot Basketball Academy",
    cat:"Specialty/Private", type:"Sports", region:"Victoria",
    location:"St. Margaret's School, 1080 Lucas Ave, Victoria",
    age:[5,18], ageLabel:"Ages 5–18",
    price:"~$200–$350", priceNum:250, dates:"Jun 29 – Sep 4", duration:"Weekly",
    desc:"Elite AAU youth basketball camps. Beginner to advanced. Dribbling, shooting, defence & game play. Also at Langford & Saanich locations.",
    emoji:"🏀", color:"#E67E22",
    url:"https://www.jumpshotbasketball.org/camps--programs.html", phone:"N/A – register online",
  },
  {
    id:55, name:"Victoria Shamrocks Lacrosse Camps", org:"Victoria Shamrocks / VI Lacrosse",
    cat:"Specialty/Private", type:"Sports", region:"Victoria",
    location:"Various fields, Greater Victoria",
    age:[6,16], ageLabel:"Ages 6–16",
    price:"~$200–$350", priceNum:250, dates:"Jul–Aug 2026", duration:"Weekly",
    desc:"Box & field lacrosse camps. Skills, drills, team play & conditioning. Run by Vancouver Island lacrosse associations.",
    emoji:"🥍", color:"#C0392B",
    url:"https://www.vilacrosse.ca/", phone:"250-383-7392",
  },
  {
    id:56, name:"Tennis Victoria Junior Summer Camps", org:"Tennis Victoria / local clubs",
    cat:"Specialty/Private", type:"Sports", region:"Victoria",
    location:"Gordon Head Tennis Club · Oak Bay Tennis Club",
    age:[7,17], ageLabel:"Ages 7–17",
    price:"~$200–$350", priceNum:250, dates:"Jul 6 – Aug 28", duration:"Weekly",
    desc:"Beginner to competitive junior tennis. Stroke development, match play & fun drills. Hot Shots programs for younger kids. Outdoor courts.",
    emoji:"🎾", color:"#F1C40F",
    url:"https://tennisbc.org/", phone:"250-598-3900",
  },
  {
    id:57, name:"Victoria Swim Club Summer Camp", org:"Victoria Swim Club / VSC",
    cat:"Specialty/Private", type:"Sports", region:"Victoria",
    location:"Saanich Commonwealth Place & Crystal Pool",
    age:[6,16], ageLabel:"Ages 6–16",
    price:"~$200–$350", priceNum:250, dates:"Jul–Aug 2026", duration:"Weekly",
    desc:"Stroke technique, starts & turns for competitive and recreational swimmers. Fun pool games, relays & mini-meets.",
    emoji:"🏊", color:"#0099CC",
    url:"https://www.victoriaswimclub.ca/", phone:"250-475-7600",
  },
  {
    id:58, name:"Island Ice Hockey Summer Camps", org:"Victoria Royals / Island Ice Hockey",
    cat:"Specialty/Private", type:"Sports", region:"Victoria",
    location:"Save-On-Foods Memorial Centre ice",
    age:[6,17], ageLabel:"Ages 6–17",
    price:"~$400–$600", priceNum:480, dates:"Jul–Aug 2026", duration:"Weekly",
    desc:"On-ice skills: skating, puck-handling, shooting & positional play. Dryland training included. Run by WHL Victoria Royals-affiliated instructors.",
    emoji:"🏒", color:"#1565C0",
    url:"https://www.victoriaroyals.com/", phone:"250-220-7889",
  },

  // ── 💃 DANCE / MUSIC / PERFORMING ARTS ─────────────────────────────────────
  {
    id:59, name:"Dance Victoria Summer Intensives", org:"Dance Victoria / local studios",
    cat:"Arts/Theatre/Dance", type:"Arts & Theatre", region:"Victoria",
    location:"Various dance studios, Victoria",
    age:[7,18], ageLabel:"Ages 7–18",
    price:"~$250–$450", priceNum:320, dates:"Jul–Aug 2026", duration:"Weekly",
    desc:"Ballet, hip hop, jazz, contemporary & musical theatre dance intensives. Multiple local studios offering week-long themed camps.",
    emoji:"💃", color:"#E91E63",
    url:"https://www.dancevictoria.com/", phone:"250-381-1302",
  },
  {
    id:60, name:"Victoria Conservatory of Music Camps", org:"Victoria Conservatory of Music (VCM)",
    cat:"Arts/Theatre/Dance", type:"Arts & Theatre", region:"Victoria",
    location:"900 Johnson Street, Victoria",
    age:[7,18], ageLabel:"Ages 7–18",
    price:"~$300–$450", priceNum:350, dates:"Jul 6 – Aug 28", duration:"Weekly",
    desc:"Summer music camps: rock band, songwriting, vocal performance, piano, strings & music production. Culminates in live performance.",
    emoji:"🎵", color:"#7B241C",
    url:"https://vcm.bc.ca/programs/summer-camps/", phone:"250-386-5311",
  },
  {
    id:61, name:"Theatre SKAM / Youth Theatre Camps", org:"Theatre SKAM",
    cat:"Arts/Theatre/Dance", type:"Arts & Theatre", region:"Victoria",
    location:"Various Victoria venues",
    age:[10,18], ageLabel:"Ages 10–18",
    price:"~$200–$350", priceNum:260, dates:"Jul–Aug 2026", duration:"Weekly",
    desc:"Devised theatre, improv, playwriting & performance. Youth-driven storytelling. Small group, professional directors. Showcases at end of week.",
    emoji:"🎪", color:"#6C3483",
    url:"https://www.theatreskam.ca/", phone:"250-386-1892",
  },

  // ── ⛪ ADDITIONAL CHURCH / FAITH-BASED ─────────────────────────────────────
  {
    id:62, name:"Glenlyon Norfolk School (GNS) Camps", org:"Glenlyon Norfolk School",
    cat:"Private School", type:"Multi-Activity", region:"Victoria",
    location:"1701 Beach Drive, Victoria (oceanfront)",
    age:[4,17], ageLabel:"Ages 4–17",
    price:"$250–$500", priceNum:320, dates:"Jul 6 – Aug 22", duration:"Weekly",
    desc:"Stunning oceanfront campus. Kayaking, volleyball, field hockey, AI coding, coastal adventure & Kaleidoscope musical theatre partner programs.",
    emoji:"⛵", color:"#2471A3",
    url:"https://www.mygns.ca/community/camps/gns-summer-camps/", phone:"250-370-6800",
  },
  {
    id:63, name:"Saanich Peninsula Christian Camp", org:"Peninsula Community Church",
    cat:"Faith/Church", type:"Multi-Activity", region:"Sidney",
    location:"Sidney / North Saanich area",
    age:[6,14], ageLabel:"Ages 6–14",
    price:"~$150–$250", priceNum:175, dates:"Jul–Aug 2026", duration:"Weekly",
    desc:"Faith-based day camp with outdoor games, crafts, bible stories, music & community. Welcoming to all families regardless of background.",
    emoji:"🕊️", color:"#5D6D7E",
    url:"https://www.peninsulacommunity.ca/", phone:"250-656-7351",
  },
  {
    id:64, name:"Camp Imadene – Church Camp", org:"Imadene / United Church",
    cat:"Faith/Church", type:"Overnight", region:"Sooke",
    location:"Near Sooke / West Vancouver Island",
    age:[8,17], ageLabel:"Ages 8–17",
    price:"~$600–$900", priceNum:700, dates:"Jul–Aug 2026", duration:"Weekly (overnight)",
    desc:"United Church overnight camp. Canoeing, swimming, campfires, worship & community. Bursaries available for families in need.",
    emoji:"⛵", color:"#1A5276",
    url:"https://imadene.ca/", phone:"250-478-6960",
  },
  {
    id:65, name:"Cedar Springs Bible Camp", org:"Cedar Springs / Saanich Alliance Church",
    cat:"Faith/Church", type:"Multi-Activity", region:"Saanich",
    location:"Saanich Alliance Church, Victoria",
    age:[5,12], ageLabel:"Ages 5–12",
    price:"~$150–$200", priceNum:160, dates:"Jul–Aug 2026", duration:"Weekly",
    desc:"Vacation Bible School–style day camp with games, crafts, music & faith-based activities. Welcoming, fun environment for kids of all backgrounds.",
    emoji:"✝️", color:"#884EA0",
    url:"https://www.saanichalliance.ca/", phone:"250-479-3831",
  },

  // ── 🎓 ACADEMIC / SPECIALTY PRIVATE ────────────────────────────────────────
  {
    id:66, name:"Kumon Learning Centre Camps", org:"Kumon Victoria",
    cat:"Specialty/Private", type:"Coding & STEM", region:"Victoria",
    location:"Multiple Kumon centres, Victoria & Saanich",
    age:[4,18], ageLabel:"Ages 4–18",
    price:"~$150–$300", priceNum:200, dates:"Jun 29 – Sep 4", duration:"Weekly",
    desc:"Math & reading enrichment summer programs. Keep learning sharp over summer. Self-paced, mastery-based worksheets & assignments.",
    emoji:"📚", color:"#E67E22",
    url:"https://www.kumon.com/victoria-bc/", phone:"250-479-6868",
  },
  {
    id:67, name:"Sylvan Learning Summer Camps", org:"Sylvan Learning Victoria",
    cat:"Specialty/Private", type:"Coding & STEM", region:"Victoria",
    location:"Sylvan Learning Centre, Victoria",
    age:[5,17], ageLabel:"Ages 5–17",
    price:"~$200–$400", priceNum:280, dates:"Jun 29 – Sep 4", duration:"Weekly",
    desc:"Academic enrichment summer programs: math, reading, writing & STEM. Personalized instruction to prevent summer slide & boost confidence.",
    emoji:"✏️", color:"#2980B9",
    url:"https://www.sylvanlearning.com/victoria/", phone:"250-382-8300",
  },
  {
    id:68, name:"iD Tech Camps – Victoria area", org:"iD Tech",
    cat:"Coding/STEM", type:"Coding & STEM", region:"Victoria",
    location:"UVic campus / SMUS campus",
    age:[7,17], ageLabel:"Ages 7–17",
    price:"~$400–$700", priceNum:499, dates:"Jul–Aug 2026", duration:"Weekly",
    desc:"Game design, coding, robotics, filmmaking & 3D modeling. Small classes (max 8 per instructor). International program on local campuses.",
    emoji:"🕹️", color:"#1565C0",
    url:"https://www.idtech.com/locations/canada-summer-camps/victoria-bc", phone:"1-888-709-8324",
  },
];

// ── 🎂 BIRTHDAY PARTY VENUES ───────────────────────────────────────────────
const birthdayParties = [
  { id:"p1", kind:"party", name:"SEAPARC Pool & Arena Parties", org:"SEAPARC Recreation Centre", cat:"Swimming/Skating", type:"Birthday Party", region:"Sooke", location:"2168 Phillips Road, Sooke", age:[3,12], ageLabel:"Ages 3+", price:"Varies", priceNum:200, dates:"Year-round", duration:"Party booking", desc:"Swimming and skating birthday party options at Sooke's community recreation centre. Good local option for active kids.", emoji:"🏊", color:"#1ABC9C", url:"https://www.seaparc.ca/", phone:"250-642-7529" },
  { id:"p2", kind:"party", name:"Woodside Farm Birthday Parties", org:"Woodside Farm", cat:"Farm/Animals", type:"Birthday Party", region:"Sooke", location:"7119 West Coast Road, Sooke", age:[3,12], ageLabel:"Kids/families", price:"Varies", priceNum:250, dates:"Seasonal", duration:"Party booking", desc:"Farm-style birthday option with animals and outdoor space. Best for families looking for a nature/farm experience.", emoji:"🐐", color:"#2E7D32", url:"https://www.woodside.farm/", phone:"Check website" },
  { id:"p3", kind:"party", name:"Sooke Region Museum Party / Event Space", org:"Sooke Region Museum", cat:"Museum/Educational", type:"Birthday Party", region:"Sooke", location:"2070 Phillips Road, Sooke", age:[4,12], ageLabel:"Kids/families", price:"Varies", priceNum:150, dates:"Year-round", duration:"Rental/booking", desc:"Local museum and event space option for quieter, educational or community-style birthday gatherings.", emoji:"🏛️", color:"#795548", url:"https://sookeregionmuseum.ca/", phone:"250-642-6351" },
  { id:"p4", kind:"party", name:"Sooke Community Hall Rentals", org:"Sooke Community Association", cat:"Hall Rental", type:"Birthday Party", region:"Sooke", location:"2037 Shields Road, Sooke", age:[1,18], ageLabel:"All ages", price:"Varies", priceNum:150, dates:"Year-round", duration:"Rental", desc:"Simple hall rental option for families who want to bring their own food, decorations, and activities.", emoji:"🎈", color:"#D35400", url:"https://sookecommunityhall.com/", phone:"Check website" },
  { id:"p5", kind:"party", name:"West Shore Parks & Rec Birthday Parties", org:"West Shore Parks & Recreation", cat:"Swimming/Skating", type:"Birthday Party", region:"Langford", location:"1767 Island Highway, Colwood/Langford", age:[3,14], ageLabel:"Kids/families", price:"Varies", priceNum:220, dates:"Year-round", duration:"Party booking", desc:"Popular Westshore birthday party options including swimming, skating, sports, and facility rentals.", emoji:"🏊", color:"#1A5276", url:"https://www.wspr.ca/", phone:"250-474-8611" },
  { id:"p6", kind:"party", name:"PlayZone at City Centre Park", org:"City Centre Park", cat:"Indoor Play", type:"Birthday Party", region:"Langford", location:"1097 Langford Parkway, Langford", age:[2,10], ageLabel:"Young kids", price:"Varies", priceNum:250, dates:"Year-round", duration:"Party booking", desc:"Indoor play birthday option for younger children. Useful for rainy-day birthday parties.", emoji:"🛝", color:"#E67E22", url:"https://citycentrepark.ca/", phone:"250-391-1738" },
  { id:"p7", kind:"party", name:"Langford Lanes Birthday Parties", org:"Langford Lanes", cat:"Bowling", type:"Birthday Party", region:"Langford", location:"1097 Langford Parkway, Langford", age:[4,14], ageLabel:"Kids/families", price:"Varies", priceNum:220, dates:"Year-round", duration:"Party booking", desc:"Bowling birthday parties in Langford. Easy option for school-age kids and groups.", emoji:"🎳", color:"#8E44AD", url:"https://langfordlanes.com/", phone:"250-391-1738" },
  { id:"p8", kind:"party", name:"WildPlay Victoria Parties", org:"WildPlay Victoria", cat:"Outdoor Adventure", type:"Birthday Party", region:"Langford", location:"1767 Island Highway, Colwood", age:[5,14], ageLabel:"Ages 5+", price:"Varies", priceNum:300, dates:"Seasonal", duration:"Party booking", desc:"Outdoor adventure birthday option with aerial courses and active challenges. Best for older or adventurous kids.", emoji:"🪂", color:"#27AE60", url:"https://www.wildplay.com/victoria", phone:"250-590-7529" },
  { id:"p9", kind:"party", name:"Flying Squirrel Victoria", org:"Flying Squirrel Trampoline Park", cat:"Trampoline/Active", type:"Birthday Party", region:"Victoria", location:"808 Viewfield Road, Victoria", age:[4,14], ageLabel:"Kids/families", price:"Varies", priceNum:300, dates:"Year-round", duration:"Party booking", desc:"Trampoline park birthday parties with active play and party room options. Popular for high-energy kids.", emoji:"🤸", color:"#E74C3C", url:"https://flyingsquirrelsports.ca/victoria-british-columbia/", phone:"250-590-9498" },
  { id:"p10", kind:"party", name:"Laser City Fun Centre", org:"Laser City Victoria", cat:"Laser Tag/Arcade", type:"Birthday Party", region:"Victoria", location:"Victoria", age:[6,16], ageLabel:"Ages 6+", price:"Varies", priceNum:250, dates:"Year-round", duration:"Party booking", desc:"Laser tag and arcade-style birthday party option for school-age kids and tweens.", emoji:"🔫", color:"#C0392B", url:"https://lasercity.ca/victoria/", phone:"Check website" },
  { id:"p11", kind:"party", name:"Victoria Bug Zoo Birthday Parties", org:"Victoria Bug Zoo", cat:"Animals/Educational", type:"Birthday Party", region:"Victoria", location:"631 Courtney Street, Victoria", age:[4,12], ageLabel:"Kids/families", price:"Varies", priceNum:220, dates:"Year-round", duration:"Party booking", desc:"Educational and memorable party option for kids who love bugs, animals, and hands-on learning.", emoji:"🪲", color:"#6D4C41", url:"https://www.victoriabugzoo.ca/", phone:"250-384-2847" },
  { id:"p12", kind:"party", name:"Victoria Butterfly Gardens", org:"Victoria Butterfly Gardens", cat:"Animals/Nature", type:"Birthday Party", region:"Saanich", location:"1461 Benvenuto Avenue, Brentwood Bay", age:[3,12], ageLabel:"Kids/families", price:"Varies", priceNum:250, dates:"Year-round", duration:"Visit/booking", desc:"Tropical garden experience with butterflies, birds, and other creatures. Good for nature-loving children.", emoji:"🦋", color:"#AD1457", url:"https://butterflygardens.com/", phone:"250-652-3822" },
  { id:"p13", kind:"party", name:"Hands On Pottery", org:"Hands On Pottery", cat:"Art/Craft", type:"Birthday Party", region:"Victoria", location:"Victoria", age:[4,14], ageLabel:"Kids/families", price:"Varies", priceNum:250, dates:"Year-round", duration:"Party booking", desc:"Paint-your-own pottery birthday party option. Good for creative kids and calmer group activities.", emoji:"🎨", color:"#CB4335", url:"https://handsonpottery.ca/", phone:"Check website" },
  { id:"p14", kind:"party", name:"The Paint Box Art Parties", org:"The Paint Box", cat:"Art/Craft", type:"Birthday Party", region:"Victoria", location:"1284 Gladstone Avenue, Victoria", age:[4,14], ageLabel:"Ages 4–14", price:"Varies", priceNum:250, dates:"Year-round", duration:"Party booking", desc:"Art studio birthday option with drawing, painting, and creative projects for small groups.", emoji:"🖌️", color:"#E74C3C", url:"http://www.thepaintbox-victoria.com/", phone:"250-590-8556" },
  { id:"p15", kind:"party", name:"Blenkinsop Adventure Mini Golf", org:"Blenkinsop Adventure Golf", cat:"Mini Golf", type:"Birthday Party", region:"Saanich", location:"4239 Blenkinsop Road, Saanich", age:[4,14], ageLabel:"Kids/families", price:"Varies", priceNum:180, dates:"Seasonal", duration:"Party/visit", desc:"Outdoor mini golf birthday option for families looking for a simple active party.", emoji:"⛳", color:"#2E7D32", url:"https://blenkinsopadventuregolf.com/", phone:"250-721-2001" },
  { id:"p16", kind:"party", name:"Haunted Manor Mini Golf", org:"Haunted Manor", cat:"Mini Golf/Indoor Fun", type:"Birthday Party", region:"Victoria", location:"711 Yates Street, Victoria", age:[6,16], ageLabel:"Kids/families", price:"Varies", priceNum:220, dates:"Year-round", duration:"Party/visit", desc:"Indoor mini golf and ping pong experience downtown. Better for older kids who enjoy themed activities.", emoji:"👻", color:"#6C3483", url:"https://hauntedmanorvictoria.com/", phone:"778-265-3999" },
  { id:"p17", kind:"party", name:"Mr. Tubbs Ice Cream & Family Fun Zone", org:"Mr. Tubbs", cat:"Indoor Fun", type:"Birthday Party", region:"Saanich", location:"3459 Tillicum Road, Saanich", age:[3,12], ageLabel:"Kids/families", price:"Varies", priceNum:220, dates:"Year-round", duration:"Party booking", desc:"Classic local birthday option with ice cream and family fun activities.", emoji:"🍦", color:"#F39C12", url:"https://mrtubbs.ca/", phone:"250-386-7867" },
  { id:"p18", kind:"party", name:"Panorama Recreation Birthday Parties", org:"Panorama Recreation", cat:"Swimming/Skating", type:"Birthday Party", region:"Sidney", location:"1885 Forest Park Drive, North Saanich", age:[3,14], ageLabel:"Kids/families", price:"Varies", priceNum:220, dates:"Year-round", duration:"Party booking", desc:"Saanich Peninsula recreation birthday options including pool, arena, and facility bookings.", emoji:"🏊", color:"#2E86C1", url:"https://www.panoramarecreation.ca/", phone:"250-656-7271" },
  { id:"p19", kind:"party", name:"McTavish Academy of Art Parties", org:"McTavish Academy of Art", cat:"Art/Craft", type:"Birthday Party", region:"Sidney", location:"1720 McTavish Road, North Saanich", age:[5,15], ageLabel:"Kids/families", price:"Varies", priceNum:280, dates:"Year-round", duration:"Party/booking", desc:"Creative art venue with indoor and outdoor studio space. Good for craft, painting, and creative birthday themes.", emoji:"🖼️", color:"#A04000", url:"https://mctavishacademy.ca/", phone:"250-652-2722" },
  { id:"p20", kind:"party", name:"Mary Winspear Centre Rentals", org:"Mary Winspear Centre", cat:"Hall Rental", type:"Birthday Party", region:"Sidney", location:"2243 Beacon Avenue, Sidney", age:[1,18], ageLabel:"All ages", price:"Varies", priceNum:250, dates:"Year-round", duration:"Rental", desc:"Community venue rental option for larger DIY birthday parties, family gatherings, or special events.", emoji:"🎂", color:"#2471A3", url:"https://marywinspear.ca/", phone:"250-656-0275" },
];

// ── FILTERS ──────────────────────────────────────────────────────────────────
const allRegions = ["All","Victoria","Saanich","Langford","Colwood","Sidney","Sooke"];
const allCats    = ["All","Municipal","Outdoor/Adventure","Sports Club","Gymnastics","Coding/STEM","Arts/Theatre/Dance","Private School","Faith/Church","Community/Non-Profit","Specialty/Private"];
const allPartyCats = ["All", ...new Set(birthdayParties.map(p=>p.cat))];

// ── 🏡 CHILDCARE DIRECTORY STARTER LISTINGS ───────────────────────────────
// Starter directory only. Availability should be confirmed directly with each centre.
const childcares = [
  { id:"cc1", kind:"childcare", name:"Happy Campers Preschool", org:"Happy Campers", cat:"Preschool", type:"3-5 Years", region:"Sooke", location:"Sooke, BC", age:[3,5], ageLabel:"3-5 Years", price:"Availability Unknown", priceNum:999, dates:"Year-round", duration:"Preschool", availability:"Unknown", desc:"Local preschool program in Sooke. Availability should be confirmed directly with the centre.", emoji:"🏡", color:"#2E7D32", url:"https://happycamperschildcare.ca/", phone:"Check website" },
  { id:"cc2", kind:"childcare", name:"Sooke Family Resource Society Child Care", org:"Sooke Family Resource Society", cat:"Group Child Care", type:"3-5 Years / School Age", region:"Sooke", location:"Sooke, BC", age:[3,12], ageLabel:"3-5 / School Age", price:"Availability Unknown", priceNum:999, dates:"Year-round", duration:"Childcare", availability:"Unknown", desc:"Community-based family and child care programs in Sooke. Contact the organization for current program details and space availability.", emoji:"💚", color:"#1E8449", url:"https://sfrs.ca/", phone:"Check website" },
  { id:"cc3", kind:"childcare", name:"SEAPARC Preschool", org:"SEAPARC Recreation Centre", cat:"Preschool", type:"3-5 Years", region:"Sooke", location:"2168 Phillips Road, Sooke", age:[3,5], ageLabel:"3-5 Years", price:"Availability Unknown", priceNum:999, dates:"School year", duration:"Preschool", availability:"Unknown", desc:"Community recreation preschool option in Sooke. Contact SEAPARC for current registration and availability.", emoji:"🧸", color:"#1ABC9C", url:"https://www.seaparc.ca/", phone:"250-642-7529" },
  { id:"cc4", kind:"childcare", name:"YMCA-YWCA Child Care – Westhills / Langford", org:"YMCA-YWCA of Vancouver Island", cat:"Group Child Care", type:"Infant/Toddler / 3-5 Years", region:"Langford", location:"Langford, BC", age:[0,5], ageLabel:"Infant/Toddler / 3-5", price:"Availability Unknown", priceNum:999, dates:"Year-round", duration:"Childcare", availability:"Unknown", desc:"YMCA-YWCA child care option in the Westshore area. Contact YMCA-YWCA for current age groups, waitlist, and spaces.", emoji:"🏫", color:"#0E7C5A", url:"https://vancouverislandy.com/child-care/", phone:"250-386-7511" },
  { id:"cc5", kind:"childcare", name:"YMCA-YWCA Hocking Child Care", org:"YMCA-YWCA of Vancouver Island", cat:"Group Child Care", type:"Infant/Toddler / 3-5 Years", region:"Langford", location:"Langford, BC", age:[0,5], ageLabel:"Infant/Toddler / 3-5", price:"Availability Unknown", priceNum:999, dates:"Year-round", duration:"Childcare", availability:"Unknown", desc:"YMCA-YWCA licensed child care program in Langford. Families should confirm current availability directly.", emoji:"🏫", color:"#0E7C5A", url:"https://vancouverislandy.com/child-care/", phone:"250-386-7511" },
  { id:"cc6", kind:"childcare", name:"Kids & Company Langford", org:"Kids & Company", cat:"Group Child Care", type:"Infant/Toddler / 3-5 Years", region:"Langford", location:"Langford, BC", age:[0,5], ageLabel:"Infant/Toddler / 3-5", price:"Availability Unknown", priceNum:999, dates:"Year-round", duration:"Childcare", availability:"Unknown", desc:"Child care provider with programs for young children. Contact the centre for current openings and waitlist information.", emoji:"🌈", color:"#F39C12", url:"https://kidsandcompany.com/", phone:"Check website" },
  { id:"cc7", kind:"childcare", name:"Colwood Kids Early Childhood Centre", org:"Colwood Kids", cat:"Group Child Care", type:"3-5 Years", region:"Colwood", location:"Colwood, BC", age:[3,5], ageLabel:"3-5 Years", price:"Availability Unknown", priceNum:999, dates:"Year-round", duration:"Childcare", availability:"Unknown", desc:"Westshore child care option. Please confirm program details and current availability directly.", emoji:"🧒", color:"#2980B9", url:"#", phone:"Check directly" },
  { id:"cc8", kind:"childcare", name:"Royal Bay Child Care", org:"Royal Bay area childcare", cat:"Group Child Care", type:"3-5 Years / School Age", region:"Colwood", location:"Royal Bay / Colwood, BC", age:[3,12], ageLabel:"3-5 / School Age", price:"Availability Unknown", priceNum:999, dates:"Year-round", duration:"Childcare", availability:"Unknown", desc:"Starter listing for Royal Bay / Colwood area child care. Update with verified centre details as available.", emoji:"🏡", color:"#2471A3", url:"#", phone:"Check directly" },
  { id:"cc9", kind:"childcare", name:"Kids & Company Victoria", org:"Kids & Company", cat:"Group Child Care", type:"Infant/Toddler / 3-5 Years", region:"Victoria", location:"Victoria, BC", age:[0,5], ageLabel:"Infant/Toddler / 3-5", price:"Availability Unknown", priceNum:999, dates:"Year-round", duration:"Childcare", availability:"Unknown", desc:"Victoria child care option. Families should confirm location, age groups, and current spaces directly with Kids & Company.", emoji:"🌈", color:"#F39C12", url:"https://kidsandcompany.com/", phone:"Check website" },
  { id:"cc10", kind:"childcare", name:"Oaklands Neighbourhood House Child Care", org:"Oaklands Community Association", cat:"Group Child Care", type:"3-5 Years / School Age", region:"Victoria", location:"Victoria, BC", age:[3,12], ageLabel:"3-5 / School Age", price:"Availability Unknown", priceNum:999, dates:"Year-round", duration:"Childcare", availability:"Unknown", desc:"Community-based child care and family programs in Victoria. Contact Oaklands for current program details and availability.", emoji:"🌿", color:"#27AE60", url:"https://oaklands.life/", phone:"Check website" },
  { id:"cc11", kind:"childcare", name:"James Bay Child Care Society", org:"James Bay Child Care Society", cat:"Group Child Care", type:"3-5 Years / School Age", region:"Victoria", location:"James Bay, Victoria", age:[3,12], ageLabel:"3-5 / School Age", price:"Availability Unknown", priceNum:999, dates:"Year-round", duration:"Childcare", availability:"Unknown", desc:"Community child care provider in James Bay. Contact directly for waitlist and vacancy information.", emoji:"🏘️", color:"#1A5276", url:"https://www.jamesbaychildcare.ca/", phone:"Check website" },
  { id:"cc12", kind:"childcare", name:"Fernwood NRG Child Care", org:"Fernwood NRG", cat:"Group Child Care", type:"3-5 Years / School Age", region:"Victoria", location:"Fernwood, Victoria", age:[3,12], ageLabel:"3-5 / School Age", price:"Availability Unknown", priceNum:999, dates:"Year-round", duration:"Childcare", availability:"Unknown", desc:"Fernwood community child care and family programs. Contact the organization for current spaces and eligibility.", emoji:"🌱", color:"#1E8449", url:"https://fernwoodnrg.ca/", phone:"Check website" },
  { id:"cc13", kind:"childcare", name:"Gordon Head Recreation Preschool", org:"Saanich Recreation", cat:"Preschool", type:"3-5 Years", region:"Saanich", location:"Gordon Head, Saanich", age:[3,5], ageLabel:"3-5 Years", price:"Availability Unknown", priceNum:999, dates:"School year", duration:"Preschool", availability:"Unknown", desc:"Recreation-based preschool option in Saanich. Confirm registration and availability with Saanich Recreation.", emoji:"🧸", color:"#1E8449", url:"https://www.saanich.ca/EN/main/parks-recreation-community/recreation.html", phone:"250-475-5400" },
  { id:"cc14", kind:"childcare", name:"Cedar Hill Recreation Preschool", org:"Saanich Recreation", cat:"Preschool", type:"3-5 Years", region:"Saanich", location:"Cedar Hill, Saanich", age:[3,5], ageLabel:"3-5 Years", price:"Availability Unknown", priceNum:999, dates:"School year", duration:"Preschool", availability:"Unknown", desc:"Saanich recreation preschool option. Contact Saanich Recreation for current program details and space availability.", emoji:"🎨", color:"#27AE60", url:"https://www.saanich.ca/EN/main/parks-recreation-community/recreation.html", phone:"250-475-5400" },
  { id:"cc15", kind:"childcare", name:"G.R. Pearkes Recreation Preschool", org:"Saanich Recreation", cat:"Preschool", type:"3-5 Years", region:"Saanich", location:"Saanich, BC", age:[3,5], ageLabel:"3-5 Years", price:"Availability Unknown", priceNum:999, dates:"School year", duration:"Preschool", availability:"Unknown", desc:"Preschool option through Saanich Recreation. Verify current registration, waitlist, and class times directly.", emoji:"🏫", color:"#1E8449", url:"https://www.saanich.ca/EN/main/parks-recreation-community/recreation.html", phone:"250-475-5400" },
  { id:"cc16", kind:"childcare", name:"Panorama Recreation Preschool", org:"Panorama Recreation", cat:"Preschool", type:"3-5 Years", region:"Sidney", location:"1885 Forest Park Drive, North Saanich", age:[3,5], ageLabel:"3-5 Years", price:"Availability Unknown", priceNum:999, dates:"School year", duration:"Preschool", availability:"Unknown", desc:"Saanich Peninsula recreation preschool option. Contact Panorama for current registration and availability.", emoji:"🌊", color:"#2E86C1", url:"https://www.panoramarecreation.ca/", phone:"250-656-7271" },
  { id:"cc17", kind:"childcare", name:"Sidney Preschool", org:"Sidney Preschool", cat:"Preschool", type:"3-5 Years", region:"Sidney", location:"Sidney, BC", age:[3,5], ageLabel:"3-5 Years", price:"Availability Unknown", priceNum:999, dates:"School year", duration:"Preschool", availability:"Unknown", desc:"Sidney area preschool listing. Please confirm program details and space availability directly.", emoji:"🧸", color:"#2471A3", url:"#", phone:"Check directly" },
  { id:"cc18", kind:"childcare", name:"Beacon Community Services Child Care", org:"Beacon Community Services", cat:"Group Child Care", type:"3-5 Years / School Age", region:"Sidney", location:"Sidney / Saanich Peninsula", age:[3,12], ageLabel:"3-5 / School Age", price:"Availability Unknown", priceNum:999, dates:"Year-round", duration:"Childcare", availability:"Unknown", desc:"Community services organization with child, youth, and family programs on the Saanich Peninsula. Confirm current child care options directly.", emoji:"💛", color:"#F1C40F", url:"https://beaconcs.ca/", phone:"Check website" },
];

const allChildcareTypes = ["All", ...new Set(childcares.map(c=>c.cat))];
const allChildcareAges = ["All","Infant/Toddler","3-5 Years","School Age"];

const allTypes   = ["All","Sports","Outdoor","Arts & Theatre","Coding & STEM","Multi-Activity","Overnight"];
const allPrices  = ["All","FREE","Under $200","$200–$350","$350–$600","$600+"];
const allAges    = ["All","Ages 3–5","Ages 6–9","Ages 10–13","Ages 14+"];

const catColors = {
  "Municipal":            "#2980B9",
  "Outdoor/Adventure":    "#1E8449",
  "Sports Club":          "#1A5276",
  "Gymnastics":           "#8E44AD",
  "Coding/STEM":          "#00796B",
  "Arts/Theatre/Dance":   "#AD1457",
  "Private School":       "#784212",
  "Faith/Church":         "#5D6D7E",
  "Community/Non-Profit": "#1E8449",
  "Specialty/Private":    "#D35400",
  "Swimming/Skating":      "#2E86C1",
  "Farm/Animals":          "#2E7D32",
  "Museum/Educational":    "#795548",
  "Hall Rental":           "#D35400",
  "Indoor Play":           "#E67E22",
  "Bowling":               "#8E44AD",
  "Outdoor Adventure":     "#27AE60",
  "Trampoline/Active":     "#E74C3C",
  "Laser Tag/Arcade":      "#C0392B",
  "Animals/Educational":   "#6D4C41",
  "Animals/Nature":        "#AD1457",
  "Art/Craft":             "#CB4335",
  "Mini Golf":             "#2E7D32",
  "Mini Golf/Indoor Fun":  "#6C3483",
  "Indoor Fun":            "#F39C12",
};

const typeTag = {
  "Sports":          { bg:"#EBF5FB", text:"#1A5276" },
  "Outdoor":         { bg:"#E9F7EF", text:"#1E6B3C" },
  "Arts & Theatre":  { bg:"#FDF0F5", text:"#6C3483" },
  "Coding & STEM":   { bg:"#E8F8F5", text:"#0E6655" },
  "Multi-Activity":  { bg:"#FEF9E7", text:"#7D6608" },
  "Overnight":       { bg:"#FDF2E9", text:"#784212" },
};

export default function App() {
  const [search,  setSearch]  = useState("");
  const [region,  setRegion]  = useState("All");
  const [cat,     setCat]     = useState("All");
  const [price,   setPrice]   = useState("All");
  const [age,     setAge]     = useState("All");
  const [sel,     setSel]     = useState(null);
  const [showF,   setShowF]   = useState(false);
  const [saved,   setSaved]   = useState([]);
  const [view,    setView]    = useState("home");

  const filtered = camps.filter(c => {
    const q  = search.toLowerCase();
    const ms = [c.name,c.org,c.type,c.cat,c.location,c.desc].some(s=>s.toLowerCase().includes(q));
    const mr = region==="All" || c.region===region;
    const mc = cat==="All"    || c.cat===cat;
    const mp = price==="All"  ||
      (price==="FREE"       && c.priceNum===0) ||
      (price==="Under $200" && c.priceNum>0 && c.priceNum<200) ||
      (price==="$200–$350"  && c.priceNum>=200 && c.priceNum<=350) ||
      (price==="$350–$600"  && c.priceNum>350 && c.priceNum<=600) ||
      (price==="$600+"      && c.priceNum>600);
    const ma = age==="All" ||
      (age==="Ages 3–5"   && c.age[0]<=5) ||
      (age==="Ages 6–9"   && c.age[0]<=9  && c.age[1]>=6) ||
      (age==="Ages 10–13" && c.age[0]<=13 && c.age[1]>=10) ||
      (age==="Ages 14+"   && c.age[1]>=14);
    return ms&&mr&&mc&&mp&&ma;
  });



  const filteredParties = birthdayParties.filter(p => {
    const q  = search.toLowerCase();
    const ms = [p.name,p.org,p.type,p.cat,p.location,p.desc].some(s=>s.toLowerCase().includes(q));
    const mr = region==="All" || p.region===region;
    const mc = cat==="All" || p.cat===cat;
    const mp = price==="All"  ||
      (price==="FREE"       && p.priceNum===0) ||
      (price==="Under $200" && p.priceNum>0 && p.priceNum<200) ||
      (price==="$200–$350"  && p.priceNum>=200 && p.priceNum<=350) ||
      (price==="$350–$600"  && p.priceNum>350 && p.priceNum<=600) ||
      (price==="$600+"      && p.priceNum>600);
    const ma = age==="All" ||
      (age==="Ages 3–5"   && p.age[0]<=5) ||
      (age==="Ages 6–9"   && p.age[0]<=9  && p.age[1]>=6) ||
      (age==="Ages 10–13" && p.age[0]<=13 && p.age[1]>=10) ||
      (age==="Ages 14+"   && p.age[1]>=14);
    return ms&&mr&&mc&&mp&&ma;
  });

  const filteredChildcare = childcares.filter(c => {
    const q = search.toLowerCase();
    const ms = [c.name,c.org,c.type,c.cat,c.location,c.desc,c.availability].some(s=>String(s).toLowerCase().includes(q));
    const mr = region==="All" || c.region===region;
    const mt = cat==="All" || c.cat===cat;
    const ma = age==="All" ||
      (age==="Infant/Toddler" && (c.type.includes("Infant") || c.age[0] < 3)) ||
      (age==="3-5 Years" && (c.type.includes("3-5") || (c.age[0]<=5 && c.age[1]>=3))) ||
      (age==="School Age" && (c.type.includes("School") || c.age[1]>=6));
    return ms&&mr&&mt&&ma;
  });

  const isPartyMode = view==="parties";
  const isChildcareMode = view==="childcare";
  const actCount = (isChildcareMode ? [region,cat,age] : [region,cat,price,age]).filter(v=>v!=="All").length;
  const allItems = [...camps, ...birthdayParties, ...childcares];
  const isSaved  = id => saved.includes(id);
  const toggleSave = (id,e) => { e.stopPropagation(); setSaved(p=>p.includes(id)?p.filter(s=>s!==id):[...p,id]); };

  const S = {
    app:{ fontFamily:"'Nunito','Segoe UI',sans-serif", background:"#F2F5FA", minHeight:"100vh", maxWidth:430, margin:"0 auto", position:"relative", overflowX:"hidden" },
    hdr:{ background:"linear-gradient(135deg,#1A3A5C 0%,#0E7C5A 100%)", padding:"52px 20px 22px", color:"white", position:"relative", overflow:"hidden" },
    blob1:{ position:"absolute", top:-40, right:-40, width:180, height:180, background:"rgba(255,255,255,0.07)", borderRadius:"50%" },
    blob2:{ position:"absolute", bottom:-50, left:-20, width:160, height:160, background:"rgba(255,255,255,0.04)", borderRadius:"50%" },
    sw:{ background:"linear-gradient(135deg,#1A3A5C,#0E7C5A)", paddingBottom:18 },
    sb:{ margin:"13px 20px 0", background:"white", borderRadius:13, display:"flex", alignItems:"center", padding:"10px 13px", gap:9, boxShadow:"0 4px 16px rgba(26,58,92,0.18)" },
    si:{ border:"none", outline:"none", flex:1, fontSize:14, background:"transparent", color:"#1a2e2a" },
    fb: a=>({ background:a?"#0E7C5A":"#E8F5F0", border:"none", borderRadius:9, padding:"5px 10px", cursor:"pointer", fontSize:12, fontWeight:800, color:a?"white":"#0E7C5A", whiteSpace:"nowrap" }),
    body:{ padding:"16px 20px 110px" },
    st:{ fontSize:15, fontWeight:900, color:"#1a2e2a", marginBottom:11 },
    scroll:{ display:"flex", gap:11, overflowX:"auto", marginBottom:20, paddingBottom:6, scrollbarWidth:"none", marginLeft:-20, marginRight:-20, paddingLeft:20, paddingRight:20 },
    fc: c=>({ minWidth:175, borderRadius:16, flexShrink:0, cursor:"pointer", background:`linear-gradient(135deg,${c}EE,${c}88)`, padding:"14px 13px", color:"white", boxShadow:`0 6px 16px ${c}44` }),
    cc:{ background:"white", borderRadius:15, padding:"12px", marginBottom:8, cursor:"pointer", boxShadow:"0 2px 9px rgba(0,0,0,0.06)", display:"flex", gap:10, alignItems:"flex-start" },
    eb: c=>({ width:46, height:46, borderRadius:11, background:`${c}18`, display:"flex", alignItems:"center", justifyContent:"center", fontSize:21, flexShrink:0 }),
    tag: t=>({ display:"inline-block", padding:"2px 6px", borderRadius:5, fontSize:10, fontWeight:800, background:typeTag[t]?.bg||"#EEE", color:typeTag[t]?.text||"#555", marginRight:3 }),
    catTag: c=>({ display:"inline-block", padding:"1px 6px", borderRadius:4, fontSize:10, fontWeight:700, background:`${catColors[c]||"#888"}18`, color:catColors[c]||"#888", marginRight:3 }),
    svBtn: a=>({ background:"none", border:"none", fontSize:18, cursor:"pointer", color:a?"#E74C3C":"#DDD", padding:3, flexShrink:0 }),
    ov: s=>({ position:"fixed", inset:0, background:"rgba(0,0,0,0.4)", zIndex:99, opacity:s?1:0, pointerEvents:s?"all":"none", transition:"opacity 0.3s" }),
    sh: s=>({ position:"fixed", bottom:0, left:"50%", transform:s?"translate(-50%,0)":"translate(-50%,110%)", transition:"transform 0.3s cubic-bezier(0.4,0,0.2,1)", background:"white", borderRadius:"20px 20px 0 0", padding:"16px 18px 44px", zIndex:100, width:"100%", maxWidth:430, boxShadow:"0 -8px 36px rgba(0,0,0,0.14)", maxHeight:"90vh", overflowY:"auto" }),
    chipRow:{ display:"flex", gap:7, flexWrap:"wrap", marginBottom:12 },
    chip: a=>({ padding:"5px 11px", borderRadius:16, border:a?"2px solid #0E7C5A":"2px solid #DDD", background:a?"#0E7C5A":"white", color:a?"white":"#555", fontSize:11, fontWeight:700, cursor:"pointer" }),
    nav:{ position:"fixed", bottom:0, left:"50%", transform:"translateX(-50%)", width:"100%", maxWidth:430, background:"white", borderTop:"1px solid #EEE", display:"flex", zIndex:50, padding:"7px 0 18px" },
    ni: a=>({ flex:1, display:"flex", flexDirection:"column", alignItems:"center", gap:2, cursor:"pointer", padding:"3px 0", color:a?"#0E7C5A":"#BBBBCC" }),
    ab:{ width:"100%", padding:"13px", background:"linear-gradient(135deg,#1A3A5C,#0E7C5A)", border:"none", borderRadius:12, color:"white", fontSize:14, fontWeight:900, cursor:"pointer", marginTop:12 },
    ic:{ background:"white", borderRadius:12, padding:14, marginBottom:10, boxShadow:"0 2px 9px rgba(0,0,0,0.05)" },
  };

  const FilterSheet = () => (
    <>
      <div style={S.ov(showF)} onClick={()=>setShowF(false)} />
      <div style={S.sh(showF)}>
        <div style={{ width:32, height:4, background:"#DDD", borderRadius:2, margin:"0 auto 14px" }} />
        <div style={{ fontSize:15, fontWeight:900, marginBottom:14, color:"#1a2e2a" }}>{isChildcareMode?"Filter Childcare":isPartyMode?"Filter Birthday Parties":"Filter Camps"}</div>
        {(isChildcareMode ? [
          { label:"📍 Area",      opts:allRegions, val:region, set:setRegion },
          { label:"🏡 Type",      opts:allChildcareTypes, val:cat, set:setCat },
          { label:"👶 Age Group", opts:allChildcareAges, val:age, set:setAge },
        ] : [
          { label:"📍 Area",      opts:allRegions, val:region, set:setRegion },
          { label:"🗂 Category",  opts:isPartyMode?allPartyCats:allCats,   val:cat,    set:setCat },
          { label:"💰 Price",     opts:allPrices, val:price,  set:setPrice },
          { label:"👦 Age",       opts:allAges,   val:age,    set:setAge },
        ]).map(({label,opts,val,set})=>(
          <div key={label} style={{ marginBottom:14 }}>
            <div style={{ fontSize:10, fontWeight:800, color:"#888", marginBottom:6, textTransform:"uppercase", letterSpacing:0.7 }}>{label}</div>
            <div style={S.chipRow}>
              {opts.map(o=><button key={o} style={S.chip(val===o)} onClick={()=>set(o)}>{o}</button>)}
            </div>
          </div>
        ))}
        <button style={S.ab} onClick={()=>setShowF(false)}>Show {isChildcareMode?filteredChildcare.length:isPartyMode?filteredParties.length:filtered.length} {isChildcareMode?"Centre":isPartyMode?"Place":"Camp"}{(isChildcareMode?filteredChildcare.length:isPartyMode?filteredParties.length:filtered.length)!==1?"s":""}</button>
      </div>
    </>
  );

  const CampCard = ({camp:c}) => (
    <div style={S.cc} onClick={()=>{setSel(c);setView("detail");}}>
      <div style={S.eb(c.color)}>{c.emoji}</div>
      <div style={{ flex:1, minWidth:0 }}>
        <div style={{ display:"flex", justifyContent:"space-between", alignItems:"flex-start" }}>
          <div style={{ flex:1, paddingRight:3 }}>
            <div style={{ fontSize:13, fontWeight:900, color:"#1a2e2a", lineHeight:1.25, marginBottom:1 }}>{c.name}</div>
            <div style={{ fontSize:10, color:"#999", marginBottom:3 }}>{c.org}</div>
          </div>
          <button style={S.svBtn(isSaved(c.id))} onClick={e=>toggleSave(c.id,e)}>{isSaved(c.id)?"♥":"♡"}</button>
        </div>
        <div style={{ marginBottom:3 }}>
          <span style={S.catTag(c.cat)}>{c.cat}</span>
          {c.kind==="childcare"&&<span style={{ display:"inline-block", padding:"2px 6px", borderRadius:4, fontSize:10, fontWeight:800, background:"#F5F5F5", color:"#666" }}>⚪ Unknown</span>}
          {c.priceNum===0&&<span style={{ display:"inline-block", padding:"2px 6px", borderRadius:4, fontSize:10, fontWeight:800, background:"#E8F5E9", color:"#2E7D32" }}>FREE</span>}
        </div>
        <div style={{ fontSize:10, color:"#888", marginBottom:3 }}>📍 {c.region} · {c.ageLabel} · {c.duration}</div>
        <div style={{ display:"flex", justifyContent:"space-between", alignItems:"center" }}>
          <div style={{ fontSize:12, fontWeight:900, color:c.priceNum===0?"#2E7D32":"#1a2e2a" }}>{c.priceNum===0?"FREE":c.price}</div>
          <div style={{ fontSize:10, color:"#AAA" }}>{c.dates}</div>
        </div>
      </div>
    </div>
  );

  const DetailView = ({camp:c}) => (
    <div style={{ background:"#F2F5FA", minHeight:"100vh" }}>
      <div style={{ background:`linear-gradient(135deg,${c.color}CC,${c.color}77)`, padding:"52px 20px 24px", color:"white" }}>
        <button onClick={()=>setView(c.kind==="childcare"?"childcare":c.kind==="party"?"parties":"search")} style={{ background:"rgba(255,255,255,0.2)", border:"none", borderRadius:10, width:34, height:34, cursor:"pointer", color:"white", fontSize:16, marginBottom:12, display:"flex", alignItems:"center", justifyContent:"center" }}>←</button>
        <div style={{ fontSize:10, opacity:0.8, marginBottom:2, textTransform:"uppercase", letterSpacing:1 }}>{c.cat}</div>
        <div style={{ fontSize:42, marginBottom:6 }}>{c.emoji}</div>
        <div style={{ fontSize:10, opacity:0.8, marginBottom:2, textTransform:"uppercase", letterSpacing:0.8 }}>{c.org}</div>
        <div style={{ fontSize:18, fontWeight:900, marginBottom:5, lineHeight:1.2 }}>{c.name}</div>
        <div style={{ fontSize:12, opacity:0.9, lineHeight:1.5 }}>{c.desc}</div>
      </div>
      <div style={{ padding:"14px 18px 130px" }}>
        {c.priceNum===0&&<div style={{ background:"#E8F5E9", border:"1px solid #A5D6A7", borderRadius:10, padding:"9px 12px", fontSize:12, color:"#2E7D32", fontWeight:800, marginBottom:11 }}>🎉 FREE — registration required!</div>}
        <div style={S.ic}>
          <div style={{ fontSize:13, fontWeight:900, marginBottom:10, color:"#1a2e2a" }}>📋 Details</div>
          {[["📍 Area",c.region],["🏠 Location",c.location],["🗂 Category",c.cat],["🏷 Type",c.type],["👦 Ages",c.ageLabel],["📅 Dates",c.dates],["⏱ Duration",c.duration],["💰 Price",c.priceNum===0?"FREE":c.price],["📞 Phone",c.phone]].map(([l,v])=>(
            <div key={l} style={{ display:"flex", gap:8, marginBottom:6, alignItems:"flex-start" }}>
              <div style={{ fontSize:11, color:"#888", minWidth:72, flexShrink:0 }}>{l}</div>
              <div style={{ fontSize:12, color:"#1a2e2a", fontWeight:700, flex:1 }}>{v}</div>
            </div>
          ))}
        </div>
        <button style={S.ab} onClick={()=>window.open(c.url,"_blank")}>{c.kind==="childcare"?"Website / Contact ↗":c.kind==="party"?"Book / More Info ↗":"Register / More Info ↗"}</button>
        <button onClick={e=>toggleSave(c.id,e)} style={{ width:"100%", padding:"11px", background:"white", border:"2px solid #0E7C5A", borderRadius:11, color:"#0E7C5A", fontSize:13, fontWeight:800, cursor:"pointer", marginTop:8 }}>
          {isSaved(c.id)?"♥ Saved":(c.kind==="childcare"?"♡ Save Centre":c.kind==="party"?"♡ Save Place":"♡ Save Camp")}
        </button>
        <div style={{ textAlign:"center", marginTop:9, fontSize:11, color:"#AAA" }}>☎️ {c.phone}</div>
      </div>
    </div>
  );

  if (view==="detail"&&sel) return <div style={S.app}><DetailView camp={sel}/></div>;

  const catGroups = [...new Set(camps.map(c=>c.cat))];

  return (
    <div style={S.app}>
      <div style={S.hdr}>
        <div style={S.blob1}/><div style={S.blob2}/>
        <div style={{ position:"relative", zIndex:1 }}>
          <div style={{ fontSize:10, opacity:0.75, marginBottom:3, letterSpacing:0.5 }}>Greater Victoria BC 🍁 · Free family resource</div>
          <div style={{ fontSize:22, fontWeight:900, lineHeight:1.2, letterSpacing:-0.3 }}>
            {view==="saved"?"Saved ♥":"BC Parents Finder"}
          </div>
          <div style={{ fontSize:10, opacity:0.7, marginTop:4 }}>
            Childcare · Camps · Birthday Parties · Activities
          </div>
        </div>
      </div>

      {view!=="saved"&&(
        <div style={S.sw}>
          <div style={S.sb}>
            <span style={{ fontSize:15 }}>🔍</span>
            <input style={S.si} placeholder={isChildcareMode?"Search childcare, type, area…":isPartyMode?"Search birthday places, type, area…":"Search camps, orgs, type, area…"} value={search}
              onChange={e=>{setSearch(e.target.value); if(view!=="childcare" && view!=="parties") setView("search");}}
              onFocus={()=>{if(view==="home")setView("search");}}/>
            {search&&<button style={{ background:"none", border:"none", cursor:"pointer", color:"#BBB", fontSize:15 }} onClick={()=>setSearch("")}>✕</button>}
            <button style={S.fb(actCount>0)} onClick={()=>setShowF(true)}>Filter {actCount>0&&`(${actCount})`}</button>
          </div>
        </div>
      )}

      <div style={S.body}>
        {view==="home"&&(
          <>
            {/* FREE banner */}
            <div onClick={()=>{setSel(camps.find(c=>c.id===46));setView("detail");}}
              style={{ background:"linear-gradient(135deg,#1B5E20,#388E3C)", borderRadius:13, padding:"11px 14px", marginBottom:16, color:"white", cursor:"pointer" }}>
              <div style={{ fontSize:10, fontWeight:800, opacity:0.85, marginBottom:2, textTransform:"uppercase", letterSpacing:0.7 }}>🎉 FREE EVENT</div>
              <div style={{ fontSize:13, fontWeight:900, marginBottom:1 }}>HarbourCats MLB PlayBall Camp</div>
              <div style={{ fontSize:11, opacity:0.9 }}>⚾ Jun 6 · Ages 5–12 · Royal Athletic Park · No cost!</div>
            </div>



            <div onClick={()=>{setView("parties");setCat("All");setRegion("All");setSearch("");}}
              style={{ background:"linear-gradient(135deg,#AD1457,#F39C12)", borderRadius:13, padding:"11px 14px", marginBottom:16, color:"white", cursor:"pointer" }}>
              <div style={{ fontSize:10, fontWeight:800, opacity:0.85, marginBottom:2, textTransform:"uppercase", letterSpacing:0.7 }}>🎂 NEW SECTION</div>
              <div style={{ fontSize:13, fontWeight:900, marginBottom:1 }}>Birthday Party Finder</div>
              <div style={{ fontSize:11, opacity:0.9 }}>20 places · Sooke · Langford · Victoria · Saanich · Sidney</div>
            </div>

            <div onClick={()=>{setView("childcare");setCat("All");setAge("All");setRegion("All");setSearch("");}}
              style={{ background:"linear-gradient(135deg,#0E7C5A,#F1C40F)", borderRadius:13, padding:"11px 14px", marginBottom:16, color:"white", cursor:"pointer" }}>
              <div style={{ fontSize:10, fontWeight:800, opacity:0.85, marginBottom:2, textTransform:"uppercase", letterSpacing:0.7 }}>🏡 NEW SECTION</div>
              <div style={{ fontSize:13, fontWeight:900, marginBottom:1 }}>Childcare Finder</div>
              <div style={{ fontSize:11, opacity:0.9 }}>{childcares.length} starter listings · Victoria · Langford · Colwood · Sooke · Saanich · Sidney</div>
            </div>

            {/* Category browse */}
            <div style={S.st}>🗂 Browse by Category</div>
            <div style={S.scroll}>
              {catGroups.map(cg=>(
                <div key={cg} style={{ ...S.fc(catColors[cg]||"#888"), minWidth:140, padding:"12px 12px" }}
                  onClick={()=>{setCat(cg);setView("search");}}>
                  <div style={{ fontSize:26, marginBottom:5 }}>
                    {{"Municipal":"🏛","Outdoor/Adventure":"🌲","Sports Club":"⚽","Gymnastics":"🤸","Coding/STEM":"💻","Arts/Theatre/Dance":"🎭","Private School":"🏫","Faith/Church":"✝️","Community/Non-Profit":"💚","Specialty/Private":"⭐"}[cg]||"🏕️"}
                  </div>
                  <div style={{ fontSize:11, fontWeight:900, lineHeight:1.3 }}>{cg}</div>
                  <div style={{ fontSize:10, opacity:0.85, marginTop:4 }}>{camps.filter(c=>c.cat===cg).length} camps</div>
                </div>
              ))}
            </div>

            {/* Area pills */}
            <div style={S.st}>📍 Browse by Area</div>
            <div style={{ display:"flex", gap:7, marginBottom:18, flexWrap:"wrap" }}>
              {["Victoria","Saanich","Langford","Colwood","Sidney","Sooke"].map(r=>(
                <button key={r} style={{ padding:"6px 13px", borderRadius:16, border:"2px solid #0E7C5A", background:region===r?"#0E7C5A":"white", color:region===r?"white":"#0E7C5A", fontWeight:800, fontSize:12, cursor:"pointer" }}
                  onClick={()=>{setRegion(r);setView("search");}}>
                  {r} ({camps.filter(c=>c.region===r).length})
                </button>
              ))}
            </div>

            <div style={S.st}>🏕️ All Camps ({camps.length})</div>
            {camps.map(c=><CampCard key={c.id} camp={c}/>)}
          </>
        )}

        {view==="search"&&(
          <>
            <div style={{ fontSize:12, color:"#888", marginBottom:11 }}>
              <strong style={{ color:"#0E7C5A" }}>{filtered.length}</strong> camp{filtered.length!==1?"s":""} found
            </div>
            {filtered.length===0
              ?<div style={{ textAlign:"center", padding:"44px 16px", color:"#BBB" }}>
                  <div style={{ fontSize:42, marginBottom:9 }}>🏕️</div>
                  <div style={{ fontSize:14, fontWeight:800 }}>No camps match</div>
                  <div style={{ fontSize:12, marginTop:4 }}>Try adjusting your filters</div>
                </div>
              :filtered.map(c=><CampCard key={c.id} camp={c}/>)
            }
          </>
        )}


        {view==="parties"&&(
          <>
            <div style={{ fontSize:12, color:"#888", marginBottom:11 }}>
              <strong style={{ color:"#AD1457" }}>{filteredParties.length}</strong> birthday place{filteredParties.length!==1?"s":""} found
            </div>
            <div style={{ background:"#FFF7FA", border:"1px solid #F8BBD0", borderRadius:12, padding:12, marginBottom:12, fontSize:11, color:"#7B241C", lineHeight:1.5 }}>
              🎂 New: birthday party places around Greater Victoria. Please check each venue's website for current packages, availability, and pricing.
            </div>
            {filteredParties.length===0
              ?<div style={{ textAlign:"center", padding:"44px 16px", color:"#BBB" }}>
                  <div style={{ fontSize:42, marginBottom:9 }}>🎂</div>
                  <div style={{ fontSize:14, fontWeight:800 }}>No birthday places match</div>
                  <div style={{ fontSize:12, marginTop:4 }}>Try adjusting your filters</div>
                </div>
              :filteredParties.map(p=><CampCard key={p.id} camp={p}/>)
            }
          </>
        )}

        {view==="childcare"&&(
          <>
            <div style={{ fontSize:12, color:"#888", marginBottom:11 }}>
              <strong style={{ color:"#0E7C5A" }}>{filteredChildcare.length}</strong> childcare listing{filteredChildcare.length!==1?"s":""} found
            </div>
            <div style={{ background:"#F0FFF8", border:"1px solid #BDEBD7", borderRadius:12, padding:12, marginBottom:12, fontSize:11, color:"#145A32", lineHeight:1.5 }}>
              🏡 New: childcare starter directory. Availability is marked as unknown until confirmed by each provider. Please contact centres directly for current spaces, waitlists, and fees.
            </div>
            {filteredChildcare.length===0
              ?<div style={{ textAlign:"center", padding:"44px 16px", color:"#BBB" }}>
                  <div style={{ fontSize:42, marginBottom:9 }}>🏡</div>
                  <div style={{ fontSize:14, fontWeight:800 }}>No childcare listings match</div>
                  <div style={{ fontSize:12, marginTop:4 }}>Try adjusting your filters</div>
                </div>
              :filteredChildcare.map(c=><CampCard key={c.id} camp={c}/>)
            }
          </>
        )}

        {view==="saved"&&(
          saved.length===0
            ?<div style={{ textAlign:"center", padding:"44px 16px", color:"#BBB" }}>
                <div style={{ fontSize:42, marginBottom:9 }}>♡</div>
                <div style={{ fontSize:14, fontWeight:800 }}>No saved items yet</div>
                <div style={{ fontSize:12, marginTop:4 }}>Tap ♡ to save camps, places, or centres here</div>
              </div>
            :allItems.filter(c=>saved.includes(c.id)).map(c=><CampCard key={c.id} camp={c}/>)
        )}
      </div>

      <div style={S.nav}>
        {[
          {id:"home", icon:"🏠", label:"Home"},
          {id:"search", icon:"🔍", label:"Search"},
          {id:"parties", icon:"🎂", label:"Parties"},
          {id:"childcare", icon:"🏡", label:"Childcare"},
          {id:"saved", icon:"♥", label:saved.length>0?`Saved(${saved.length})`:"Saved"},
        ].map(({id,icon,label})=>(
          <div key={id} style={S.ni(view===id)} onClick={()=>{ if(id==="parties" || id==="childcare" || view==="parties" || view==="childcare") { setCat("All"); setAge("All"); } setView(id); }}>
            <div style={{ fontSize:20 }}>{icon}</div>
            <div style={{ fontSize:10, fontWeight:800 }}>{label}</div>
          </div>
        ))}
      </div>

      <FilterSheet/>
    </div>
  );
}
