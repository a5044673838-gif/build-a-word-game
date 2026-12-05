// Ladder Rush: the game's own wordbook. Every word below is a common English
// word I picked by hand, grouped by length. A guess only counts when it is in
// this book and differs from the current word by exactly one letter, so the
// book is both the dictionary and the ladder graph: words that share all but
// one letter are neighbours, and a ladder is a walk through that graph.
export const WORDS = {
  3: `
    ace act add age ago aid aim air ale all and ant ape apt arc are arm art
    ash ask ate awe axe bad bag ban bar bat bay bed bee beg bet bid big bin
    bit bow box boy bud bug bus but buy cab can cap car cat cod cog cop cow
    cry cub cup cut dad dam day den dew did die dig dim dip dog dot dry due
    dug ear eat eel egg ego elk elm end era eve eye fan far fat fed fee few
    fig fin fir fit fix fly fog for fox fry fun fur gag gap gas gem get gig
    gin gum gun gut guy ham has hat hay hen her hey hid him hip his hit hog
    hop hot how hub hue hug hut ice ill ink inn ion jam jar jaw jet job joy
    jug keg ken key kid kin kit lab lad lag lap law lay leg let lid lie lip
    lit log lot low mad man map mar mat may men met mix mom mud mug nap net
    new nil nod nor not now nut oak oar oat odd off oil old one opt orb ore
    our out owl own pad pal pan pat paw pay pea pen per pet pie pig pin pit
    ply pod pop pot pro pry pub pun pup put rag ram ran rat raw ray red rib
    rid rig rim rip rob rod rot row rub rug rum run rut sad sag sap saw say
    sea see set sew she shy sin sip sir sit six ski sky sly sob son soy spa
    spy sub sum sun tab tag tan tap tar tea ten the tie tin tip toe ton top
    toy try tub tug two use van vat vet via vow war was wax way web wed wet
    who why wig win wit wok won yak yam yap yaw yen yes yet you zip
  `.trim().split(/\s+/),
  4: `
    able acid aged also area army away baby back bake ball band bank bare
    bark barn base bath beam bean bear beat beef been beer bell belt bend
    bent best beta bike bill bird bite blow blue boat body boil bold bolt
    bomb bond bone book boom boot born boss both bout bowl bulk bull bump
    burn bush busy cafe cage cake call calm came camp cane cape care cart
    case cash cast cave cell cent chap char chat chef chew chin chip chop
    city clad clam clan clap claw clay clip club clue coal coat code coil
    coin cold colt comb come cone cook cool cope copy cord core cork corn
    cost cozy crab crew crib crop crow cube cuff cult curb cure curl cute
    dare dark dart dash data date dawn dead deal dear debt deck deed deep
    deer demo dent deny desk dial dice died diet dirt disc dish dive dock
    does doll dome done doom door dose dove down drag draw drew drip drop
    drum duck dude dull dumb dump dune dust duty each earl earn ease east
    easy echo edge edit eggs else emit epic even ever evil exam exit face
    fact fail fair fall fame fare farm fast fate fear feat feed feel feet
    fell felt fern file fill film find fine fire firm fish fist five flag
    flat flaw flea flee flex flip flow foam fold folk fond font food fool
    foot ford fork form fort foul four free frog from fuel full fund funk
    gain game gate gave gear gene gift girl give glad glam glow glue goal
    goat gold golf gone good gore gown grab gram gray grid grin grip grit
    grow grub gulf guru gust hack hail hair half hall halt hand hang hard
    harm harp hate haul have hawk haze head heal hear heat heel held hell
    help herb herd here hero high hike hill hint hire hive hoax hold hole
    home hood hook hope horn hose host hour huge hull hunt hurl hurt icon
    idea idle inch info into iron isle item itch jazz jeep join joke jump
    junk just keen keep kept kick kill kind king kiss kite knee knew knit
    know lack lady lake lamp land lane lash last late lawn lazy lead leaf
    leak lean leap left lend lens less liar life lift like limb lime line
    link lion list live load loan lock lone long look loom loop lord lose
    loss loud love luck lump lung lure lush made mail main make male mall
    many mark mash mask mass mate math meal mean meat meet melt memo mend
    menu mere mess mice mild mile milk mill mind mine mint miss mist mode
    mood moon more morn most move much mule must nail name near neat neck
    need nest news next nice nick nine none noon nose note noun null numb
    oath obey once only onto open oven over pace pack page pain pair pale
    pant park part pass past path peak pear pick pile pill pink pipe pity
    plan play plot plug plus poem poet pole pond pool poor port pose post
    pour pray pull pump pure push quit race rail rain rank rare rate read
    real rely rent rest rice rich ride ring riot rise risk road rock role
    roll roof room root rope rose rude rule rush safe sail sale salt same
    sand save scan seal seat seed seek seem sell send sent ship shoe shop
    shot show shut sick side sigh sign silk sing sink site size skin slim
    slip slow snap snow soap sock soda soft soil some song soon sort soul
    soup spin spot star stay stem step stir stop suit sure swim tail take
    tale talk tall tank tape task team tear tell tend tent term test text
    than that them then they thin this thus tide till time tiny tire told
    tone took tool tour town trap tray tree trip true tube tune turn twin
    type ugly unit upon urge used user vast verb very view vote wage wait
    wake walk wall want warm warn wash wave weak wear week well west what
    when whom wide wife wild will wind wine wing wipe wire wise wish with
    wolf wood wool word work wrap yard year yell your
  `.trim().split(/\s+/),
  5: `
    about above abuse actor acute adapt admit adopt adult after again agent
    agree ahead alarm album alert alike alive allow alone along aloud alpha
    alter amaze amber amend among amuse anger angle angry ankle apart apple
    apply apron argue arise armor aroma arrow aside asset avoid awake award
    aware awful bacon badge badly bagel baker basic basin basis baton beach
    beard beast begin being below bench berry birth black blade blame blank
    blast blaze bleed blend bless blind block blood bloom board boast bonus
    boost bound brain brave bread break brick brief bring broad broke brook
    broom brown brush build bunch burst buyer cabin cable cache canal candy
    carry catch cause cease chain chair chalk chaos chart chase cheap check
    chest chief child chill civil claim class clean clear clerk click climb
    clock close cloth cloud coach coast color comic couch cough could count
    court cover crack craft crash crazy cream creek crime crisp cross crowd
    cruel crush curve cycle daily dairy dance death delay dense depth devil
    diary dirty ditch doubt dozen draft drain drama dream dress drift drink
    drive drunk dwarf dwell eager eagle early earth eight elbow elder elect
    elite email empty enemy enjoy enter entry equal equip erase error essay
    event every exact exist extra faith false fancy fault favor feast fence
    fever fiber field fifth fifty fight final first flame flash fleet flesh
    float flood floor flour fluid focus force forth found frame fresh front
    frost fruit funny ghost giant glass glide glory glove gorge grace grade
    grain grand grant grape graph grasp grass grave great greed green greet
    grief grill groan groom gross group guard guess guest guide guilt habit
    happy heart heavy hedge hello hobby honey honor horse hotel house human
    humor hurry ideal image index inner input issue jeans jewel judge juice
    known label labor large laser laugh layer learn lease least leave legal
    lemon level light limit logic loose lover lower lunch magic major march
    marry match mayor merge merit metal meter might minor minus model money
    month moose moral motor mount mouse mouth movie music nerve never night
    noble noise north novel nurse occur ocean offer often opera orbit order
    organ other ought outer owner paint panel panic paper party pause peace
    peach pearl phase phone photo piece pilot pitch place plain plane plant
    plate plaza point polar pound power press price pride prime print prior
    prize proof proud prove pulse punch pupil queen quest quick quiet quite
    quota quote radio raise rally range rapid reach ready rebel refer relax
    reply right river roast rough round route royal rural scale scare scene
    scope score sense serve seven shade shake shall shame shape share sharp
    sheep sheet shelf shell shift shine shirt shock shoot shore short shout
    sight silly since skill skirt slave sleep slice slide slope small smart
    smell smile smoke snake solar solid solve sorry sound south space spare
    speak speed spell spend spite split spoil spoke spoon sport spray stack
    staff stage stair stake stand stare start state steak steal steam steel
    steep stick still sting stock stone stood store storm story stove straw
    strip study stuff style sugar super surge swear sweat sweep sweet swell
    swing table taste teach thank their there these thick thief thing think
    third those three throw thumb tiger tight title today token tooth topic
    total touch tough towel tower trace track trade trail train trait trash
    treat trend trial tribe trick troop truck trust truth twice uncle under
    union until upper upset urban usual valid value video visit vital voice
    waste watch water weird wheel where which while white whole whose woman
    world worry worth would wound wrist write wrong yield young
  `.trim().split(/\s+/),
};

// Quick lookup sets, built once at import.
export const WORD_SET = {
  3: new Set(WORDS[3]),
  4: new Set(WORDS[4]),
  5: new Set(WORDS[5]),
};

/** Neighbours of `word`: book words exactly one letter different. */
export function neighbours(word) {
  const set = WORD_SET[word.length];
  if (!set) return [];
  const out = [];
  for (let i = 0; i < word.length; i += 1) {
    for (let c = 97; c <= 122; c += 1) {
      const ch = String.fromCharCode(c);
      if (ch === word[i]) continue;
      const cand = word.slice(0, i) + ch + word.slice(i + 1);
      if (set.has(cand)) out.push(cand);
    }
  }
  return out;
}

/** Breadth-first shortest path from `from` to `to` (array of words), or null. */
export function shortestPath(from, to) {
  if (from === to) return [from];
  const prev = new Map([[from, null]]);
  const queue = [from];
  while (queue.length > 0) {
    const cur = queue.shift();
    for (const nb of neighbours(cur)) {
      if (prev.has(nb)) continue;
      prev.set(nb, cur);
      if (nb === to) {
        const path = [to];
        let node = cur;
        while (node !== null) {
          path.unshift(node);
          node = prev.get(node);
        }
        return path;
      }
      queue.push(nb);
    }
  }
  return null;
}
