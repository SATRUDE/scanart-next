// Per-artist editorial copy for the "About the work" section on artist detail
// pages (below the print grid). Written by Ken (Studio board, 2026-08-05) and
// wired verbatim; every biography claim was verified against data/artists.ts
// and every artwork claim against the catalogue descriptions, so edits here
// should keep that grounding. para2 may carry inline links in Markdown form
// ([text](/path)); the page renders them as <Link>s. Design: Stan's artist-page
// direction (SA Figma 219:162), the About page's editorial split reused.

export interface ArtistEditorial {
  heading: string;
  para1: string;
  para2: string;
}

export const artistEditorial: Record<string, ArtistEditorial> = {
  'corey-hart': {
    heading: "Water, rock and winter light",
    para1: "In [Bridges](/product/bridges), a narrow footbridge crosses the rushing water below a wooded slope. Hart returned to Balestrand with a square-format Mamiya to photograph a waterfall in [Spring Rush II](/product/spring-rush-ii). Seen together, the pictures take the eye from the scale of the valley to the way water splits around a single rock.",
    para2: "In [Sheep Stare](/product/sheep-stare), one animal faces the lens while the others graze among dark grasses. Two years later at Norefjell, Hart photographed pines in a field of snow. [Harvest](/product/harvest) is the lightest print in the group. The distant trees nearly disappear into the sky.",
  },
  'markus-naarttijarvi': {
    heading: 'Light, water and quiet places',
    para1: 'A river seen through leaves, pines under a starry sky and a swan on misty water. These photographs move between open landscapes and quieter details, from a low sun over the forest to light falling through a cabin window.',
    para2: 'The collection brings together ten photographs by Markus Naarttijärvi. Each is shown in full, with a white border where the photograph and paper have different proportions.',
  },
  'simen-wahlqvist': {
    heading: 'As few lines as possible',
    para1:
      "Simen Wahlqvist is a Norwegian graphic designer and illustrator based in Oslo, and his rule is simple: capture the moment, often just before it happens, with as few lines as possible. If a drawing makes him laugh, it is finished. That test explains every one of his prints here. Slingshot loads a contented figure into a peace sign turned catapult; Mean Snothing gives a man a Newton's cradle for eyes; Half Man splits a figure clean in two. Each is a handful of lines and two or three flat colours, with the joke carried entirely by the drawing.",
    para2:
      "Deadpan humour turns out to be excellent company at a desk. Wahlqvist's square prints are a natural fit for the [home office](/collection/home-office), where Mean Snothing earns its wall space better than any motivational poster and Slingshot keeps a proper glint in its eye. Morgenstrekk, his gentlest piece, suits a bedroom or the hallway you pass on the way out. If the spare, witty line is what draws you, his work anchors our [illustrations](/category/illustrations), and any two of these hang together like frames from the same strip.",
  },
  'ingunn-dybendal': {
    heading: 'Pattern all the way down',
    para1:
      "Ingunn Dybendal, an Oslo-based artist and illustrator, draws in coloured pencil with extraordinary patience, and her prints are the most densely worked pieces in the gallery. Eltsjoen turns a Nordic lake landscape into ornament: clouds stretched into ribbons, forest turned to folk motifs, water pooling in pale rings around a bridge. Trysilkaffe crams a green mug with an impossible bouquet, every bloom a different invention above a diamond-check cloth. Both sit squarely in the Nordic folk tradition, pattern on pattern, built stroke by stroke rather than in broad shapes.",
    para2:
      "This is work that rewards proximity. Hang [Eltsjoen](/product/eltsjoen) where you actually sit, beside a reading chair or above a desk, and it keeps offering new corners to find; the hundredth look pays as well as the first. Trysilkaffe brings the same density with more cheek, a natural fit for a kitchen or hallway wall. Both hold their own alongside the quieter pieces in our [botanical collection](/category/botanical), where their detail plays off simpler silhouettes rather than competing with them.",
  },
  'sia-siamos': {
    heading: 'Pull up a chair',
    para1:
      "Athanasia Siamos, known as Sia, is a Greek and Norwegian illustrator living in Bergen, and her prints are all versions of the same generous idea: the table with people around it. Painted loose and bold, each carries a Norwegian title that says exactly what it holds. Hummer og Vin looks down on a lobster dinner mid-toast; Morgenlevering is a breakfast table newly arrived; Hyttefrokost has the ease of a cabin holiday; Vinkveld, the moodiest of them, is a wine evening with the cork already adrift.",
    para2:
      "Siamos belongs where food happens. A kitchen or dining wall is the obvious home, [Vinkveld](/product/vinkveld) especially, but Morgenlevering is bright enough to lift a hallway or a bedroom that catches the morning sun. The scenes were painted as kin, so a pair works beautifully: breakfast on one wall, wine on the other, marking the day's two ends. They sit at the warmest edge of our [botanical prints](/category/botanical), full of tomatoes, grapes and cut flowers rather than leaves and branches.",
  },
  'hedvig-wallin': {
    heading: 'Look again, and again',
    para1:
      'Hedvig Wallin, an illustrator and graphic designer from Gothenburg, is the first Swedish artist in the gallery, and her prints share a habit borrowed from naive art: keep the drawing simple, let the perspective go wonky, and pack in detail for the second look. Sunday Brunch lays a breakfast table in pastel, seen from above against green kitchen tiles. Rosa Blomster fills a vase with pinks and reds. Massa Äpplen lines up rows of small watercolour apples, no two alike. Small House Big Ocean drops the colour altogether: one house, one rock, and a sea drawn wave by wave in black ink.',
    para2:
      'Wallin belongs in the rooms people actually use. [Sunday Brunch](/product/sunday-brunch) and [Massa Äpplen](/product/massa-applen) were made for a kitchen or dining wall, where they keep company with Sia Siamos\'s table scenes among our [botanical prints](/category/botanical). [Rosa Blomster](/product/rosa-blomster) is soft enough for a bedroom. [Small House Big Ocean](/product/small-house-big-ocean) is the quiet one, a line drawing that suits a child\'s room as well as a living room and hangs well next to anything with colour in it. They are all 50 x 70 cm, sold framed in wood, black or white, or unframed.',
  },
  'mikko-saarainen': {
    heading: 'Everything happening at once',
    para1:
      'Mikko Saarainen, an illustrator, children\'s author and comic artist from Lahti, is the first Finnish artist in the gallery, and his prints all pay out on the second and third look. Cruise sails a liner through green waves with a saluting captain, a girl whose plaits stream out behind her and a fish leaping clear of the water. Family Trip loads an orange car past the roofline and fills it with children, a grinning dog, a cat and a mouse. URF! is a whole comic page in one print, a knight in blue armour losing an argument with a green dragon. Journey is the quiet one: a red car crossing a stone bridge under mountains, in a muted autumn palette.',
    para2:
      'Saarainen suits the rooms where nobody is being careful. Cruise, Family Trip and URF! are 50 x 50 cm, the square format that sits well on a picture shelf or in a group, and they hang happily in a child\'s room, a playroom or a kitchen next to Simen Wahlqvist\'s squares among our [illustration prints](/category/illustrations). [Journey](/product/journey) is the one for a living room or a hallway: 50 x 70 cm, calmer in colour, and able to hold a wall on its own. Every one is sold framed in wood, black or white, or unframed.',
  },
  // From branch peggy/ishtar-artist-preview (profile copy aligned with the
  // seven works Mark selected on 24 September 2026).
  'ishtar-backlund-dakhil': {
    heading: 'Cities, plants and imagined worlds',
    para1:
      "Ishtar's images move between closely observed details and imagined worlds. Stockholm's towers and waterfront buildings share a collection with layered leaves, geometric landscapes and an aeroplane gliding above a valley that can pass for a bird. Small marks and shifting colours give you plenty to notice up close. All of Ishtar's work is hand painted, in watercolour, natural pigments and mixed media.",
    para2:
      "There's range here without losing her feel for colour. [Frukt & Grönt](/product/frukt-och-gront) brings a busy gathering of greens, reds and yellows to a kitchen wall; [Surfer with Orange Sun](/product/surfer-with-orange-sun) uses fewer shapes and stronger blocks of colour. [Creature Among Blue Leaves](/product/creature-among-blue-leaves) rewards a quieter spot where you can spend time with its details.",
  },
  // Emma Iben (branch codex/emma-iben-preview, 5 October 2026, T-0099). Peggy's summary,
  // grounded in her bio and the four catalogue descriptions only; awaiting Mark's approval.
  'emma-iben': {
    heading: 'Tangles, tricky bodies and a dry smile',
    para1:
      "Emma Iben's drawings are melodramatic and humorous, and they convey emotional experiences through recurring motifs of tricky bodies, abnormal sizes and tangles. In [Fitting in](/product/fitting-in), a figure in a dress is built from a tangle of bodies on a field of pink; in [Pressure](/product/pressure), a person wears a very big clothes peg on their head.",
    para2:
      "The collection brings together four illustrations by Emma Iben. [Precautions](/product/precautions) asks about the innocence of a guinea pig in a spiked collar, and [Good conversation](/product/good-conversation) takes on what unconstructive communication feels like, with two strained faces stacked into a figure of eight on a bright yellow ground.",
  },
};

// The room scene the V2 profile hero opens on (Figma "Room · Slingshot",
// "Room · Dancer"), as a lib/shop-scenes.ts key. Any artist not listed opens on
// the first of their prints that has a scene, and on no image if none does.
export const artistHeroScene: Record<string, string> = {
  'simen-wahlqvist': 'slingshot',
  'emma-iben': 'pressure',
  // Patrik's approved vignettes are the room image (no shop scene); Mark picked Storm, 6 Oct 2026.
  'patrik-wennerlund': 'storm',
  // Mark, 29 Sep 2026: the child's bedroom scene leads Christina's page.
  'christina-hagerfors': 'big-whale',
};
