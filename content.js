/* Everything you will change later is in this file.

   PHOTOS: put a picture's file name between the quotes of src, e.g. src:'img/wedding-1.webp'. While src is empty, the block shows what goes there.
   VIDEOS: in REEL and in any gallery line, video:'v/film.mp4' plays a film.
   CONTACT: fill whatsapp with country code, digits only, and the booking button opens WhatsApp. */
/* instagram: the username that the icon opens. instagramNames: what the contact row shows; each one is a link, and spaces are only for show */
/* instagram: the username that the icon opens. instagramNames: what the contact row shows; each one is a link, and spaces are only for show */
/* instagram: the username that the icon opens. instagramNames: what the contact row shows; each one is a link, and spaces are only for show */
/* instagram: the username that the icon opens. instagramNames: what the contact row shows; each one is a link, and spaces are only for show */
/* instagram: the username that the icon opens. instagramNames: what the contact row shows; each one is a link, and spaces are only for show */
/* instagram: the username that the icon opens. instagramNames: what the contact row shows; each one is a link, and spaces are only for show */
/* instagram: the username that the icon opens. instagramNames: what the contact row shows; each one is a link, and spaces are only for show */
/* instagram: the username that the icon opens. instagramNames: what the contact row shows; each one is a link, and spaces are only for show */
/* instagram: the username that the icon opens. instagramNames: what the contact row shows; each one is a link, and spaces are only for show */
const CONTACT={whatsapp:'917893216213',phone:'+91 78932 16213',email:'navyastudios19@gmail.com',address:'',area:'Hyderabad. We come to you across Andhra Pradesh, Telangana and Mumbai city.',instagram:'navyastudios',instagramNames:['@navyastudios','@n studios'],youtube:''};

const REEL={src:'',video:'',title:'Show*reel*',line:'Our best films in one minute'};


/* the three blocks on the main page that open as pages. words between *stars* are written by hand in red. photos: put the file name in src */
const MORE={
 about:{heart:'Every person carries a story they think no one wants to hear. We want to hear yours.|❤️',intro:['Navya Studios is one studio for the whole story. We photograph it, film it, advertise it and take it to the people who should see it.',
       'A wedding morning, a product launch, a song, a brand finding its voice: each one gets the same care, from the first conversation to the final frame.'],
  lines:['Before the *camera*','we *listen*','Then we *light it*','and *tell it well*'],
  text:['Everything we make begins as a conversation. We ask what happened, who it is for and what they should feel when they see it.','Only then do the lights go on. The same people who heard the story are there on the day of the shoot, and there again when the last cut is made.'],
  photos:[{size:'tall',src:'img/hero.webp',title:'The studio'},{size:'square',src:'',title:'The lights'},{size:'square',src:'',title:'The cameras'},{size:'wide',src:'',title:'A shoot day'},{size:'wide',src:'',title:'The edit desk'},{size:'wide',src:'',title:'Behind the scenes'}]},
 gallery:{heart:'These are not only pictures. They are mornings, tears and laughter that will never come again. Look slowly.|🤍',intro:['Portraits, dance, weddings and events. Pick a kind below, then tap a photo to see it full screen.'],
  lines:['Look *closer*','Every face','has *a story*'],
  text:['Some of these took a whole day of planning. Some lasted half a second and never came back. We were ready for both.']},
 team:{heart:'We miss our own festivals so that yours can live forever. And we would do it again.|🙏',intro:['Photographers, film makers, editors and planners who like working together, and who like getting it right.'],
  lines:['Many *hands*','one *eye*','one *story*'],
  text:['On every job you meet the people who will actually do the work. They plan it with you, they are there on the day, and they finish it.'],
  photos:[{size:'tall',src:'',title:'On location'},{size:'square',src:'',title:'Setting up'},{size:'square',src:'',title:'Sound'},{size:'wide',src:'',title:'Director and crew'},{size:'wide',src:'',title:'In the edit'},{size:'wide',src:'',title:'Wrap'}]}};
const LINKS=[['Our story','#about','iris','Who we are and how we work'],['Gallery','#gallery','focus','Photos and films from our shoots'],['Our team','#team','star','The people behind the camera'],['Services','#services','grid','Five portfolios, 79 services'],['Contact','#contact','rings','Call, message or visit us']];

/* each portfolio is a page. photos: a service's name and its picture, e.g. "photos":{"Wedding Photography":"img/wedding.webp"} */
/* heart: the words on the back of the portfolio's block on the main page. back: the words on the back of each service block, in the order of list; an emoji may follow the |, and it also chooses the colour. ~ marks where the colour begins; without it the last sentence is coloured */
const SERVICES=[
 {
  "name": "Photography",
  "short": "Weddings, products",
  "laptop": "img/lw-1.webp",
  "img": "img/p-photography.webp",
  "line": "Weddings, families, products and places, kept the way they felt.",
  "n": 5.32,
  "about": {
   "title": "How *we* shoot",
   "n": 5.38,
   "src": "",
   "text": [
    "Every frame starts with a conversation: who is in it, what it means to them and where it will live.",
    "Then come the light, the place and the patience to wait for the real moment. Weddings, families, products and spaces all get the same care."
   ]
  },
  "styles": true,
  "gallery": [
   {
    "size": "tall",
    "src": "img/gp1.webp",
    "title": "Wedding portrait"
   },
   {
    "size": "square",
    "src": "img/gp2.webp",
    "title": "The couple"
   },
   {
    "size": "square",
    "src": "img/gp3.webp",
    "title": "Family"
   },
   {
    "size": "wide",
    "pos": "50% 48%",
    "src": "img/gh1.webp",
    "title": "Haldi and mehendi"
   },
   {
    "size": "wide",
    "pos": "70% 80%",
    "src": "img/gh2.webp",
    "title": "Fashion"
   },
   {
    "size": "wide",
    "pos": "50% 62%",
    "src": "img/gp4.webp",
    "title": "Product"
   }
  ],
  "planphoto": "img/plan-p2.webp",
  "cards": ["img/yp1b.webp", "img/q-p2.webp", "img/q-p3.webp", "img/q-p4.webp"],
  "photos": {"Wedding Photography": "img/sv-wedding.webp", "Pre-Wedding Photography": "img/sv-prewedding.webp", "Post-Wedding Photography": "img/sv-postwedding.webp", "Engagement Photography": "img/s-engagement.webp", "Haldi Photography": "img/sv-haldi.webp", "Mehendi Photography": "img/s-mehendi.webp", "Maternity Photography": "img/sv-maternity.webp", "Newborn Photography": "img/sv-newborn.webp", "Birthday Photography": "img/sv-birthday.webp", "Corporate Event Photography": "img/sv-corporate.webp", "Product Photography": "img/sv-product.webp", "Fashion Photography": "img/sv-fashion.webp", "Portrait Photography": "img/sv-portrait.webp", "Model Photography": "img/sv-model.webp", "Food Photography": "img/sv-food.webp", "Architecture Photography": "img/sv-architecture.webp", "Commercial Photography": "img/sv-commercial.webp", "Drone Photography": "img/sv-drone.webp"},
  "say": [
   "Moments",
   "that stay",
   "forever"
  ],
  "tags": ["Weddings", "Portraits", "Products", "Fashion", "Maternity", "Haldi", "Events"],
  "pick": [
   "Wedding Photography",
   "Haldi Photography",
   "Portrait Photography",
   "Product Photography"
  ],
  "pickword": "shoot",
  "plan": "Plan your shoot",
  "film": {
   "src": "",
   "video": "",
   "title": "On *set*",
   "line": "See how a shoot day works"
  },
  "list": [
   "Wedding Photography",
   "Pre-Wedding Photography",
   "Post-Wedding Photography",
   "Engagement Photography",
   "Haldi Photography",
   "Mehendi Photography",
   "Maternity Photography",
   "Newborn Photography",
   "Birthday Photography",
   "Corporate Event Photography",
   "Product Photography",
   "Fashion Photography",
   "Portrait Photography",
   "Model Photography",
   "Food Photography",
   "Architecture Photography",
   "Commercial Photography",
   "Drone Photography"
  ],
  "notes": [
   "“Some moments deserve to live forever.”",
   "“Every beautiful journey has a beginning.”",
   "“Love is a story without an ending.”",
   "“Every forever begins with a promise.”",
   "“Happiness is painted in beautiful colors.”",
   "“Every detail holds a beautiful memory.”",
   "“The smallest heartbeat creates the biggest love.”",
   "“Tiny moments, endless memories.”",
   "“Every celebration deserves a story.”",
   "“Great achievements deserve to be remembered.”",
   "“Every detail tells a story.”",
   "“Style is temporary, elegance is timeless.”",
   "“Every face has a story.”",
   "“Confidence is the most beautiful expression.”",
   "“Make every flavor a visual experience.”",
   "“Beauty lives in every detail.”",
   "“Make every image speak.”",
   "“See the world beyond boundaries.”"
  ],
  "back": [
   "Your father smiled all day, and cried when no one was looking. We were looking.|❤️",
   "Before the rituals and the crowd, there were two hearts that had already decided.|💞",
   "The guests have gone. The lights are off. And you still look at each other the same way.|🌙",
   "One ring. Two families in happy tears. And a yes your heart had said long before.|💍",
   "Those hands that put haldi on your face once taught you to walk. Remember them this way.|💛",
   "Somewhere in that henna, your mother hid a prayer for you. You will understand it years later.|🌿",
   "Before the first cry, before the first name, there was your heartbeat, teaching another heart to beat.|🤍",
   "Today your whole hand is held by one tiny finger. Tomorrow they will run. Keep today.|👣",
   "They will forget the cake. One day, this photo will remind them how loved they were.|🎂",
   "Years ago it was only a dream in a small room. Today it has a stage. Stand tall, you earned it.|",
   "Behind this product are sleepless nights, borrowed money and one person who never gave up. Let the world see it.|",
   "You were never too much. The room was too small. Walk in anyway.|✨",
   "You have survived every hard day of your life. That strength is on your face. Let us show you.|",
   "They told you no a hundred times, and you still came back. This frame is for that courage.|🔥",
   "Nothing has ever tasted like your mother’s hands. Good food is love you can see.|❤️",
   "Someone gave up years of sleep for these walls. A home is a dream that learned to stand.|🏡",
   "Your work deserves more than a corner of someone’s screen. Let it be seen, and let it be felt.|",
   "From up there, every problem looks small and every road looks possible. Keep going.|🕊️"
  ],
  "heart": "One day, you will search for a voice you can no longer hear, a hug you can no longer feel. ~And a photograph will bring them back. That is why we do this.|🤍"
 },
 {
  "name": "Films",
  "short": "Weddings, music",
  "laptop": "img/lw-2.webp",
  "img": "img/p-films.webp",
  "line": "Wedding films, music videos and documentaries, from first idea to final cut.",
  "n": 2.35,
  "about": {
   "title": "How *we* film",
   "n": 4.82,
   "src": "",
   "text": [
    "A film begins on paper. We find the story first, then plan the shots, the sound and the pace around it.",
    "From the first idea to the final cut it stays with one team, so the film you see is the film we talked about."
   ]
  },
  "gallery": [
   {
    "size": "tall",
    "src": "img/gf7.webp",
    "title": "Wedding film"
   },
   {
    "size": "square",
    "src": "img/gf2.webp",
    "title": "Music video"
   },
   {
    "size": "square",
    "src": "img/gf3.webp",
    "title": "Short film"
   },
   {
    "size": "wide",
    "src": "img/gf4.webp",
    "title": "On location"
   },
   {
    "size": "wide",
    "src": "img/gf6.webp",
    "title": "Behind the scenes"
   },
   {
    "size": "wide",
    "src": "img/gf5.webp",
    "title": "Pre-wedding film"
   }
  ],
  "planphoto": "img/plan-pf2.webp",
  "cards": ["img/q-f1.webp", "img/q-f2.webp", "img/q-f3.webp", "img/q-f4.webp"],
  "photos": {"Wedding Films": "img/sw-f01.webp", "Wedding Cinematography": "img/sw-f02.webp", "Pre-Wedding Films": "img/sw-f03.webp", "Post-Wedding Films": "img/sw-f04.webp", "Engagement Films": "img/sw-f05.webp", "Couple Films": "img/sw-f06.webp", "Event Films": "img/sw-f07.webp", "Corporate Films": "img/sw-f08.webp", "Brand Films": "img/sw-f09.webp", "Promotional Films": "img/xf10.webp", "Documentary Films": "img/sw-f11.webp", "Short Films": "img/sw-f12.webp", "Music Videos": "img/sw-f13.webp", "Commercial Films": "img/yf14.webp", "Real Estate Films": "img/sw-f15.webp", "Drone Cinematography": "img/yf16.webp", "Travel Films": "img/sw-f17.webp", "Behind The Scenes": "img/sw-f18.webp"},
  "say": [
   "Every love",
   "has a",
   "film in it"
  ],
  "tags": ["Wedding films", "Music videos", "Short films", "Documentaries", "Brand films"],
  "pick": [
   "Wedding Films",
   "Music Videos",
   "Short Films",
   "Brand Films"
  ],
  "pickword": "film",
  "plan": "Plan your film",
  "film": {
   "src": "",
   "video": "",
   "title": "Show*reel*",
   "line": "Our films in one minute"
  },
  "list": [
   "Wedding Films",
   "Wedding Cinematography",
   "Pre-Wedding Films",
   "Post-Wedding Films",
   "Engagement Films",
   "Couple Films",
   "Event Films",
   "Corporate Films",
   "Brand Films",
   "Promotional Films",
   "Documentary Films",
   "Short Films",
   "Music Videos",
   "Commercial Films",
   "Real Estate Films",
   "Drone Cinematography",
   "Travel Films",
   "Behind The Scenes"
  ],
  "notes": [
   "“Every love story deserves a beautiful film.”",
   "“Turning emotions into timeless cinema.”",
   "“A beautiful story before forever begins.”",
   "“The journey continues beyond the vows.”",
   "“A promise worth remembering.”",
   "“Two hearts. One beautiful story.”",
   "“Every moment deserves its own story.”",
   "“Your vision deserves the big screen.”",
   "“Great brands are built on great stories.”",
   "“Make every second count.”",
   "“Real stories. Real emotions.”",
   "“Small stories. Powerful emotions.”",
   "“Let the visuals feel the music.”",
   "“Creativity that moves audiences.”",
   "“Experience spaces beyond imagination.”",
   "“A new perspective. A bigger vision.”",
   "“Every destination has a story.”",
   "“Every masterpiece has a journey.”"
  ],
  "back": [
   "Years from now, your children will press play and see how much their parents loved each other.|❤️",
   "Your father’s voice broke for one second in that speech. We kept that second for you, forever.|🤍",
   "You laughed at nothing that day. You were simply happy. That is worth keeping.|💞",
   "Marriage is not the big day. It is the tea, the quarrel, the hand that still finds yours.|🌙",
   "Her eyes said yes before her lips did. Play it again and see.|💍",
   "Out of billions of people, your heart stopped at one.|❤️",
   "The hall will be empty by midnight. What people felt in it does not have to end.|✨",
   "Behind every company is someone who was told it would never work. Tell them your story.|",
   "People do not fall in love with a logo. They fall in love with why you began.|",
   "You have knocked on enough doors. Let your story open the next one.|",
   "Some people change the world quietly. They deserve someone who listens.|🕊️",
   "Ten minutes on a screen can touch what ten years could not.|",
   "You wrote this song on a night nobody knows about. Let the whole world feel that night.|🎶",
   "Do not make them watch. Make them feel, and they will never forget you.|",
   "They are not looking for walls. They are looking for the place where their children will grow up.|🏡",
   "A bird does not ask if the sky is too big. Fly.|🕊️",
   "You will forget the hotel and the bill. You will never forget who you became on that road.|🌄",
   "No one claps for the early mornings and the failed takes. We remember every one of them.|"
  ],
  "heart": "A photograph remembers how you looked. A film remembers how you laughed, how you walked, how your mother called your name. Some things must never go silent.|❤️"
 },
 {
  "name": "Advertising",
  "short": "Ads, campaigns",
  "laptop": "img/lw-3.webp",
  "img": "img/p-advertising.webp",
  "wide": true,
  "line": "Commercials and campaigns people remember the next morning.",
  "n": 4.75,
  "about": {
   "title": "How *we* sell",
   "n": 4.72,
   "src": "",
   "text": [
    "A good commercial says one thing clearly and says it beautifully.",
    "We work out that one thing with you, then build the picture, the light and the words around it, for television, for phones and for the street."
   ]
  },
  "styles": true,
  "gallery": [
   {
    "size": "tall",
    "src": "img/ga1.webp",
    "title": "Product commercial"
   },
   {
    "size": "square",
    "src": "img/ga2.webp",
    "title": "Brand film"
   },
   {
    "size": "square",
    "src": "img/ga3.webp",
    "title": "Food"
   },
   {
    "size": "wide",
    "pos": "50% 62%",
    "src": "img/ga6.webp",
    "title": "Motion graphics"
   },
   {
    "size": "wide",
    "pos": "50% 60%",
    "src": "img/ga7.webp",
    "title": "Fashion campaign"
   }
  ],
  "planphoto": "img/plan-pa2.webp",
  "cards": ["img/q-a1.webp", "img/q-a2.webp", "img/q-a3.webp", "img/q-a4.webp"],
  "photos": {"TV Commercials": "img/xa01.webp", "Brand Commercials": "img/xa02.webp", "Product Advertisements": "img/ya03.webp", "Corporate Advertisements": "img/sw-a04.webp", "Digital Video Ads": "img/xa05.webp", "Promotional Campaigns": "img/xa06.webp", "Food Commercials": "img/sw-a07.webp", "Fashion Campaigns": "img/sw-a08.webp", "Real Estate Advertisements": "img/sw-a09.webp", "3D Product Advertisements": "img/xa10.webp", "Motion Graphics Ads": "img/sw-a11.webp", "Creative Campaigns": "img/xa12.webp"},
  "say": [
   "Ideas",
   "that stick",
   "in minds"
  ],
  "tags": ["Product ads", "Brand films", "Food", "Fashion", "Campaigns"],
  "pick": [
   "TV Commercials",
   "Product Advertisements",
   "Food Commercials",
   "Motion Graphics Ads"
  ],
  "pickword": "ad",
  "plan": "Plan your ad",
  "film": {
   "src": "",
   "video": "",
   "title": "Ad *reel*",
   "line": "Our commercials in one minute"
  },
  "list": [
   "TV Commercials",
   "Brand Commercials",
   "Product Advertisements",
   "Corporate Advertisements",
   "Digital Video Ads",
   "Promotional Campaigns",
   "Food Commercials",
   "Fashion Campaigns",
   "Real Estate Advertisements",
   "3D Product Advertisements",
   "Motion Graphics Ads",
   "Creative Campaigns"
  ],
  "notes": [
   "“A powerful story can change everything.”",
   "“Don’t just build a brand. Build a legacy.”",
   "“Make the ordinary extraordinary.”",
   "“Your vision deserves a powerful voice.”",
   "“Creativity turns attention into opportunity.”",
   "“Make every second count.”",
   "“Make them feel the flavor.”",
   "“Creativity has no boundaries.”",
   "“Every space holds a possibility.”",
   "“Imagine more. Create beyond limits.”",
   "“When imagination moves, ideas come alive.”",
   "“One powerful idea can change the game.”"
  ],
  "back": [
   "A whole family stops talking and looks up at the screen. You worked years for that moment.|",
   "Your father’s shop. Your sleepless nights. Your name on the board. That is not a brand, that is your life.|❤️",
   "You believed in it when it was only a sketch. Now let others believe too.|",
   "Every name in your office has a family waiting at home. That is what your company really builds.|🏡",
   "They will scroll past a thousand things tonight. Be the one that touches their heart.|",
   "Shout less. Mean it more. People can always hear a true heart.|",
   "One bite, and they are seven years old again, sitting in their mother’s kitchen.|❤️",
   "A dress cannot make you brave. But it can remind you that you already are.|✨",
   "The first key in your hand. Your parents at the door, in tears. That is what a home means.|🔑",
   "You saw it with your eyes closed. Now let the world see it with theirs open.|✨",
   "Even a small dot, if it keeps moving, becomes a line, then a road. Keep moving.|",
   "They laughed at the idea. Do it anyway. Every great thing was once laughed at.|🔥"
  ],
  "heart": "You did not come this far to be ignored. Somewhere is a person who needs what you made with your own hands. Let us help them find you.|🔥"
 },
 {
  "name": "Digital Media",
  "short": "Podcasts, reels",
  "laptop": "img/lw-4.webp",
  "img": "img/p-digital-2.webp",
  "line": "Podcasts, interviews, reels and live coverage for every screen.",
  "n": 5.43,
  "about": {
   "title": "How *we* go live",
   "n": 5.76,
   "src": "",
   "text": [
    "People watch with the sound off, on the move and one thumb away from the next video. We plan for that from the first second.",
    "Podcasts, interviews, reels and live coverage, shot and cut for the screen they will be seen on."
   ]
  },
  "styles": true,
  "gallery": [
   {
    "size": "tall",
    "pos": "50% 40%",
    "src": "img/gd1.webp",
    "title": "Video editing"
   },
   {
    "size": "square",
    "pos": "50% 5%",
    "src": "img/gd2.webp",
    "title": "Interview"
   },
   {
    "size": "square",
    "pos": "50% 50%",
    "src": "img/gd3.webp",
    "title": "Reel"
   },
   {
    "size": "wide",
    "pos": "50% 40%",
    "src": "img/gd4.webp",
    "title": "Live event"
   },
   {
    "size": "wide",
    "pos": "24% 50%",
    "src": "img/gd5.webp",
    "title": "Podcast set"
   },
   {
    "size": "wide",
    "pos": "50% 55%",
    "src": "img/gd6.webp",
    "title": "Short video"
   }
  ],
  "planphoto": "img/plan-pd.webp",
  "cards": ["img/yq1.webp", "img/yq2.webp", "img/q-d3.webp", "img/q-d4.webp"],
  "photos": {"Podcast Production": "img/yd01.webp", "Celebrity Interviews": "img/yd02.webp", "Business Interviews": "img/xd03.webp", "YouTube Production": "img/sw-d04.webp", "News Production": "img/yd05.webp", "Digital News": "img/yd06.webp", "Social Media Content": "img/yd07.webp", "Reels & Shorts": "img/yd08.webp", "Documentary Content": "img/sw-d09.webp", "Corporate Videos": "img/sw-d10.webp", "Event Video Coverage": "img/sw-d11.webp", "Video Editing": "img/sw-d12.webp", "Voiceovers & Audio": "img/sw-d13.webp", "Live Streaming": "img/yd14.webp", "Digital Storytelling": "img/sw-d15.webp"},
  "say": [
   "Watch it",
   "share it",
   "live it"
  ],
  "tags": ["Podcasts", "Interviews", "Reels", "Live events", "Video editing"],
  "pick": [
   "Podcast Production",
   "Celebrity Interviews",
   "Reels & Shorts",
   "Live Streaming"
  ],
  "pickword": "show",
  "plan": "Plan your show",
  "film": {
   "src": "",
   "video": "",
   "title": "On *air*",
   "line": "Podcasts, reels and live"
  },
  "list": [
   "Podcast Production",
   "Celebrity Interviews",
   "Business Interviews",
   "YouTube Production",
   "News Production",
   "Digital News",
   "Social Media Content",
   "Reels & Shorts",
   "Documentary Content",
   "Corporate Videos",
   "Event Video Coverage",
   "Video Editing",
   "Voiceovers & Audio",
   "Live Streaming",
   "Digital Storytelling"
  ],
  "notes": [
   "“Every great idea deserves a voice.”",
   "“Every personality has a story.”",
   "“Behind every success is a journey.”",
   "“Create. Connect. Inspire.”",
   "“Every story deserves to be heard.”",
   "“Knowledge creates awareness.”",
   "“Create content that connects.”",
   "“Small moments. Big impact.”",
   "“Reality is the greatest storyteller.”",
   "“Let your vision speak.”",
   "“Moments pass. Memories stay.”",
   "“Great stories are crafted frame by frame.”",
   "“Give every story a voice.”",
   "“Connect beyond boundaries.”",
   "“Stories have the power to inspire.”"
  ],
  "back": [
   "Somewhere tonight, a person feels alone. Your voice may be the one that stays with them.|🤍",
   "Behind the fame is a child who once dreamed with empty pockets. Ask about that child.|✨",
   "Ask them about the day they almost gave up. That is where the real lesson is.|",
   "Your first video may get ten views. Upload it anyway. Every big channel began in silence.|🔥",
   "The truth does not need to shout. It only needs someone brave enough to say it.|",
   "One honest line can save someone from a hundred fears.|🕊️",
   "Do not post to impress. Post so that one person feels a little less alone.|🤍",
   "Thirty seconds is enough to make a stranger smile on the worst day of their life.|",
   "When the last person who remembers is gone, the film will still speak for them.|🕊️",
   "Show the hands, not only the building. People built this, and people will trust it.|",
   "You were too busy hosting to see your mother dancing. We saw her. Here she is.|❤️",
   "Life gives you pieces. Someone has to put them together with patience and love.|",
   "One day you will give anything to hear a voice again. Record it today.|🤍",
   "He could not get leave. He watched his sister’s wedding from far away, and cried like he was there.|❤️",
   "Your grandmother’s stories had no camera, and you still remember them. That is the power of a story.|🌙"
  ],
  "heart": "The world is loud, and everyone is talking. But one true voice, at the right moment, can change somebody’s whole night. Let it be yours.|✨"
 },
 {
  "name": "Marketing",
  "short": "Brands, growth",
  "laptop": "img/lw-5.webp",
  "img": "img/p-marketing-2.webp",
  "line": "Strategy, identity and paid campaigns that bring people to your door.",
  "n": 4.32,
  "about": {
   "title": "How *we* grow",
   "n": 5.21,
   "src": "",
   "text": [
    "Before any campaign we ask who you want to reach and what they should remember.",
    "The strategy, the identity and the ads then pull in one direction, so your name means the same thing everywhere people meet it."
   ]
  },
  "styles": true,
  "gallery": [
   {
    "size": "tall",
    "pos": "45% 50%",
    "src": "img/gm1.webp",
    "title": "Brand story"
   },
   {
    "size": "square",
    "pos": "35% 50%",
    "src": "img/gm2.webp",
    "title": "Brand identity"
   },
   {
    "size": "square",
    "pos": "50% 50%",
    "src": "img/gm3.webp",
    "title": "Social media"
   },
   {
    "size": "wide",
    "pos": "50% 42%",
    "src": "img/gm4.webp",
    "title": "Campaign"
   },
   {
    "size": "wide",
    "pos": "50% 65%",
    "src": "img/gm5.webp",
    "title": "Launch"
   },
   {
    "size": "wide",
    "pos": "50% 5%",
    "src": "img/gm6.webp",
    "title": "Creative ideas"
   }
  ],
  "planphoto": "img/plan-pm.webp",
  "cards": ["img/q-m1.webp", "img/q-m2.webp", "img/q-m3.webp", "img/q-m4.webp"],
  "photos": {"Brand Strategy": "img/sv-m01.webp", "Brand Identity": "img/sv-m02.webp", "Digital Marketing": "img/sv-m03.webp", "Social Media Management": "img/sv-m04.webp", "Social Media Marketing": "img/ym05.webp", "SEO": "img/sv-m06.webp", "Google Ads & PPC": "img/sv-m07.webp", "Meta Advertising": "img/sv-m08.webp", "Influencer Marketing": "img/sv-m09.webp", "Lead Generation": "img/sv-m10.webp", "Business Promotions": "img/sv-m11.webp", "Marketing Campaigns": "img/ym12.webp", "Content Strategy": "img/sv-m13.webp", "Creative Strategy": "img/sv-m14.webp", "Corporate Branding": "img/sv-m15.webp", "Business Growth Consulting": "img/sv-m16.webp"},
  "say": [
   "Be seen",
   "be known",
   "be chosen"
  ],
  "tags": ["Branding", "Campaigns", "Social media", "Launches", "Strategy"],
  "pick": [
   "Brand Identity",
   "Social Media Marketing",
   "Google Ads & PPC",
   "Lead Generation"
  ],
  "pickword": "plan",
  "plan": "Plan your campaign",
  "film": {
   "src": "",
   "video": "",
   "title": "Case *film*",
   "line": "A campaign, start to finish"
  },
  "list": [
   "Brand Strategy",
   "Brand Identity",
   "Digital Marketing",
   "Social Media Management",
   "Social Media Marketing",
   "SEO",
   "Google Ads & PPC",
   "Meta Advertising",
   "Influencer Marketing",
   "Lead Generation",
   "Business Promotions",
   "Marketing Campaigns",
   "Content Strategy",
   "Creative Strategy",
   "Corporate Branding",
   "Business Growth Consulting"
  ],
  "notes": [
   "“A strong brand begins with a clear vision.”",
   "“Be different. Be recognized.”",
   "“Reach beyond limits.”",
   "“Build connections. Create impact.”",
   "“Reach. Engage. Grow.”",
   "“Be found. Be seen.”",
   "“Turn opportunities into results.”",
   "“Reach the right audience.”",
   "“Trust creates influence.”",
   "“Every connection creates an opportunity.”",
   "“Make your business unforgettable.”",
   "“Great ideas deserve great execution.”",
   "“Create value. Inspire action.”",
   "“Think beyond ordinary.”",
   "“Build an identity that lasts.”",
   "“Growth begins with vision.”"
  ],
  "back": [
   "When you forget the way, go back to why you began. That answer is your strategy.|",
   "You were not born to look like everyone else. Neither was your business.|✨",
   "Your talent is not small. It is only unseen. Let us change that.|",
   "Behind every comment is a person. Answer like it matters, because it does.|🤍",
   "Ten people who truly care are worth more than ten thousand who scroll past.|",
   "Right now, someone is searching for exactly what you do. Do not let them leave without finding you.|",
   "You kept the shop open even on empty days. Now let people find the door.|🙏",
   "The right person is out there tonight, phone in hand. Let your story reach them.|",
   "People follow faces, but they trust hearts. Choose someone who truly means it.|🤍",
   "It begins with one call. You never forget the name of your first customer.|",
   "You gave this business your best years. It deserves to be heard.|❤️",
   "Alone, an idea is a spark. Together, we can make it a festival.|🪔",
   "Speak to one heart at a time. That is how you reach thousands.|",
   "Be brave enough to try what no one has tried. Fear is only the first draft.|🔥",
   "A good name takes years of honesty. Wear it with pride.|",
   "You have come this far with your own two hands. You do not have to walk the rest alone.|🤝"
  ],
  "heart": "When nobody knew your name, you still opened your door every morning. That courage is your real brand. We will make sure the world hears about it.|🙏"
 }
];

/* gallery. size: big, tall, tall short, wide, wide low. pos: the part of the photo that stays in view in its block; a tap opens it whole. quote: the words on the back, with a symbol after the | */
const GALLERY=[
 {type:'Portraits',size:'big',src:'img/g-1.webp',quote:'I will not say she is the first beauty I ever saw. That would be a lie. But she is the last.|🤍',pos:'50% 22%',title:'Blue silk'},
 {type:'Dance',size:'tall pair',src:'img/g-2.webp',quote:'Years of tired feet, for one smile like this.|💛',pos:'50% 30%',title:'Classical dancer on stage'},
 {type:'Events',size:'tall short',src:'img/g-8.webp',quote:'She closed her fears and opened her voice. The whole evening stood still.|🎶',pos:'50% 38%',title:'A song at sunset'},
 {type:'Dance',size:'tall',src:'img/g-4.webp',quote:'Two people, one breath. Some prayers are danced.|🙏',pos:'50% 40%',title:'Two hearts, one rhythm'},
 {type:'Dance',size:'tall short',src:'img/g-5.webp',quote:'She carries a whole village in her eyes, and its pride in every step.|🔥',pos:'40% 35%',title:'Folk fire'},
 {type:'Weddings',size:'wide',src:'img/g-6.webp',quote:'He never says I love you. He just forgets the whole world when she smiles.|❤️',pos:'50% 40%',title:'Steps to forever'},
 {type:'Weddings',size:'tall pair',src:'img/g-7.webp',quote:'They look in different directions, and lean on the same heart.|💞',pos:'50% 28%',title:'Back to back, side by side'},
 {type:'Portraits',size:'tall',src:'img/g-3.webp',quote:'You know how lovely it is at Ugadi, when a cool breeze touches the new leaves and the first blossoms? Her smile is just that lovely.|🌿',pos:'50% 30%',title:'A quiet smile'},
 {type:'Events',size:'wide low',src:'img/g-9.webp',quote:'In a crowd of hundreds, everyone carries one quiet dream.|🌙',pos:'50% 37%',title:'Front row'}];

const TEAM=[
 {src:'img/t-founder.webp',name:'Koteswararao Kolisetti',role:'Founder'},
 {src:'img/t-chairman.webp',name:'Navya Kolisetti',role:'Chairman'},
 {src:'img/t-ceo.webp',name:'Loknath Nageswararao',role:'CEO & Creative Director'},
 {src:'',name:'Name',role:'Lead photographer'},
 {src:'',name:'Name',role:'Film director'},
 {src:'',name:'Name',role:'Editor'}];

/* a real client's words, with their permission; the section shows itself once there is one: {words:'',name:'',about:''} */
const REVIEWS=[];

/* the updates block under Menu: kind is Offer, News or Update */
const NEWS=[{kind:'News',title:'Our new website is open',text:'See our five portfolios, then send us your date on WhatsApp for a quotation.'}];
/* the main page's own picture and line */
const SITE={line:'Photography, films, advertising, digital media and marketing, from one studio.',photo:'img/main-2.webp',laptop:'img/main-laptop.webp'};

/* offers, shown first in the Updates block: {title,text,till:'2027-01-31',media:[{src:''}|{video:''}]} */
const OFFERS=[];
