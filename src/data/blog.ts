import { site } from "@/data/site";

export interface BlogTable {
  headers: string[];
  rows: string[][];
}

export interface BlogSubsection {
  id: string;
  title: string;
  paragraphs?: string[];
  orderedList?: string[];
  table?: BlogTable;
}

export interface BlogFaqItem {
  id: string;
  question: string;
  answer: string;
}

export interface BlogSourceItem {
  label: string;
  url: string;
}

export interface BlogSection {
  id: string;
  title: string;
  paragraphs: string[];
  bullets?: string[];
  orderedList?: string[];
  afterOrderedParagraphs?: string[];
  checklist?: {
    title?: string;
    items: string[];
  };
  table?: BlogTable;
  afterTableParagraphs?: string[];
  subsections?: BlogSubsection[];
  afterSubsectionsParagraphs?: string[];
  faqs?: BlogFaqItem[];
  sources?: BlogSourceItem[];
  proTip?: string;
}

export interface BlogHeroImage {
  avif: string;
  webp: string;
  ogImage: string;
  alt: string;
  width: number;
  height: number;
}

export interface BlogPost {
  slug: string;
  title: string;
  seoTitle: string;
  metaDescription: string;
  summary: string;
  introParagraphs?: string[];
  heroImage?: BlogHeroImage;
  category: "Cups & Beverages" | "Food Packaging" | "Guides & Setup" | "Design & Print";
  author: {
    name: string;
    role: string;
  };
  publishedDate: string;
  updatedDate: string;
  readingTime: string;
  tableOfContents: { id: string; title: string }[];
  relatedProductSlugs: string[];
  relatedGuideSlugs?: string[];
  sections: BlogSection[];
}

export const blogPosts: BlogPost[] = [
  {
    slug: "how-to-choose-the-right-paper-cup-size",
    title: "How to Choose the Right Paper Cup Size for Your Cafe (8oz vs 12oz vs 16oz)",
    seoTitle: "Cafe Paper Cup Size Guide: 8oz, 12oz, 16oz | Printzy",
    metaDescription:
      "Practical guide for Pakistani cafes choosing between 8oz, 12oz, and 16oz paper cups. Understand portion costs, lid compatibility, and menu matching.",
    summary:
      "Choosing your cup sizes isn't just a design choice—it dictates your recipe portioning, ingredient cost per cup, lid inventory expenses, and customer satisfaction on hot and cold takeaways.",
    category: "Cups & Beverages",
    author: {
      name: "Printzy Packaging Team",
      role: "Beverage Packaging Specialists",
    },
    publishedDate: "2026-03-01",
    updatedDate: "2026-04-10",
    readingTime: "7 min read",
    relatedProductSlugs: ["custom-paper-cups", "cup-sleeves-stickers", "custom-takeaway-packaging"],
    tableOfContents: [
      { id: "overview", title: "Why Cup Sizing Determines Your Profit Margins" },
      { id: "cup-breakdown", title: "Standard Cup Sizes Explained: 4oz to 16oz" },
      { id: "lid-strategy", title: "The 80mm vs 90mm Lid Standardization Strategy" },
      { id: "drink-matrix", title: "Matching Cup Sizes to Your Cafe Menu" },
      { id: "decision-checklist", title: "Cafe Cup Sizing Decision Checklist" },
    ],
    sections: [
      {
        id: "overview",
        title: "Why Cup Sizing Determines Your Profit Margins",
        paragraphs: [
          "When opening or expanding a cafe in Lahore, Karachi, or Islamabad, most owners focus on coffee bean origin and espresso machine pressure. Yet one of the most persistent operational leaks happens right at the takeaway counter: mismatched paper cup sizes that waste costly whole milk, dilute espresso flavour ratios, or force you to stock three different lid types.",
          "A takeaway paper cup is both an engineered drinking vessel and your brand's most visible walking billboard. If an 8oz cappuccino cup feels flimsy or an iced latte overflows out of a thin 12oz container on a customer's car seat, the customer blames the brand, not the supplier. Selecting the optimal size lineup simplifies stock keeping, protects your beverage recipe integrity, and keeps packaging costs predictable.",
        ],
        proTip:
          "Standardize on 2 hot cup sizes rather than 3 when launching. Carrying 8oz and 12oz with a universal 90mm lid cuts your upfront plate and inventory costs almost in half.",
      },
      {
        id: "cup-breakdown",
        title: "Standard Cup Sizes Explained: 4oz to 16oz",
        paragraphs: [
          "Understanding liquid capacity in milliliters helps you communicate accurately with your baristas and avoid over-pouring costly dairy or plant-based milks:",
          "4oz to 6oz (118ml – 177ml): Primarily used for single or double shots of espresso, macchiatos, cortados, and sample pours at promotional events. In Pakistani tea bars, 6oz is also widely adopted for concentrated doodh patti and saffron karak chai where rich mouthfeel matters more than high volume.",
          "8oz (~240ml): The undisputed gold standard for specialty milk drinks like flat whites and traditional Italian-style cappuccinos. The 1:3 ratio of espresso to textured micro-foam milk delivers intense coffee notes without tasting watery. For specialty cafes, this is your flagship dine-in and takeaway hot cup.",
          "12oz (~350ml): The universal volume driver in Pakistan's cafe market. Ideal for large Americanos, caffe lattes, hot chocolates, flavoured mochas, and medium iced drinks. If you could only launch with a single cup size, 12oz provides the most versatile sweet spot for customer perceived value.",
          "16oz (~475ml): Reserved for generous iced lattes, cold brew with tonic, iced matcha, boba, and frappes with whipped cream domes. Because ice cubes occupy 30% to 40% of the interior volume, a 16oz cup actually holds approximately 10oz to 11oz of liquid beverage.",
        ],
        table: {
          headers: ["Cup Size", "Capacity (ml)", "Best For Menu Items", "Rim Diameter"],
          rows: [
            [
              "4oz / 6oz",
              "118 - 177 ml",
              "Espresso, Cortado, Tasting pours, Desi Karak Chai",
              "62mm / 70mm",
            ],
            [
              "8oz",
              "236 - 240 ml",
              "Flat White, Small Cappuccino, Regular Karak Chai",
              "80mm / 90mm",
            ],
            [
              "12oz",
              "350 - 355 ml",
              "Caffe Latte, Americano, Mocha, Medium Iced Coffee",
              "90mm (Universal)",
            ],
            [
              "16oz",
              "470 - 475 ml",
              "Iced Lattes, Frappes, Smoothies, Large Takeaway",
              "90mm (Universal)",
            ],
          ],
        },
      },
      {
        id: "lid-strategy",
        title: "The 80mm vs 90mm Lid Standardization Strategy",
        paragraphs: [
          "One of the biggest headaches for counter staff during a busy morning rush is trying to snap an 80mm lid onto a 90mm rim, only to spill beverage over the counter. Storing different diameter lids eats up storage space and increases inventory overhead.",
          "Where possible, select an 8oz squat cup designed with a 90mm top rim alongside your 12oz and 16oz cups. This allows your team to use one single lid type across your entire hot menu. A snug, click-tight lid seal prevents leakage when drivers encounter bumpy roads and speed breakers.",
        ],
        proTip:
          "Always test your paper cup rim stiffness under pressure. A reinforced rolled rim ensures the lid snaps securely in place without deforming when held firmly by a customer.",
      },
      {
        id: "drink-matrix",
        title: "Matching Cup Sizes to Your Cafe Menu",
        paragraphs: [
          "Before placing your printing order, run a practical beverage audit with your head barista. Prepare each drink on your planned menu into plain graduated measuring cylinders to see exactly how much liquid, foam, and ice each recipe requires.",
          "Remember that high-fat milk expands by 20% to 30% during aeration and steaming. If an 8oz cup is filled to the absolute brim, placing a lid will cause hot milk to spurt through the sip hole. Always leave 10mm of headspace between the foam surface and the cup rim for customer safety.",
        ],
      },
      {
        id: "decision-checklist",
        title: "Cafe Cup Sizing Decision Checklist",
        paragraphs: [
          "Use this practical checklist before confirming your custom printed cup quantities and artwork files:",
        ],
        checklist: {
          title: "Pre-Order Verification Points:",
          items: [
            "Decide between a 2-tier (8oz + 12oz) or 3-tier (8oz + 12oz + 16oz) menu structure.",
            "Verify that your 12oz and 16oz cups share an identical 90mm top rim diameter.",
            "Choose between single-wall paperboard (with sleeves) or insulating double-wall cups for your hottest drinks.",
            "Calculate expected monthly consumption: typical busy cafes average estimate your monthly requirement using your own recent sales and expected growth.",
            "Request a pre-production digital 3D mockup to inspect logo placement across both sides of the curved cup surface.",
          ],
        },
      },
    ],
  },
  {
    slug: "single-wall-vs-double-wall-paper-cups",
    title: "Single-Wall vs Double-Wall Paper Cups: Which is Right for Your Menu?",
    seoTitle: "Single-Wall vs Double-Wall Paper Cups Guide | Printzy",
    metaDescription:
      "Compare single-wall vs double-wall custom printed cups for cafes and tea bars in Pakistan. Thermal comfort, cost per cup, and sleeve tradeoffs.",
    summary:
      "Single-wall cups save upfront unit cost, but piping-hot tea and coffee require separate sleeves. Double-wall cups cost slightly more per unit but eliminate sleeve labor and deliver a cooler hand feel.",
    category: "Cups & Beverages",
    author: {
      name: "Printzy Packaging Team",
      role: "Material & Thermal Engineering",
    },
    publishedDate: "2026-03-08",
    updatedDate: "2026-04-12",
    readingTime: "8 min read",
    relatedProductSlugs: ["custom-paper-cups", "cup-sleeves-stickers", "request-sample"],
    tableOfContents: [
      { id: "construction", title: "How Single-Wall and Double-Wall Cups are Built" },
      { id: "thermal-performance", title: "Thermal Performance & Customer Hand Comfort" },
      { id: "financial-tradeoffs", title: "Cost per Cup: Direct Print vs Cup + Kraft Sleeve" },
      { id: "desi-tea-factor", title: "The Karak Chai & Boiling Tea Factor in Pakistan" },
      { id: "recommendation", title: "Summary Recommendation by Business Model" },
    ],
    sections: [
      {
        id: "construction",
        title: "How Single-Wall and Double-Wall Cups are Built",
        paragraphs: [
          "To choose the right vessel for your brand, you need to understand how both types are engineered. A single-wall cup consists of a single layer of virgin paperboard with an interior polyethylene (PE) moisture barrier designed to help prevent liquid from soaking through the fiber seams.",
          "A double-wall cup starts with that same inner paper cup, but then wraps an additional, secondary outer sleeve of corrugated or textured paperboard around it. The two layers are bonded together with an engineered insulating air gap in between. This air pocket acts as a thermal barrier—slowing down heat loss from the drink while preventing heat from conducting through to the exterior surface.",
        ],
      },
      {
        id: "thermal-performance",
        title: "Thermal Performance & Customer Hand Comfort",
        paragraphs: [
          "Specialty espresso milk drinks are usually textured between 60°C and 65°C. At this temperature, a heavy single-wall cup (around 300+ GSM) is warm to hold, but acceptable for brief sips. However, traditional drip coffee, Americanos, and hot tea are routinely served at 85°C to 95°C.",
          "At temperatures above 70°C, direct contact with a single-wall paper cup becomes uncomfortably hot to hold within 5 to 10 seconds. Customers naturally look for a corrugated cup sleeve, double-cup the order, or wrap napkins around the base. Double-wall cups keep the exterior shell comfortable to the touch for comfortable walking and driving, even when filled with near-boiling tea.",
        ],
        proTip:
          "Double-cupping (placing one single-wall cup inside another) is the most expensive mistake a cafe can make. It doubles your cup cost and empties your cup inventory twice as fast.",
      },
      {
        id: "financial-tradeoffs",
        title: "Cost per Cup: Direct Print vs Cup + Kraft Sleeve",
        paragraphs: [
          "Many cafe owners look strictly at unit price: single-wall cups cost less per thousand units than double-wall cups. However, this comparison is incomplete if your staff has to put a corrugated sleeve on every single hot beverage served.",
          "When you add the cost of a printed or plain kraft sleeve (plus the extra shipping freight for two separate cartons and the counter seconds baristas spend sliding sleeves onto hot cups), the true cost gap between single-wall + sleeve and double-wall direct print narrows significantly.",
        ],
        table: {
          headers: ["Feature", "Single-Wall Cup", "Double-Wall Cup"],
          rows: [
            ["Unit Price", "Lower base cost", "Moderate base cost"],
            ["Need for External Sleeve", "Yes for tea & black coffee (>70°C)", "Never required"],
            ["Insulating Air Pocket", "None", "Engineered thermal gap"],
            [
              "Exterior Hand Feel",
              "Hot when filled with boiling water",
              "Comfortably warm, easy to grip",
            ],
            [
              "Storage Carton Footprint",
              "Compact, tightly nested stacks",
              "Slightly taller stack height",
            ],
            [
              "Best Menu Application",
              "Iced drinks, cold brew, milk coffee",
              "Boiling tea, karak chai, hot coffee",
            ],
          ],
        },
      },
      {
        id: "desi-tea-factor",
        title: "The Karak Chai & Boiling Tea Factor in Pakistan",
        paragraphs: [
          "In Pakistan's unique beverage landscape, chai is not merely warm—it is poured directly from rolling, boiling kettles. For dhabas, modern chai cafes, and breakfast spots in Lahore, Karachi, and Rawalpindi, single-wall cups without thick sleeves present a genuine burn hazard for customers taking tea on the go.",
          "Double-wall cups provide the structural rigidity needed to survive hot motorcycle takeaway trips and long conversations without collapsing inward when gripped.",
        ],
      },
      {
        id: "recommendation",
        title: "Summary Recommendation by Business Model",
        paragraphs: [
          "If your business is a high-volume cold-beverage drive-thru, dessert parlour, or you already carry branded corrugated sleeves, high-GSM single-wall cups remain an economical, practical choice.",
          "If you position your brand as a premium specialty cafe, boutique bakery, or contemporary chai lounge where customer experience, heat comfort, and clean branding matter, double-wall custom printed cups deliver superior tactile quality and simplify counter workflow.",
        ],
      },
    ],
  },
  {
    slug: "custom-packaging-moq-explained-pakistan",
    title: "Custom Packaging MOQ Explained for Small Food Brands in Pakistan",
    seoTitle: "Custom Packaging MOQ Explained for Pakistan Brands | Printzy",
    metaDescription:
      "Understand Minimum Order Quantities (MOQ) for custom food boxes, cups, and bags in Pakistan. How fixed plate costs work and bootstrap strategies.",
    summary:
      "Why do custom packaging suppliers ask for minimum orders of 500, 1,000, or 5,000 pieces? Learn how printing plate and die setup costs work and how small brands can bootstrap custom packaging.",
    category: "Guides & Setup",
    author: {
      name: "Printzy Operations Team",
      role: "Manufacturing & Prepress Planning",
    },
    publishedDate: "2026-03-15",
    updatedDate: "2026-04-14",
    readingTime: "9 min read",
    relatedProductSlugs: ["custom-food-boxes", "custom-takeaway-packaging", "cup-sleeves-stickers"],
    tableOfContents: [
      { id: "what-is-moq", title: "What is an MOQ and Why Does It Exist?" },
      { id: "fixed-costs", title: "The Mechanics of Print: Plates, Dies, and Calibration" },
      { id: "startup-dilemma", title: "The Small Brand Dilemma: Cash Flow vs Unit Economics" },
      { id: "phased-strategy", title: "The 3-Phase Bootstrap Packaging Strategy" },
      { id: "supplier-questions", title: "5 Questions to Ask Before Ordering Bulk Packaging" },
    ],
    sections: [
      {
        id: "what-is-moq",
        title: "What is an MOQ and Why Does It Exist?",
        paragraphs: [
          "For entrepreneurs launching a cloud kitchen, burger joint, or home bakery in Pakistan, the minimum order quantity (MOQ) can be one of the first planning questions. Requirements vary by supplier, product, dimensions, print method, and order setup, so ask for the available run size for the specific packaging you need.",
          "It is easy to assume suppliers are being difficult, but the reality is rooted in the industrial mechanics of offset, flexographic, and rotogravure packaging printing. Understanding how these processes work empowers you to negotiate smarter, choose the right production tier, and protect your early working capital.",
        ],
      },
      {
        id: "fixed-costs",
        title: "The Mechanics of Print: Plates, Dies, and Calibration",
        paragraphs: [
          "Unlike a desktop ink printer that sprays ink directly onto paper, industrial packaging presses use physical printing plates and mechanical steel-rule cutting dies. Every custom printed box requires:",
          "1. Prepress Plate Making: In 4-colour process (CMYK) printing, four individual aluminium or photopolymer plates must be etched—one each for Cyan, Magenta, Yellow, and Key (Black). Any spot Pantone colour requires an additional plate.",
          "2. Press Setup & Ink Wash: Technicians spend 30 to 60 minutes mounting plates, aligning registration to sub-millimeter tolerances, and balancing ink fountain keys before a single usable sheet passes through.",
          "3. Calibration Make-Ready Waste: Up to 50 to 100 raw sheets of heavy paperboard pass through the machine purely to calibrate ink density and alignment before commercial production begins.",
          "4. Custom Die-Cutting Forme: To cut, crease, and score boxes so they fold crisply, a specialized laser-cut wooden board embedded with sharpened steel blades (a die-forme) must be built.",
          "Because these setup steps carry a fixed cost regardless of whether you produce 100 boxes or 10,000 boxes, running 200 boxes would mean each single box might cost as much as the burger inside it. An MOQ spreads those fixed setup costs across sufficient units to make the unit price viable for your business.",
        ],
        proTip:
          "Ask your packaging provider if they have existing standard cutting dies in stock. Choosing a standard die size saves you the entire upfront die-making charge.",
      },
      {
        id: "startup-dilemma",
        title: "The Small Brand Dilemma: Cash Flow vs Unit Economics",
        paragraphs: [
          "For an early-stage food business, spending Rs 150,000+ on packaging inventory locks up cash that could otherwise fund recipe development, kitchen equipment, or initial digital marketing.",
          "Moreover, early-stage brands frequently refine their logos, update their phone numbers, or adjust their menu sizes within the first 90 days. If you order 5,000 boxes with an old contact number or outdated QR code, you are stuck with obsolete stock.",
        ],
      },
      {
        id: "phased-strategy",
        title: "The 3-Phase Bootstrap Packaging Strategy",
        paragraphs: [
          "Here is the phased roadmap we recommend to food startups across Pakistan to balance professional branding with tight cash flow:",
          "Phase 1: Consider plain stock packaging with separately branded labels or wraps while you confirm product fit and forecast demand. Check material suitability for your intended use before ordering.",
          "Phase 2 (Months 3–6): Once your daily order volume reaches 30 to 50 orders, graduate to custom printed cup sleeves, printed paper bags, and printed sealing tape. These items establish distinctive roadside brand recognition.",
          "Phase 3 (Month 6+): Once monthly volume exceeds your monthly requirement supports a custom print run, invest in fully custom printed pizza boxes, burger clamshells, and double-wall cups. Your unit economics drop dramatically, and you enjoy maximum shelf impact.",
        ],
        checklist: {
          title: "Startup Packaging Milestone Checklist:",
          items: [
            "Validate product dimensions with physical food samples before ordering custom dies.",
            "Start with multi-use packaging: choose one box size that accommodates both your burgers and fried chicken sides.",
            "Verify shelf-life and storage conditions: ensure your store or kitchen has clean, dry storage space away from grease and dampness.",
            "Keep vector artwork ready in CMYK format to eliminate prepress revision delays.",
          ],
        },
      },
      {
        id: "supplier-questions",
        title: "5 Questions to Ask Before Ordering Bulk Packaging",
        paragraphs: [
          "Before transferring an advance payment for any custom packaging job, ensure you receive written confirmation on these five points:",
          "1. What is the exact board specification (GSM weight and coating type)?",
          "2. Are printing plates billed as a separate one-time charge or amortized into the unit price?",
          "3. Do you retain my approved plates and die-formes for future reorders?",
          "4. What is the acceptable variance percentage on finished count (e.g., +/- 5% over/under-run)?",
          "5. How are the finished cartons bundled and protected for interstate cargo transit to prevent corner crushing?",
        ],
      },
    ],
  },
  {
    slug: "how-to-prepare-logo-for-packaging-print",
    title: "How to Prepare Your Logo File for Packaging Print (Vector vs PNG Checklist)",
    seoTitle: "How to Prepare Logo File for Packaging Print | Printzy Guide",
    metaDescription:
      "Step-by-step prepress guide for packaging print in Pakistan. Vector vs raster, CMYK vs RGB, bleed, font outlines, and artwork submission checklist.",
    summary:
      "Avoid blurry, jagged, or discoloured packaging prints. Learn how to convert your branding into print-ready vector formats with correct CMYK profiles, bleed lines, and outlined fonts.",
    category: "Design & Print",
    author: {
      name: "Printzy Prepress Studio",
      role: "Digital Prepress & Color Management",
    },
    publishedDate: "2026-03-22",
    updatedDate: "2026-04-15",
    readingTime: "8 min read",
    relatedProductSlugs: ["custom-pizza-boxes", "custom-paper-cups", "custom-food-boxes"],
    tableOfContents: [
      { id: "the-trap", title: "The WhatsApp & Canva Screenshot Trap" },
      { id: "vector-vs-raster", title: "Vector vs Raster: Why Mathematical Curves Matter" },
      { id: "cmyk-explained", title: "CMYK vs RGB: Why Screen Colors Look Different on Paper" },
      { id: "bleed-and-safe-zones", title: "Understanding Bleed, Cut Lines, and Safe Margins" },
      { id: "font-outlining", title: "Font Outlining: Preventing Missing Typeface Errors" },
      { id: "preflight-checklist", title: "The Printzy Pre-Flight Artwork Checklist" },
    ],
    sections: [
      {
        id: "the-trap",
        title: "The WhatsApp & Canva Screenshot Trap",
        paragraphs: [
          "The most common delay in commercial packaging production occurs at step one: artwork submission. A client sends a 200-kilobyte PNG screenshot over WhatsApp or downloads a low-resolution thumbnail from a Canva project and asks to have it printed across a 14-inch pizza box.",
          "On a small smartphone screen, a phone screenshot looks crisp because screen pixels are packed tightly into a tiny glass display. But when that same image is enlarged across a 350mm corrugated sheet, each pixel is magnified hundreds of times. The result is blurry edges, pixelated text, and messy artifacts that ruin your brand's reputation. Commercial printing requires vector source files.",
        ],
      },
      {
        id: "vector-vs-raster",
        title: "Vector vs Raster: Why Mathematical Curves Matter",
        paragraphs: [
          "Graphic files fall into two distinct categories:",
          "Raster Images (.PNG, .JPG, .WEBP): Composed of a fixed grid of coloured pixels. If you have a 500x500 pixel logo, scaling it to billboard or box size simply stretches the existing pixels, resulting in blurry, stepped staircases along straight lines.",
          "Vector Graphics (.AI, .EPS, .PDF, .SVG): Defined by mathematical coordinates, points, curves, and angles. You can scale a vector logo from the size of a postage stamp to the side of a delivery truck, and the edges remain razor-sharp because the computer recalculates the curve equations at any resolution.",
        ],
        proTip:
          "Always request the original vector master files (.AI or vector .PDF) from your graphic designer upon brand identity completion. Keep a permanent backup on Google Drive.",
      },
      {
        id: "cmyk-explained",
        title: "CMYK vs RGB: Why Screen Colors Look Different on Paper",
        paragraphs: [
          "Computer monitors, iPads, and smartphones generate images by emitting light through tiny Red, Green, and Blue (RGB) sub-pixels. Because screens emit active light, they can display brilliant neon greens, electric cyans, and radiant oranges that glow.",
          "Paperboard, kraft, and corrugated boxes do not emit light; they reflect ambient light through physical ink pigments. Commercial packaging presses use the four subtractive process colours: Cyan, Magenta, Yellow, and Key/Black (CMYK).",
          "If you send an RGB file with ultra-saturated neon hues, those colours will inevitably shift and appear darker or slightly muted when converted into real-world CMYK ink on natural kraft or white board. Always design inside a CMYK colour workspace from the very beginning.",
        ],
      },
      {
        id: "bleed-and-safe-zones",
        title: "Understanding Bleed, Cut Lines, and Safe Margins",
        paragraphs: [
          "Paperboard moves at high speed through die-cutting machinery. Even with precision laser dies, natural paper stretch and mechanical vibration cause slight mechanical shifts of 1mm to 2mm during high-speed cutting.",
          "Cut Line: The exact line where the steel die blade cuts through the paperboard.",
          "Bleed Zone (3mm outside cut line): If your background colour or pattern touches the edge of the box, extend the artwork at least 3mm past the cut line. This guarantees that if the cut shifts slightly, no accidental white paper borders appear at the edge.",
          "Safe Margin (3mm to 5mm inside cut line): Keep all critical text, phone numbers, halal marks, and logos at least 5mm away from the edge to ensure no letters get sliced off during cutting.",
        ],
      },
      {
        id: "font-outlining",
        title: "Font Outlining: Preventing Missing Typeface Errors",
        paragraphs: [
          "If your designer used an elegant custom serif or modern sans-serif font, our prepress RIP software cannot render it properly unless that exact font license is installed on our prepress workstations. If the font is missing, the computer will automatically substitute a generic default font like Arial or Courier.",
          "To avoid this, always instruct your designer to convert all live text to outlines (in Adobe Illustrator: Type > Create Outlines, or Ctrl+Shift+O). This locks every letterform into permanent vector shapes that can never substitute or distort.",
        ],
      },
      {
        id: "preflight-checklist",
        title: "The Printzy Pre-Flight Artwork Checklist",
        paragraphs: [
          "Before submitting your artwork files to Printzy via email or WhatsApp, run through this 7-step pre-flight checklist:",
        ],
        checklist: {
          title: "Pre-Flight Checklist:",
          items: [
            "File format: Vector Adobe Illustrator (.AI), Editable Vector PDF, or EPS.",
            "Colour profile: CMYK colour mode (no RGB or hex web values).",
            "Text: All fonts converted to outlines / curved paths.",
            "Resolution of placed images: Minimum 300 DPI at 100% final physical print size.",
            "Bleed: 3mm (0.125 inch) bleed added on all outer trimming borders.",
            "Safe margin: Key text and logos placed at least 4mm inside trim boundaries.",
            "Dieline layer: Packaging die lines separated onto an unlocked, distinct non-printing spot colour layer.",
          ],
        },
      },
    ],
  },
  {
    slug: "pizza-box-sizes-board-strength-guide",
    title: "Pizza Box Sizes and Board Strength: What to Ask Your Supplier",
    seoTitle: "Pizza Box Sizes & Board Strength Guide Pakistan | Printzy",
    metaDescription:
      "Guide to pizza box sizes in Pakistan (7 to 16 inch), E-flute vs B-flute board strength, steam venting, and avoiding soggy delivery crusts.",
    summary:
      "A weak pizza box collapses under humidity and ruins your crust before delivery. Master Pakistan standard pizza box dimensions, flute types, steam ventilation, and supplier specs.",
    category: "Food Packaging",
    author: {
      name: "Printzy Corrugated Packaging Unit",
      role: "Corrugated Structure & Food Board Team",
    },
    publishedDate: "2026-03-29",
    updatedDate: "2026-04-16",
    readingTime: "9 min read",
    relatedProductSlugs: ["custom-pizza-boxes", "custom-takeaway-packaging", "request-sample"],
    tableOfContents: [
      { id: "motorcycle-reality", title: "The Motorcycle Delivery Reality in Pakistan" },
      { id: "pakistan-sizes", title: "Standard Pakistan Pizza Box Sizes: 7 to 16 Inch" },
      { id: "flute-types", title: "Board Strength: E-Flute vs B-Flute vs Duplex Pasted" },
      { id: "steam-venting", title: "Steam Venting: The Science of Keeping Crusts Crisp" },
      { id: "kraft-vs-white", title: "Kraft Liner vs Bleached White Top Liner" },
      { id: "questions-to-ask", title: "What to Ask Your Box Supplier Before Ordering" },
    ],
    sections: [
      {
        id: "motorcycle-reality",
        title: "The Motorcycle Delivery Reality in Pakistan",
        paragraphs: [
          "A pizza box is your brand's most critical ambassador. It sits on your customer's dining table, in their Instagram stories, and on family movie nights. But before it reaches that table, it has to survive one of the most grueling delivery environments in the world.",
          "In Pakistani cities like Karachi, Lahore, and Faisalabad, delivery riders on 70cc and 125cc motorbikes navigate bumpy streets, speed breakers, traffic potholes, and extreme monsoon humidity. If your packaging supplier uses substandard recycled paperboard with low tensile strength, the weight of three hot, steamy pizza boxes stacked inside a thermal delivery bag will cause the bottom lid to bow inward. The box lid sags directly onto the cheese, ruining the visual presentation.",
        ],
        proTip:
          "Conduct a 3-box stack test. Place three hot pizzas inside your sample boxes, stack them vertically for 20 minutes, and ensure the top of the bottom box does not touch the pizza cheese.",
      },
      {
        id: "pakistan-sizes",
        title: "Standard Pakistan Pizza Box Sizes: 7 to 16 Inch",
        paragraphs: [
          "Pizzerias in Pakistan generally categorize menus into Personal/Small, Medium/Regular, Large, and Jumbo/Party sizes. Choosing precise box dimensions ensures your pizza does not slide around and dislodge toppings during transit:",
          "7-Inch (Approx 18cm x 18cm x 4cm): Ideal for individual personal pan pizzas, single-serve calzones, garlic bread orders, and kids meals.",
          "9-Inch to 10-Inch (Approx 25cm x 25cm x 4.5cm): The standard regular/medium size across most Pakistani pizzerias.",
          "12-Inch to 13-Inch (Approx 32cm x 32cm x 4.5cm): The flagship family/large pizza size. Represents over 50% of takeaway and delivery volume for typical pizzerias.",
          "14-Inch to 16-Inch (Approx 36cm - 41cm x 4.5cm): Designed for extra-large, New York style thin crusts, and party-size deep dish pizzas. Requires reinforced heavy-duty corrugated board to prevent center sag.",
        ],
        table: {
          headers: ["Box Size", "Dimensions (L x W x H)", "Ideal Menu Item", "Recommended Flute"],
          rows: [
            [
              "7 Inch",
              '7.25" x 7.25" x 1.75"',
              "Personal Pan Pizza, Garlic Bread",
              "E-Flute (Micro-flute)",
            ],
            [
              "9 / 10 Inch",
              '10.25" x 10.25" x 1.75"',
              "Regular / Medium Pizza",
              "E-Flute or B-Flute",
            ],
            [
              "12 / 13 Inch",
              '13.25" x 13.25" x 1.75"',
              "Large / Family Pizza",
              "E-Flute or B-Flute (Heavy GSM)",
            ],
            [
              "14 / 16 Inch",
              '16.25" x 16.25" x 2.0"',
              "Jumbo / Party / New York Style",
              "B-Flute or Reinforced E-Flute",
            ],
          ],
        },
      },
      {
        id: "flute-types",
        title: "Board Strength: E-Flute vs B-Flute vs Duplex Pasted",
        paragraphs: [
          "Corrugated board is constructed by sandwiching a wave-shaped fluted paper layer between two flat linerboards. The height and frequency of those flutes dictate rigidity and print smoothness:",
          "E-Flute (Micro-Flute, ~1.5mm thickness): Features tightly packed, shallow flutes. Because the surface is flatter, it accepts high-quality direct flexographic and offset print with crisp typography and clean logos. It provides an elegant, modern profile for 7-inch to 12-inch boxes.",
          "B-Flute (~3.0mm thickness): Thicker board with higher crush resistance and superior thermal insulation. Recommended for large 14-inch to 16-inch heavy pizzas or long-distance courier delivery.",
          "Duplex Pasted Corrugated: Involves printing vibrant photo-quality graphics onto 250 GSM duplex paperboard, which is then laminated onto single-face corrugated board. Offers high-gloss magazine-quality visual appeal, ideal for premium artisanal pizza concepts.",
        ],
      },
      {
        id: "steam-venting",
        title: "Steam Venting: The Science of Keeping Crusts Crisp",
        paragraphs: [
          "A freshly baked pizza emerges from a 300°C oven emitting substantial amounts of hot water vapor. If trapped inside a completely sealed cardboard box, that steam condenses on the cold inner ceiling of the box and drips back down onto the pizza, turning a crisp crust soggy within 10 to 15 minutes.",
          "Engineered rear and side punch-out steam ventilation tabs allow excess moisture to escape while maintaining internal warmth. Ensure your dieline incorporates clean steam release vents.",
        ],
      },
      {
        id: "kraft-vs-white",
        title: "Kraft Liner vs Bleached White Top Liner",
        paragraphs: [
          "Natural Brown Kraft: Gives an organic, rustic, eco-friendly feel that appeals to modern sourdough, wood-fired, and gourmet pizza brands. Strong tear resistance and naturally conceals minor oil scuffs.",
          "Bleached White Top Liner: Provides maximum contrast for colourful logos, detailed artwork, and clean corporate branding. Red, green, and black brand colours pop with higher saturation on white board.",
        ],
      },
      {
        id: "questions-to-ask",
        title: "What to Ask Your Box Supplier Before Ordering",
        paragraphs: [
          "Protect your investment by verifying these critical details before approving production:",
          "1. Is the inner liner food-contact safe and free from foul recycled chemical odors when exposed to heat?",
          "2. What is the combined GSM weight of the outer liner, flute medium, and inner liner?",
          "3. Are the folding score lines deep and clean so kitchen staff can fold each box in under 5 seconds?",
          "4. Does the box feature easy-open front thumb tabs and perforated steam vents?",
          "5. How are boxes packaged—bundled in plastic wrap or packed into heavy master shipping cartons for transit?",
        ],
      },
    ],
  },
  {
    slug: "custom-printed-napkins-ply-size-guide-pakistan",
    title: "Custom Printed Napkins in Pakistan: Ply, Size, Fold and Logo Print Guide",
    seoTitle: "Custom Napkins: 1-Ply vs 2-Ply vs 3-Ply Guide | Printzy",
    metaDescription:
      "Choosing custom printed napkins for your cafe or restaurant in Pakistan? Compare 1-, 2- and 3-ply, sizes, folds and food-safe logo printing.",
    summary:
      "Compare 1-, 2- and 3-ply napkins, sizes, folds and food-safe logo printing before you order for your cafe or restaurant.",
    heroImage: {
      avif: "/images/custom-napkins-tissues/coffee-napkin.avif",
      webp: "/images/custom-napkins-tissues/coffee-napkin.webp",
      ogImage: "/images/custom-napkins-tissues/coffee-napkin-og.jpg",
      alt: "Custom logo printed white embossed coffee napkins resting on a wooden cafe table beside a cup",
      width: 1080,
      height: 1080,
    },
    introParagraphs: [
      "A napkin is one of the few branded items that reaches your customer's hands at the exact moment they finish eating. Pick the wrong one and it tears, smears or looks cheap. Pick the right one and it quietly does its job while carrying your logo.",
      "This guide explains how to choose custom printed napkins for a cafe, restaurant, bakery or catering business: what ply means, which size and fold suit your service style, how to think about logo printing and ink safety, and what to ask a supplier before you place an order.",
    ],
    category: "Food Packaging",
    author: {
      name: "Printzy Packaging Team",
      role: "Napkin & Food-Contact Packaging Specialists",
    },
    publishedDate: "2026-12-02",
    updatedDate: "2026-12-02",
    readingTime: "8 min read",
    relatedProductSlugs: [
      "custom-napkins-tissues",
      "custom-paper-cups",
      "cup-sleeves-stickers",
      "custom-pizza-boxes",
    ],
    relatedGuideSlugs: [
      "how-to-prepare-logo-for-packaging-print",
      "custom-packaging-moq-explained-pakistan",
    ],
    tableOfContents: [
      {
        id: "quick-answer-which-napkin-for-which-business",
        title: "Quick answer: which napkin for which business?",
      },
      { id: "what-does-ply-mean", title: 'What does "ply" mean?' },
      {
        id: "napkin-sizes-always-compare-unfolded-and-folded",
        title: "Napkin sizes: always compare unfolded and folded",
      },
      {
        id: "napkin-folds-match-the-fold-to-your-dispenser-or-table",
        title: "Napkin folds: match the fold to your dispenser or table",
      },
      { id: "white-or-kraft", title: "White or kraft?" },
      {
        id: "logo-printing-what-to-prepare-and-what-to-ask",
        title: "Logo printing: what to prepare and what to ask",
      },
      { id: "how-to-think-about-cost", title: "How to think about cost" },
      { id: "checklist-before-you-order", title: "Checklist before you order" },
      { id: "common-mistakes-to-avoid", title: "Common mistakes to avoid" },
      { id: "frequently-asked-questions", title: "Frequently asked questions" },
      {
        id: "get-a-free-mockup-for-your-custom-napkins",
        title: "Get a free mockup for your custom napkins",
      },
      { id: "sources", title: "Sources" },
    ],
    sections: [
      {
        id: "quick-answer-which-napkin-for-which-business",
        title: "Quick answer: which napkin for which business?",
        paragraphs: [
          "These are practical starting points, not strict rules. Your menu, dispenser and budget can change the answer.",
        ],
        table: {
          headers: ["Your business", "Sensible starting point", "Why"],
          rows: [
            [
              "Fast food, takeaway, high-volume counters",
              "1-ply, dispenser or quarter-fold",
              "Lowest cost per napkin and suited to quick, casual use",
            ],
            [
              "Cafes serving coffee and pastries",
              "Small beverage-size napkins, 1-ply or 2-ply",
              "Handy under a cup or around a pastry",
            ],
            [
              "Sit-down restaurants, BBQ and greasy food",
              "2-ply",
              "Holds up better against grease and spills",
            ],
            [
              "Catering, weddings and events",
              "2-ply or 3-ply, luncheon size",
              "Better feel and presentation on the table",
            ],
            [
              "Bakeries and sweet shops",
              "1-ply, small size",
              "Used to hold or rest items, rarely for heavy mess",
            ],
          ],
        },
      },
      {
        id: "what-does-ply-mean",
        title: 'What does "ply" mean?',
        paragraphs: [
          "Ply is the number of layers of tissue paper bonded together to make one napkin. More layers generally mean a thicker napkin with more absorbency and durability.",
        ],
        bullets: [
          "**1-ply** is a single layer. It is the economical choice and works well for grab-and-go service, though it is more prone to tearing when wet.",
          "**2-ply** is two bonded layers. It is more durable and more absorbent, which makes it the usual choice for larger spills and messier food.",
          "**3-ply** is three layers. It is the thickest option and is commonly seen in beverage and cocktail napkins and event settings. It costs more, so it makes most sense where presentation matters more than volume.",
        ],
        subsections: [
          {
            id: "1-ply-vs-2-ply-vs-3-ply-at-a-glance",
            title: "1-ply vs 2-ply vs 3-ply at a glance",
            table: {
              headers: ["", "1-ply", "2-ply", "3-ply"],
              rows: [
                ["Layers", "1", "2", "3"],
                ["Absorbency and strength", "Basic", "Good", "Highest of the three"],
                ["Typical cost", "Lowest", "Medium", "Highest"],
                [
                  "Best for",
                  "High-volume, casual, grab-and-go",
                  "Dine-in, grease, general restaurant use",
                  "Events, premium cafes, beverage service",
                ],
                [
                  "Watch out for",
                  "Tears more easily when wet",
                  "Uses more paper than 1-ply",
                  "Higher cost per napkin",
                ],
              ],
            },
          },
        ],
        afterSubsectionsParagraphs: [
          "Printzy makes 1-ply, 2-ply and 3-ply printed napkins, so the decision comes down to how your guests actually use them.",
        ],
      },
      {
        id: "napkin-sizes-always-compare-unfolded-and-folded",
        title: "Napkin sizes: always compare unfolded and folded",
        paragraphs: [
          "Napkin sizes are usually quoted **unfolded**. Once folded in the pack they look much smaller, which causes many ordering mistakes. Sizes also vary between manufacturers, so treat the figures below as common examples rather than a universal standard.",
        ],
        table: {
          headers: ["Type", "Common unfolded size", "Common folded size", "Typical use"],
          rows: [
            [
              "Beverage / cocktail",
              "about 9.5 x 9.5 in (about 24 x 24 cm)",
              "about 4.75 x 4.75 in (about 12 x 12 cm), quarter-fold",
              "Under a cup, drinks, small snacks",
            ],
            [
              "Luncheon",
              "about 13 x 13 in (about 33 x 33 cm)",
              "about 6.5 x 6.5 in (about 16.5 x 16.5 cm), quarter-fold",
              "Lunch, brunch, casual meals",
            ],
            [
              "Dinner (paper)",
              "roughly 15 x 17 in or larger",
              "varies",
              "Sit-down meals, cutlery rolls",
            ],
          ],
        },
        afterTableParagraphs: [
          "The folded size also decides how much of the napkin is visible, and that is where your logo sits. Always confirm the exact **printable area** with your printer before approving artwork.",
        ],
      },
      {
        id: "napkin-folds-match-the-fold-to-your-dispenser-or-table",
        title: "Napkin folds: match the fold to your dispenser or table",
        paragraphs: [
          "If you serve napkins from a dispenser, the fold must match the dispenser. Common dispenser fold styles include:",
        ],
        table: {
          headers: ["Fold", "What it is good for"],
          rows: [
            [
              "Full fold",
              "Wide surface area and strong absorbency, often near self-serve condiment stations",
            ],
            ["Side fold", "Classic style for lunchroom tables and booths"],
            [
              "Low fold",
              "Low-hanging portion is easy to grab, popular on diner and restaurant tables",
            ],
            ["Mini fold", "Compact size for coffee shops and on-the-go treats"],
            ["Tall fold", "Saves counter space, commonly found in pizza shops"],
            ["Interfold", "Accordion style that dispenses one at a time and reduces waste"],
            ["Roll", "Single roll for high-traffic areas, tear and go"],
          ],
        },
        afterTableParagraphs: [
          "These fold names come from international foodservice supply conventions. Local suppliers may use different names, so confirm by **dimensions and the dispenser model** rather than by name alone.",
        ],
      },
      {
        id: "white-or-kraft",
        title: "White or kraft?",
        paragraphs: [
          "Napkins are generally offered in bright white or natural kraft brown. White gives a clean, traditional look and makes any smudge easy to spot. Kraft brown is a natural, rustic look that suits cafes and farm-to-table style venues, and it is often marketed as bleach-free or made from recycled material. Ask your supplier to confirm what their kraft stock actually contains rather than assuming.",
          "Colour also affects how your logo looks. Dark ink on white paper gives the strongest contrast. On kraft, light ink colours may look weaker, so ask for a printed proof.",
        ],
      },
      {
        id: "logo-printing-what-to-prepare-and-what-to-ask",
        title: "Logo printing: what to prepare and what to ask",
        paragraphs: [],
        subsections: [
          {
            id: "artwork",
            title: "Artwork",
            paragraphs: [
              "Send your logo as a vector file wherever possible, and keep the design simple. Single-colour or two-colour logos usually print more cleanly on thin tissue than detailed artwork with fine lines. Our guide on [preparing your logo file for packaging print](/blog/how-to-prepare-logo-for-packaging-print) explains vector and PNG formats in detail.",
            ],
          },
          {
            id: "why-ink-safety-matters-on-napkins",
            title: "Why ink safety matters on napkins",
            paragraphs: [
              "A napkin can end up touching food: it may wrap a burger, line a tray, or sit under a pastry. In those situations, printed ink on the napkin is not a purely cosmetic matter.",
              "The German Federal Institute for Risk Assessment (BfR) has pointed out that primary aromatic amines can transfer to food as impurities from certain pigments used to print packaging and even paper napkins. These substances come from azo pigments, and the colour range concerned is yellow, orange and red. The BfR notes that a health-threatening transfer is not expected after brief contact with the skin and lips, and that the risk relates to longer contact with food. The BfR also recommends using pigments that do not contain carcinogenic aromatic amine components.",
              "A second route is called set-off, where ink on the printed outer side transfers to the food-contact side when printed items are stacked or reeled. This is a general food-packaging printing concern and one reason printers choose inks and drying methods carefully.",
              "None of this means printed napkins are unsafe. It means you should ask your supplier how the napkins are printed.",
            ],
          },
          {
            id: "questions-to-ask-your-printer",
            title: "Questions to ask your printer",
            orderedList: [
              "What type of ink is used on the napkins, and is it intended for food-contact or food-packaging use?",
              "Can you confirm in writing that the pigments do not rely on azo pigments that release carcinogenic aromatic amines?",
              "How do you prevent ink set-off when napkins are stacked and packed?",
              "Can I see a printed sample or digital mockup before the full run, and is the proof approved before printing?",
              "What is the printable area and the folded size?",
            ],
          },
          {
            id: "what-pakistans-rules-say-in-plain-terms",
            title: "What Pakistan's rules say, in plain terms",
            paragraphs: [
              "Pakistan has national and provincial food packaging requirements. The Pakistan Standards and Quality Control Authority (PSQCA) published guideline **PS 5474-2021** on materials and articles intended to come into contact with foods, and it draws on European frameworks such as Regulation (EC) No 1935/2004. In Punjab, the **Punjab Food Authority (Food Packaging/Contact Material) Regulation, 2018** places responsibility on food operators to make sure the food contact materials they use comply with the law and are used safely.",
              "This is general information and not legal advice. If you run a food business, check the current text with your provincial food authority and ask your packaging supplier what documentation they can provide.",
            ],
          },
        ],
      },
      {
        id: "how-to-think-about-cost",
        title: "How to think about cost",
        paragraphs: [
          "Avoid comparing only the price per pack. A better way to compare is **cost per customer served**:",
        ],
        orderedList: [
          "Estimate how many napkins one customer actually uses.",
          "Multiply by the cost per napkin for each option.",
          "Add the cost of napkins that are wasted or have to be replaced because they tear or smudge.",
        ],
        afterOrderedParagraphs: [
          "A cheaper 1-ply napkin can cost more in practice if guests take three instead of one, while a 2-ply napkin may be used once. Test both options with real customers before committing to a large run. Minimum order quantities matter here too, and our guide on [custom packaging MOQ for small food brands](/blog/custom-packaging-moq-explained-pakistan) explains how printing setup affects the minimum.",
        ],
      },
      {
        id: "checklist-before-you-order",
        title: "Checklist before you order",
        paragraphs: [],
        checklist: {
          items: [
            "Decide the main use: dine-in, takeaway, events or a mix",
            "Choose ply based on the messiest item on your menu",
            "Confirm unfolded size, folded size and printable area",
            "Match the fold to your dispenser or table setup",
            "Choose white or kraft and request a proof on that paper",
            "Prepare a vector logo with one or two colours",
            "Ask the printer the ink safety questions above",
            "Confirm the quantity, delivery timeline and who approves the proof",
          ],
        },
      },
      {
        id: "common-mistakes-to-avoid",
        title: "Common mistakes to avoid",
        paragraphs: [],
        bullets: [
          "**Ordering by folded size.** Check the unfolded size and the printable area as well.",
          "**Choosing 1-ply for very greasy food.** If guests keep grabbing extra napkins, 2-ply may be cheaper overall.",
          "**Over-detailed logos.** Fine lines and small text can blur on tissue paper.",
          "**Skipping the proof.** Colours can look different on kraft paper than on a screen.",
          "**Ignoring ink questions.** Ask how the napkins are printed, especially if they will wrap or touch food.",
        ],
      },
      {
        id: "frequently-asked-questions",
        title: "Frequently asked questions",
        paragraphs: [],
        faqs: [
          {
            id: "what-is-the-difference-between-1-ply-and-2-ply-napkins",
            question: "What is the difference between 1-ply and 2-ply napkins?",
            answer:
              "A 1-ply napkin has one layer of tissue and a 2-ply napkin has two bonded layers. The 2-ply version is thicker, more durable and more absorbent, while the 1-ply version costs less and suits casual, high-volume use.",
          },
          {
            id: "which-napkin-ply-is-best-for-a-restaurant",
            question: "Which napkin ply is best for a restaurant?",
            answer:
              "For sit-down service and messy or greasy food, 2-ply is a common choice because it holds up better. For fast food and quick service, 1-ply is often enough and keeps costs down.",
          },
          {
            id: "what-size-napkin-should-a-cafe-use",
            question: "What size napkin should a cafe use?",
            answer:
              "Many cafes use small beverage-size napkins that measure about 9.5 inches square unfolded and about 4.75 inches folded, because they fit easily under a cup or around a pastry. Sizes vary by manufacturer, so confirm the dimensions with your supplier.",
          },
          {
            id: "are-printed-napkins-safe-for-food",
            question: "Are printed napkins safe for food?",
            answer:
              "It depends on the inks and pigments used. German food safety authority BfR has flagged certain azo pigments in the yellow, orange and red range because of possible primary aromatic amines, particularly when printed napkins are in longer contact with food. Ask your printer which inks they use and whether they can confirm they are suitable for food-contact applications.",
          },
          {
            id: "should-i-choose-white-or-kraft-napkins",
            question: "Should I choose white or kraft napkins?",
            answer:
              "White gives a clean, traditional look and the best contrast for dark logos. Kraft has a natural, rustic look that suits many cafes. Request a printed proof on your chosen paper before a full run.",
          },
          {
            id: "can-i-print-my-logo-on-napkins-in-small-quantities",
            question: "Can I print my logo on napkins in small quantities?",
            answer:
              "Minimum quantities depend on the printing process and the supplier. Read our guide on custom packaging MOQ, then share your logo and expected volume with us for a quote.",
          },
        ],
      },
      {
        id: "get-a-free-mockup-for-your-custom-napkins",
        title: "Get a free mockup for your custom napkins",
        paragraphs: [
          `Share your logo, choose your napkin ply, size and fold, and we will prepare a free digital mockup. You approve the proof before anything is printed. [Get a Free Quote](/contact) or [chat with us on WhatsApp](${site.whatsapp}).`,
          "Explore our [custom napkins and tissues](/products/custom-napkins-tissues), and match your branding across [custom paper cups](/products/custom-paper-cups), [cup sleeves and stickers](/products/cup-sleeves-stickers) and [custom pizza boxes](/products/custom-pizza-boxes).",
        ],
      },
      {
        id: "sources",
        title: "Sources",
        paragraphs: [],
        sources: [
          {
            label: 'WebstaurantStore, "Types of Dispenser Napkins" (ply, fold styles and colours)',
            url: "https://www.webstaurantstore.com/guide/605/dispenser-napkins-folds-and-sizes-guide.html",
          },
          {
            label:
              'German Federal Institute for Risk Assessment (BfR), "Frequently Asked Questions about Printing Inks and Primary Aromatic Amines in Food Contact Materials" (22 June 2017)',
            url: "https://bfr.bund.de/cd/191650",
          },
          {
            label:
              'Food Safety Magazine, "The Use of Printing Inks for Food Packaging in the United States" (set-off migration)',
            url: "https://www.food-safety.com/articles/7001-the-use-of-printing-inks-for-food-packaging-in-the-united-states",
          },
          {
            label:
              'WebstaurantStore product specification, Hoffmaster 9 1/2" x 9 1/2" 2-ply beverage napkin (unfolded 9.5 in, folded 4.75 in)',
            url: "https://www.webstaurantstore.com/bevnap-red-2-ply-250-10x10/999180311.html",
          },
          {
            label: "Homenish, napkin types and sizes (beverage and luncheon sizes)",
            url: "https://www.homenish.com/?p=19206",
          },
          {
            label:
              "Pakistan Standards and Quality Control Authority, PS 5474-2021 guideline on materials and articles intended to come into contact with foods; status listed by ChemLinked Food",
            url: "https://food.chemlinked.com/database/view/7509",
          },
          {
            label:
              "Overview of packaging legislation in Pakistan, summarising the Punjab Food Authority (Food Packaging/Contact Material) Regulation, 2018",
            url: "https://library.regask.com/docs/overview-of-packaging-legislation-in-pakistan",
          },
        ],
      },
    ],
  },
];
