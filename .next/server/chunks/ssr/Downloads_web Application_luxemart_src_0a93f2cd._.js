module.exports = [
"[project]/Downloads/web Application/luxemart/src/data/products.ts [app-ssr] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "categories",
    ()=>categories,
    "products",
    ()=>products,
    "testimonials",
    ()=>testimonials
]);
const products = [
    {
        _id: "1",
        name: "Pro Wireless Headphones",
        slug: "pro-wireless-headphones",
        description: "Experience premium sound quality with our Pro Wireless Headphones. Featuring active noise cancellation, 40-hour battery life, and ultra-comfortable memory foam ear cushions. Perfect for audiophiles and professionals who demand the best in wireless audio technology.",
        shortDescription: "Premium noise-cancelling wireless headphones with 40hr battery.",
        price: 349.99,
        comparePrice: 449.99,
        discount: 22,
        category: "electronics",
        brand: "LuxeAudio",
        images: [
            "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=800&q=80",
            "https://images.unsplash.com/photo-1583394838223-710d7f5e0389?w=800&q=80",
            "https://images.unsplash.com/photo-1487215078519-e21cc028cb29?w=800&q=80"
        ],
        thumbnail: "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=400&q=80",
        colors: [
            {
                name: "Midnight Black",
                hex: "#1a1a1a"
            },
            {
                name: "Pearl White",
                hex: "#f5f5f5"
            },
            {
                name: "Navy Blue",
                hex: "#1e3a5f"
            }
        ],
        sizes: [],
        specifications: [
            {
                key: "Driver Size",
                value: "40mm"
            },
            {
                key: "Frequency Response",
                value: "20Hz - 40kHz"
            },
            {
                key: "Battery Life",
                value: "40 hours"
            },
            {
                key: "Weight",
                value: "250g"
            },
            {
                key: "Connectivity",
                value: "Bluetooth 5.3"
            }
        ],
        stock: 150,
        sold: 1243,
        rating: 4.8,
        numReviews: 342,
        reviews: [
            {
                userName: "Alex M.",
                rating: 5,
                title: "Best headphones I've ever owned",
                comment: "The noise cancellation is incredible. Worth every penny.",
                createdAt: "2026-02-15"
            },
            {
                userName: "Sarah K.",
                rating: 5,
                title: "Amazing sound quality",
                comment: "Crystal clear audio and extremely comfortable for long sessions.",
                createdAt: "2026-02-10"
            },
            {
                userName: "David L.",
                rating: 4,
                title: "Great but pricey",
                comment: "Outstanding quality but I wish the price was a bit lower.",
                createdAt: "2026-01-28"
            }
        ],
        featured: true,
        trending: true,
        tags: [
            "wireless",
            "noise-cancelling",
            "bluetooth",
            "premium"
        ],
        sku: "LXA-WH-001"
    },
    {
        _id: "2",
        name: "Minimalist Smart Watch",
        slug: "minimalist-smart-watch",
        description: "A beautifully crafted smartwatch that combines luxury design with cutting-edge technology. Sapphire crystal display, titanium body and heart rate monitoring, GPS, and 7-day battery life.",
        shortDescription: "Luxury smartwatch with sapphire display and titanium body.",
        price: 599.99,
        comparePrice: 749.99,
        discount: 20,
        category: "gadgets",
        brand: "LuxeTime",
        images: [
            "https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=800&q=80",
            "https://images.unsplash.com/photo-1546868871-af0de0ae72be?w=800&q=80"
        ],
        thumbnail: "https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=400&q=80",
        colors: [
            {
                name: "Silver",
                hex: "#c0c0c0"
            },
            {
                name: "Space Black",
                hex: "#2d2d2d"
            },
            {
                name: "Gold",
                hex: "#d4a843"
            }
        ],
        sizes: [
            "40mm",
            "44mm"
        ],
        specifications: [
            {
                key: "Display",
                value: "1.9\" AMOLED Sapphire Crystal"
            },
            {
                key: "Body",
                value: "Grade 5 Titanium"
            },
            {
                key: "Battery Life",
                value: "7 days"
            },
            {
                key: "Water Resistance",
                value: "100m"
            },
            {
                key: "Sensors",
                value: "HR, SpO2, ECG, GPS"
            }
        ],
        stock: 75,
        sold: 856,
        rating: 4.9,
        numReviews: 198,
        reviews: [
            {
                userName: "Michael R.",
                rating: 5,
                title: "Perfect blend of luxury and tech",
                comment: "This watch gets compliments everywhere I go. The build quality is exceptional.",
                createdAt: "2026-02-20"
            }
        ],
        featured: true,
        trending: true,
        tags: [
            "smartwatch",
            "luxury",
            "titanium",
            "premium"
        ],
        sku: "LXT-SW-002"
    },
    {
        _id: "3",
        name: "Premium Leather Backpack",
        slug: "premium-leather-backpack",
        description: "Handcrafted from full-grain Italian leather, this premium backpack is designed for the modern professional. Features a padded laptop compartment, organizational pockets, and a timeless design.",
        shortDescription: "Handcrafted Italian leather backpack for modern professionals.",
        price: 289.99,
        comparePrice: 349.99,
        discount: 17,
        category: "accessories",
        brand: "LuxeCraft",
        images: [
            "https://images.unsplash.com/photo-1553062407-98eeb64c6a62?w=800&q=80",
            "https://images.unsplash.com/photo-1622560480605-d83c853bc5c3?w=800&q=80"
        ],
        thumbnail: "https://images.unsplash.com/photo-1553062407-98eeb64c6a62?w=400&q=80",
        colors: [
            {
                name: "Cognac",
                hex: "#8B4513"
            },
            {
                name: "Black",
                hex: "#1a1a1a"
            },
            {
                name: "Dark Brown",
                hex: "#3e2723"
            }
        ],
        sizes: [],
        specifications: [
            {
                key: "Material",
                value: "Full-Grain Italian Leather"
            },
            {
                key: "Capacity",
                value: "25 Liters"
            },
            {
                key: "Laptop Size",
                value: "Up to 16\""
            },
            {
                key: "Weight",
                value: "1.2kg"
            }
        ],
        stock: 45,
        sold: 567,
        rating: 4.7,
        numReviews: 156,
        reviews: [
            {
                userName: "Emma W.",
                rating: 5,
                title: "Beautiful craftsmanship",
                comment: "The leather quality is outstanding. This bag will last a lifetime.",
                createdAt: "2026-02-12"
            }
        ],
        featured: true,
        trending: true,
        tags: [
            "leather",
            "backpack",
            "premium",
            "professional"
        ],
        sku: "LXC-BP-003"
    },
    {
        _id: "4",
        name: "Ultra-Slim Laptop Stand",
        slug: "ultra-slim-laptop-stand",
        description: "Elevate your workspace with our machined aluminum laptop stand. Designed for optimal ergonomics with adjustable height and angle settings. Compatible with all laptops 11\" to 17\".",
        shortDescription: "CNC machined aluminum laptop stand with adjustable height.",
        price: 129.99,
        comparePrice: 159.99,
        discount: 19,
        category: "gadgets",
        brand: "LuxeDesk",
        images: [
            "https://images.unsplash.com/photo-1527864550417-7fd91fc51a46?w=800&q=80"
        ],
        thumbnail: "https://images.unsplash.com/photo-1527864550417-7fd91fc51a46?w=400&q=80",
        colors: [
            {
                name: "Silver",
                hex: "#c0c0c0"
            },
            {
                name: "Space Gray",
                hex: "#4a4a4a"
            }
        ],
        sizes: [],
        specifications: [
            {
                key: "Material",
                value: "Anodized Aluminum"
            },
            {
                key: "Compatibility",
                value: "11\" - 17\" laptops"
            },
            {
                key: "Weight Capacity",
                value: "10kg"
            },
            {
                key: "Height Range",
                value: "12cm - 25cm"
            }
        ],
        stock: 200,
        sold: 1456,
        rating: 4.6,
        numReviews: 423,
        reviews: [],
        featured: false,
        trending: true,
        tags: [
            "desk",
            "ergonomic",
            "aluminum",
            "workspace"
        ],
        sku: "LXD-LS-004"
    },
    {
        _id: "5",
        name: "Cashmere Blend Overcoat",
        slug: "cashmere-blend-overcoat",
        description: "A timeless overcoat crafted from a luxurious cashmere-wool blend. Features a tailored fit, satin lining, and horn buttons. Perfect for elevating any outfit during the cooler months.",
        shortDescription: "Luxury cashmere-wool blend overcoat with tailored fit.",
        price: 799.99,
        comparePrice: 999.99,
        discount: 20,
        category: "fashion",
        brand: "LuxeStyle",
        images: [
            "https://images.unsplash.com/photo-1539533113208-f6df8cc8b543?w=800&q=80",
            "https://images.unsplash.com/photo-1591047139829-d91aecb6caea?w=800&q=80"
        ],
        thumbnail: "https://images.unsplash.com/photo-1539533113208-f6df8cc8b543?w=400&q=80",
        colors: [
            {
                name: "Charcoal",
                hex: "#36454F"
            },
            {
                name: "Camel",
                hex: "#C19A6B"
            },
            {
                name: "Navy",
                hex: "#000080"
            }
        ],
        sizes: [
            "S",
            "M",
            "L",
            "XL",
            "XXL"
        ],
        specifications: [
            {
                key: "Material",
                value: "70% Cashmere, 30% Wool"
            },
            {
                key: "Lining",
                value: "100% Satin"
            },
            {
                key: "Care",
                value: "Dry Clean Only"
            },
            {
                key: "Origin",
                value: "Made in Italy"
            }
        ],
        stock: 30,
        sold: 234,
        rating: 4.9,
        numReviews: 89,
        reviews: [],
        featured: true,
        trending: false,
        tags: [
            "cashmere",
            "overcoat",
            "luxury",
            "fashion"
        ],
        sku: "LXS-OC-005"
    },
    {
        _id: "6",
        name: "Wireless Charging Pad Pro",
        slug: "wireless-charging-pad-pro",
        description: "Fast wireless charging pad with premium glass and aluminum design. Supports Qi2 standard with up to 15W fast charging. Includes anti-slip silicone pad and LED indicator.",
        shortDescription: "Premium Qi2 wireless charger with glass and aluminum design.",
        price: 79.99,
        comparePrice: 99.99,
        discount: 20,
        category: "electronics",
        brand: "LuxeCharge",
        images: [
            "https://images.unsplash.com/photo-1586953208270-767889fa9b60?w=800&q=80"
        ],
        thumbnail: "https://images.unsplash.com/photo-1586953208270-767889fa9b60?w=400&q=80",
        colors: [
            {
                name: "White",
                hex: "#ffffff"
            },
            {
                name: "Black",
                hex: "#1a1a1a"
            }
        ],
        sizes: [],
        specifications: [
            {
                key: "Output",
                value: "15W Max"
            },
            {
                key: "Standard",
                value: "Qi2 / MagSafe"
            },
            {
                key: "Material",
                value: "Glass + Aluminum"
            }
        ],
        stock: 300,
        sold: 2341,
        rating: 4.5,
        numReviews: 567,
        reviews: [],
        featured: false,
        trending: true,
        tags: [
            "charger",
            "wireless",
            "premium"
        ],
        sku: "LXC-CP-006"
    },
    {
        _id: "7",
        name: "Artisan Scented Candle Set",
        slug: "artisan-scented-candle-set",
        description: "Hand-poured luxury candle set featuring three signature scents: Midnight Jasmine, Coastal Driftwood, and Moroccan Amber. Made with natural soy wax and cotton wicks.",
        shortDescription: "Hand-poured luxury soy candle set with three signature scents.",
        price: 89.99,
        comparePrice: 119.99,
        discount: 25,
        category: "home-essentials",
        brand: "LuxeHome",
        images: [
            "https://images.unsplash.com/photo-1602028915047-37269d1a73f7?w=800&q=80"
        ],
        thumbnail: "https://images.unsplash.com/photo-1602028915047-37269d1a73f7?w=400&q=80",
        colors: [],
        sizes: [],
        specifications: [
            {
                key: "Wax",
                value: "100% Natural Soy"
            },
            {
                key: "Burn Time",
                value: "45 hours per candle"
            },
            {
                key: "Set Contents",
                value: "3 x 8oz candles"
            }
        ],
        stock: 100,
        sold: 789,
        rating: 4.8,
        numReviews: 234,
        reviews: [],
        featured: false,
        trending: true,
        tags: [
            "candle",
            "home",
            "luxury",
            "gift"
        ],
        sku: "LXH-SC-007"
    },
    {
        _id: "8",
        name: "Designer Sunglasses",
        slug: "designer-sunglasses",
        description: "Handcrafted acetate frames with premium polarized lenses offering 100% UV protection. Titanium temple tips and spring hinges for all-day comfort.",
        shortDescription: "Handcrafted acetate sunglasses with polarized lenses.",
        price: 249.99,
        comparePrice: 299.99,
        discount: 17,
        category: "accessories",
        brand: "LuxeVision",
        images: [
            "https://images.unsplash.com/photo-1572635196237-14b3f281503f?w=800&q=80"
        ],
        thumbnail: "https://images.unsplash.com/photo-1572635196237-14b3f281503f?w=400&q=80",
        colors: [
            {
                name: "Tortoise",
                hex: "#8B4513"
            },
            {
                name: "Black",
                hex: "#1a1a1a"
            },
            {
                name: "Crystal",
                hex: "#e0e0e0"
            }
        ],
        sizes: [],
        specifications: [
            {
                key: "Frame",
                value: "Premium Acetate"
            },
            {
                key: "Lenses",
                value: "Polarized CR-39"
            },
            {
                key: "UV Protection",
                value: "100% UVA/UVB"
            },
            {
                key: "Hinges",
                value: "Titanium Spring"
            }
        ],
        stock: 80,
        sold: 456,
        rating: 4.7,
        numReviews: 178,
        reviews: [],
        featured: true,
        trending: false,
        tags: [
            "sunglasses",
            "fashion",
            "premium",
            "polarized"
        ],
        sku: "LXV-SG-008"
    },
    {
        _id: "9",
        name: "Mechanical Keyboard Elite",
        slug: "mechanical-keyboard-elite",
        description: "Premium mechanical keyboard with CNC aluminum body, hot-swappable switches, per-key RGB, gasket-mount design, and Bluetooth/USB-C connectivity. A typing experience like no other.",
        shortDescription: "CNC aluminum mechanical keyboard with hot-swap and RGB.",
        price: 199.99,
        comparePrice: 259.99,
        discount: 23,
        category: "electronics",
        brand: "LuxeType",
        images: [
            "https://images.unsplash.com/photo-1595225476474-87563907a212?w=800&q=80"
        ],
        thumbnail: "https://images.unsplash.com/photo-1595225476474-87563907a212?w=400&q=80",
        colors: [
            {
                name: "Gunmetal",
                hex: "#2C3539"
            },
            {
                name: "Silver",
                hex: "#C0C0C0"
            }
        ],
        sizes: [],
        specifications: [
            {
                key: "Layout",
                value: "75% (84 keys)"
            },
            {
                key: "Mount",
                value: "Gasket"
            },
            {
                key: "Switches",
                value: "Hot-swappable (5-pin)"
            },
            {
                key: "Body",
                value: "CNC Aluminum"
            },
            {
                key: "Connectivity",
                value: "Bluetooth 5.1 / USB-C"
            }
        ],
        stock: 60,
        sold: 923,
        rating: 4.8,
        numReviews: 312,
        reviews: [],
        featured: false,
        trending: true,
        tags: [
            "keyboard",
            "mechanical",
            "premium",
            "rgb"
        ],
        sku: "LXT-KB-009"
    },
    {
        _id: "10",
        name: "Merino Wool Sweater",
        slug: "merino-wool-sweater",
        description: "Ultra-fine New Zealand Merino wool sweater. Naturally temperature-regulating and incredibly soft. A wardrobe essential that pairs with everything.",
        shortDescription: "Ultra-fine Merino wool sweater, naturally temperature-regulating.",
        price: 189.99,
        comparePrice: 229.99,
        discount: 17,
        category: "fashion",
        brand: "LuxeKnit",
        images: [
            "https://images.unsplash.com/photo-1434389677669-e08b4cda3b8a?w=800&q=80"
        ],
        thumbnail: "https://images.unsplash.com/photo-1434389677669-e08b4cda3b8a?w=400&q=80",
        colors: [
            {
                name: "Oatmeal",
                hex: "#D2B48C"
            },
            {
                name: "Charcoal",
                hex: "#36454F"
            },
            {
                name: "Navy",
                hex: "#000080"
            },
            {
                name: "Forest",
                hex: "#228B22"
            }
        ],
        sizes: [
            "XS",
            "S",
            "M",
            "L",
            "XL"
        ],
        specifications: [
            {
                key: "Material",
                value: "100% Merino Wool (18.5 micron)"
            },
            {
                key: "Weight",
                value: "280g"
            },
            {
                key: "Care",
                value: "Machine Washable (Cold)"
            },
            {
                key: "Origin",
                value: "New Zealand Merino"
            }
        ],
        stock: 120,
        sold: 678,
        rating: 4.6,
        numReviews: 189,
        reviews: [],
        featured: false,
        trending: false,
        tags: [
            "merino",
            "wool",
            "sweater",
            "fashion"
        ],
        sku: "LXK-MS-010"
    },
    {
        _id: "11",
        name: "Smart Home Speaker",
        slug: "smart-home-speaker",
        description: "Room-filling 360° sound meets smart home control. Features custom acoustic architecture, multi-room support, and voice assistant integration with a beautiful woven fabric design.",
        shortDescription: "360° smart speaker with premium acoustics and voice control.",
        price: 299.99,
        comparePrice: 349.99,
        discount: 14,
        category: "electronics",
        brand: "LuxeSound",
        images: [
            "https://images.unsplash.com/photo-1589003077984-894e133dabab?w=800&q=80"
        ],
        thumbnail: "https://images.unsplash.com/photo-1589003077984-894e133dabab?w=400&q=80",
        colors: [
            {
                name: "Charcoal",
                hex: "#36454F"
            },
            {
                name: "Sand",
                hex: "#C2B280"
            }
        ],
        sizes: [],
        specifications: [
            {
                key: "Audio",
                value: "360° Omnidirectional"
            },
            {
                key: "Drivers",
                value: "4x tweeters + 1x subwoofer"
            },
            {
                key: "Connectivity",
                value: "Wi-Fi 6, Bluetooth 5.2, AirPlay 2"
            },
            {
                key: "Voice",
                value: "Alexa & Google Assistant"
            }
        ],
        stock: 90,
        sold: 567,
        rating: 4.7,
        numReviews: 234,
        reviews: [],
        featured: true,
        trending: true,
        tags: [
            "speaker",
            "smart-home",
            "audio",
            "premium"
        ],
        sku: "LXS-HS-011"
    },
    {
        _id: "12",
        name: "Linen Throw Blanket",
        slug: "linen-throw-blanket",
        description: "Luxurious stonewashed French linen throw. Gets softer with every wash. The perfect addition to your sofa or bed for a touch of effortless elegance.",
        shortDescription: "Stonewashed French linen throw that gets softer over time.",
        price: 149.99,
        comparePrice: 189.99,
        discount: 21,
        category: "home-essentials",
        brand: "LuxeHome",
        images: [
            "https://images.unsplash.com/photo-1555041469-a586c61ea9bc?w=800&q=80"
        ],
        thumbnail: "https://images.unsplash.com/photo-1555041469-a586c61ea9bc?w=400&q=80",
        colors: [
            {
                name: "Natural",
                hex: "#E8DCC8"
            },
            {
                name: "Sage",
                hex: "#9DC183"
            },
            {
                name: "Blush",
                hex: "#DE5D83"
            }
        ],
        sizes: [
            "140x200cm",
            "180x220cm"
        ],
        specifications: [
            {
                key: "Material",
                value: "100% French Linen"
            },
            {
                key: "Finish",
                value: "Stonewashed"
            },
            {
                key: "Care",
                value: "Machine Washable"
            },
            {
                key: "Origin",
                value: "Made in France"
            }
        ],
        stock: 65,
        sold: 432,
        rating: 4.8,
        numReviews: 156,
        reviews: [],
        featured: false,
        trending: false,
        tags: [
            "linen",
            "throw",
            "home",
            "luxury"
        ],
        sku: "LXH-TB-012"
    }
];
const categories = [
    {
        name: "Electronics",
        slug: "electronics",
        image: "https://images.unsplash.com/photo-1468495244123-6c6c332eeece?w=600&q=80",
        count: 4,
        description: "Premium audio, smart devices & more"
    },
    {
        name: "Fashion",
        slug: "fashion",
        image: "https://images.unsplash.com/photo-1441984904996-e0b6ba687e04?w=600&q=80",
        count: 2,
        description: "Luxury apparel & designer wear"
    },
    {
        name: "Accessories",
        slug: "accessories",
        image: "https://images.unsplash.com/photo-1523170335258-f5ed11844a49?w=600&q=80",
        count: 2,
        description: "Premium bags, eyewear & jewelry"
    },
    {
        name: "Home Essentials",
        slug: "home-essentials",
        image: "https://images.unsplash.com/photo-1616486338812-3dadae4b4ace?w=600&q=80",
        count: 2,
        description: "Luxury home décor & living"
    },
    {
        name: "Gadgets",
        slug: "gadgets",
        image: "https://images.unsplash.com/photo-1519389950473-47ba0277781c?w=600&q=80",
        count: 2,
        description: "Smart tech & innovative devices"
    }
];
const testimonials = [
    {
        name: "Jessica Williams",
        role: "Interior Designer",
        avatar: "https://images.unsplash.com/photo-1494790108755-2616b612b786?w=100&q=80",
        rating: 5,
        text: "LuxeMart has completely transformed my shopping experience. The quality of every product is exceptional, and the customer service is unmatched. A true luxury shopping destination."
    },
    {
        name: "Marcus Chen",
        role: "Tech Entrepreneur",
        avatar: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=100&q=80",
        rating: 5,
        text: "From the packaging to the product itself, everything about LuxeMart screams premium. The Pro Wireless Headphones exceeded all my expectations."
    },
    {
        name: "Emily Rodriguez",
        role: "Fashion Blogger",
        avatar: "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=100&q=80",
        rating: 5,
        text: "Finally, an online store that understands luxury. The cashmere overcoat is the finest piece in my collection. Will be a lifelong customer."
    },
    {
        name: "James Patterson",
        role: "Creative Director",
        avatar: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=100&q=80",
        rating: 4,
        text: "The attention to detail is remarkable. Every item feels like it was hand-picked. The smart home speaker has elevated my workspace."
    }
];
}),
"[project]/Downloads/web Application/luxemart/src/lib/utils.ts [app-ssr] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "calculateRating",
    ()=>calculateRating,
    "cn",
    ()=>cn,
    "formatDate",
    ()=>formatDate,
    "formatPrice",
    ()=>formatPrice,
    "generateSlug",
    ()=>generateSlug,
    "getDiscountedPrice",
    ()=>getDiscountedPrice,
    "truncateText",
    ()=>truncateText
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$web__Application$2f$luxemart$2f$node_modules$2f$clsx$2f$dist$2f$clsx$2e$mjs__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/Downloads/web Application/luxemart/node_modules/clsx/dist/clsx.mjs [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$web__Application$2f$luxemart$2f$node_modules$2f$tailwind$2d$merge$2f$dist$2f$bundle$2d$mjs$2e$mjs__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/Downloads/web Application/luxemart/node_modules/tailwind-merge/dist/bundle-mjs.mjs [app-ssr] (ecmascript)");
;
;
function cn(...inputs) {
    return (0, __TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$web__Application$2f$luxemart$2f$node_modules$2f$tailwind$2d$merge$2f$dist$2f$bundle$2d$mjs$2e$mjs__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["twMerge"])((0, __TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$web__Application$2f$luxemart$2f$node_modules$2f$clsx$2f$dist$2f$clsx$2e$mjs__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["clsx"])(inputs));
}
function formatPrice(price) {
    return new Intl.NumberFormat("en-US", {
        style: "currency",
        currency: "USD"
    }).format(price);
}
function formatDate(date) {
    return new Intl.DateTimeFormat("en-US", {
        year: "numeric",
        month: "long",
        day: "numeric"
    }).format(new Date(date));
}
function truncateText(text, maxLength) {
    if (text.length <= maxLength) return text;
    return text.substring(0, maxLength) + "...";
}
function generateSlug(text) {
    return text.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/(^-|-$)/g, "");
}
function getDiscountedPrice(price, discount) {
    return price - price * (discount / 100);
}
function calculateRating(reviews) {
    if (reviews.length === 0) return 0;
    const sum = reviews.reduce((acc, r)=>acc + r.rating, 0);
    return Math.round(sum / reviews.length * 10) / 10;
}
}),
"[project]/Downloads/web Application/luxemart/src/app/products/page.tsx [app-ssr] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "default",
    ()=>ProductsPage
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$web__Application$2f$luxemart$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/Downloads/web Application/luxemart/node_modules/next/dist/server/route-modules/app-page/vendored/ssr/react-jsx-dev-runtime.js [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$web__Application$2f$luxemart$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/Downloads/web Application/luxemart/node_modules/next/dist/server/route-modules/app-page/vendored/ssr/react.js [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$web__Application$2f$luxemart$2f$node_modules$2f$framer$2d$motion$2f$dist$2f$es$2f$render$2f$components$2f$motion$2f$proxy$2e$mjs__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/Downloads/web Application/luxemart/node_modules/framer-motion/dist/es/render/components/motion/proxy.mjs [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$web__Application$2f$luxemart$2f$node_modules$2f$next$2f$image$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/Downloads/web Application/luxemart/node_modules/next/image.js [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$web__Application$2f$luxemart$2f$node_modules$2f$next$2f$dist$2f$client$2f$app$2d$dir$2f$link$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/Downloads/web Application/luxemart/node_modules/next/dist/client/app-dir/link.js [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$web__Application$2f$luxemart$2f$node_modules$2f$next$2f$navigation$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/Downloads/web Application/luxemart/node_modules/next/navigation.js [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$web__Application$2f$luxemart$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$heart$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__Heart$3e$__ = __turbopack_context__.i("[project]/Downloads/web Application/luxemart/node_modules/lucide-react/dist/esm/icons/heart.js [app-ssr] (ecmascript) <export default as Heart>");
var __TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$web__Application$2f$luxemart$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$shopping$2d$bag$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__ShoppingBag$3e$__ = __turbopack_context__.i("[project]/Downloads/web Application/luxemart/node_modules/lucide-react/dist/esm/icons/shopping-bag.js [app-ssr] (ecmascript) <export default as ShoppingBag>");
var __TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$web__Application$2f$luxemart$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$star$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__Star$3e$__ = __turbopack_context__.i("[project]/Downloads/web Application/luxemart/node_modules/lucide-react/dist/esm/icons/star.js [app-ssr] (ecmascript) <export default as Star>");
var __TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$web__Application$2f$luxemart$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$eye$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__Eye$3e$__ = __turbopack_context__.i("[project]/Downloads/web Application/luxemart/node_modules/lucide-react/dist/esm/icons/eye.js [app-ssr] (ecmascript) <export default as Eye>");
var __TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$web__Application$2f$luxemart$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$sliders$2d$horizontal$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__SlidersHorizontal$3e$__ = __turbopack_context__.i("[project]/Downloads/web Application/luxemart/node_modules/lucide-react/dist/esm/icons/sliders-horizontal.js [app-ssr] (ecmascript) <export default as SlidersHorizontal>");
var __TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$web__Application$2f$luxemart$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$grid$2d$3x3$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__Grid3X3$3e$__ = __turbopack_context__.i("[project]/Downloads/web Application/luxemart/node_modules/lucide-react/dist/esm/icons/grid-3x3.js [app-ssr] (ecmascript) <export default as Grid3X3>");
var __TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$web__Application$2f$luxemart$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$layout$2d$list$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__LayoutList$3e$__ = __turbopack_context__.i("[project]/Downloads/web Application/luxemart/node_modules/lucide-react/dist/esm/icons/layout-list.js [app-ssr] (ecmascript) <export default as LayoutList>");
var __TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$web__Application$2f$luxemart$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$x$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__X$3e$__ = __turbopack_context__.i("[project]/Downloads/web Application/luxemart/node_modules/lucide-react/dist/esm/icons/x.js [app-ssr] (ecmascript) <export default as X>");
var __TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$web__Application$2f$luxemart$2f$src$2f$data$2f$products$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/Downloads/web Application/luxemart/src/data/products.ts [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$web__Application$2f$luxemart$2f$src$2f$store$2f$cartStore$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/Downloads/web Application/luxemart/src/store/cartStore.ts [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$web__Application$2f$luxemart$2f$src$2f$lib$2f$utils$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/Downloads/web Application/luxemart/src/lib/utils.ts [app-ssr] (ecmascript)");
"use client";
;
;
;
;
;
;
;
;
;
;
function ProductsPage() {
    const searchParams = (0, __TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$web__Application$2f$luxemart$2f$node_modules$2f$next$2f$navigation$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useSearchParams"])();
    const categoryParam = searchParams.get("category");
    const searchParam = searchParams.get("search");
    const [selectedCategory, setSelectedCategory] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$web__Application$2f$luxemart$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useState"])(categoryParam || "all");
    const [sortBy, setSortBy] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$web__Application$2f$luxemart$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useState"])("popular");
    const [priceRange, setPriceRange] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$web__Application$2f$luxemart$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useState"])([
        0,
        1000
    ]);
    const [showFilters, setShowFilters] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$web__Application$2f$luxemart$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useState"])(false);
    const [viewMode, setViewMode] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$web__Application$2f$luxemart$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useState"])("grid");
    const addItem = (0, __TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$web__Application$2f$luxemart$2f$src$2f$store$2f$cartStore$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useCartStore"])((s)=>s.addItem);
    const toggleWishlist = (0, __TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$web__Application$2f$luxemart$2f$src$2f$store$2f$cartStore$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useCartStore"])((s)=>s.toggleWishlist);
    const wishlist = (0, __TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$web__Application$2f$luxemart$2f$src$2f$store$2f$cartStore$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useCartStore"])((s)=>s.wishlist);
    const allCategories = [
        "all",
        ...new Set(__TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$web__Application$2f$luxemart$2f$src$2f$data$2f$products$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["products"].map((p)=>p.category))
    ];
    const filtered = (0, __TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$web__Application$2f$luxemart$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useMemo"])(()=>{
        let result = [
            ...__TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$web__Application$2f$luxemart$2f$src$2f$data$2f$products$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["products"]
        ];
        if (searchParam) {
            const q = searchParam.toLowerCase();
            result = result.filter((p)=>p.name.toLowerCase().includes(q) || p.description.toLowerCase().includes(q) || p.tags.some((t)=>t.includes(q)));
        }
        if (selectedCategory !== "all") {
            result = result.filter((p)=>p.category === selectedCategory);
        }
        result = result.filter((p)=>p.price >= priceRange[0] && p.price <= priceRange[1]);
        switch(sortBy){
            case "price-low":
                result.sort((a, b)=>a.price - b.price);
                break;
            case "price-high":
                result.sort((a, b)=>b.price - a.price);
                break;
            case "rating":
                result.sort((a, b)=>b.rating - a.rating);
                break;
            case "popular":
                result.sort((a, b)=>b.sold - a.sold);
                break;
            default:
                break;
        }
        return result;
    }, [
        selectedCategory,
        sortBy,
        priceRange,
        searchParam
    ]);
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$web__Application$2f$luxemart$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
        className: "min-h-screen pt-24",
        style: {
            background: "var(--bg-primary)"
        },
        children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$web__Application$2f$luxemart$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
            className: "container-custom py-8",
            children: [
                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$web__Application$2f$luxemart$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$web__Application$2f$luxemart$2f$node_modules$2f$framer$2d$motion$2f$dist$2f$es$2f$render$2f$components$2f$motion$2f$proxy$2e$mjs__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["motion"].div, {
                    initial: {
                        opacity: 0,
                        y: 20
                    },
                    animate: {
                        opacity: 1,
                        y: 0
                    },
                    transition: {
                        duration: 0.6
                    },
                    className: "mb-8",
                    children: [
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$web__Application$2f$luxemart$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("h1", {
                            className: "text-3xl md:text-5xl font-bold",
                            style: {
                                fontFamily: "var(--font-display)",
                                color: "var(--text-primary)"
                            },
                            children: searchParam ? `Results for "${searchParam}"` : "All Products"
                        }, void 0, false, {
                            fileName: "[project]/Downloads/web Application/luxemart/src/app/products/page.tsx",
                            lineNumber: 92,
                            columnNumber: 21
                        }, this),
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$web__Application$2f$luxemart$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                            className: "text-base mt-2",
                            style: {
                                color: "var(--text-secondary)"
                            },
                            children: [
                                filtered.length,
                                " products found"
                            ]
                        }, void 0, true, {
                            fileName: "[project]/Downloads/web Application/luxemart/src/app/products/page.tsx",
                            lineNumber: 98,
                            columnNumber: 21
                        }, this)
                    ]
                }, void 0, true, {
                    fileName: "[project]/Downloads/web Application/luxemart/src/app/products/page.tsx",
                    lineNumber: 86,
                    columnNumber: 17
                }, this),
                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$web__Application$2f$luxemart$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                    className: "flex flex-wrap items-center justify-between gap-4 pb-6 mb-8",
                    style: {
                        borderBottom: "1px solid var(--border-color)"
                    },
                    children: [
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$web__Application$2f$luxemart$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                            className: "flex items-center gap-3",
                            children: [
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$web__Application$2f$luxemart$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                                    onClick: ()=>setShowFilters(!showFilters),
                                    className: "flex items-center gap-2 px-4 py-2.5 rounded-xl text-sm font-medium transition-colors",
                                    style: {
                                        background: "var(--bg-glass)",
                                        border: "1px solid var(--border-color)",
                                        color: "var(--text-secondary)"
                                    },
                                    children: [
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$web__Application$2f$luxemart$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$web__Application$2f$luxemart$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$sliders$2d$horizontal$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__SlidersHorizontal$3e$__["SlidersHorizontal"], {
                                            size: 16
                                        }, void 0, false, {
                                            fileName: "[project]/Downloads/web Application/luxemart/src/app/products/page.tsx",
                                            lineNumber: 118,
                                            columnNumber: 29
                                        }, this),
                                        "Filters"
                                    ]
                                }, void 0, true, {
                                    fileName: "[project]/Downloads/web Application/luxemart/src/app/products/page.tsx",
                                    lineNumber: 109,
                                    columnNumber: 25
                                }, this),
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$web__Application$2f$luxemart$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                    className: "hidden md:flex gap-2",
                                    children: allCategories.map((cat)=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$web__Application$2f$luxemart$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                                            onClick: ()=>setSelectedCategory(cat),
                                            className: "px-4 py-2 rounded-full text-xs font-medium capitalize transition-all",
                                            style: {
                                                background: selectedCategory === cat ? "var(--gradient-accent)" : "var(--bg-glass)",
                                                color: selectedCategory === cat ? "#fff" : "var(--text-secondary)",
                                                border: `1px solid ${selectedCategory === cat ? "transparent" : "var(--border-color)"}`
                                            },
                                            children: cat === "all" ? "All" : cat.replace("-", " ")
                                        }, cat, false, {
                                            fileName: "[project]/Downloads/web Application/luxemart/src/app/products/page.tsx",
                                            lineNumber: 125,
                                            columnNumber: 33
                                        }, this))
                                }, void 0, false, {
                                    fileName: "[project]/Downloads/web Application/luxemart/src/app/products/page.tsx",
                                    lineNumber: 123,
                                    columnNumber: 25
                                }, this)
                            ]
                        }, void 0, true, {
                            fileName: "[project]/Downloads/web Application/luxemart/src/app/products/page.tsx",
                            lineNumber: 108,
                            columnNumber: 21
                        }, this),
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$web__Application$2f$luxemart$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                            className: "flex items-center gap-3",
                            children: [
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$web__Application$2f$luxemart$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("select", {
                                    value: sortBy,
                                    onChange: (e)=>setSortBy(e.target.value),
                                    className: "px-4 py-2.5 rounded-xl text-sm outline-none cursor-pointer",
                                    style: {
                                        background: "var(--bg-glass)",
                                        border: "1px solid var(--border-color)",
                                        color: "var(--text-secondary)"
                                    },
                                    children: [
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$web__Application$2f$luxemart$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("option", {
                                            value: "popular",
                                            children: "Most Popular"
                                        }, void 0, false, {
                                            fileName: "[project]/Downloads/web Application/luxemart/src/app/products/page.tsx",
                                            lineNumber: 153,
                                            columnNumber: 29
                                        }, this),
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$web__Application$2f$luxemart$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("option", {
                                            value: "newest",
                                            children: "Newest"
                                        }, void 0, false, {
                                            fileName: "[project]/Downloads/web Application/luxemart/src/app/products/page.tsx",
                                            lineNumber: 154,
                                            columnNumber: 29
                                        }, this),
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$web__Application$2f$luxemart$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("option", {
                                            value: "price-low",
                                            children: "Price: Low → High"
                                        }, void 0, false, {
                                            fileName: "[project]/Downloads/web Application/luxemart/src/app/products/page.tsx",
                                            lineNumber: 155,
                                            columnNumber: 29
                                        }, this),
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$web__Application$2f$luxemart$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("option", {
                                            value: "price-high",
                                            children: "Price: High → Low"
                                        }, void 0, false, {
                                            fileName: "[project]/Downloads/web Application/luxemart/src/app/products/page.tsx",
                                            lineNumber: 156,
                                            columnNumber: 29
                                        }, this),
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$web__Application$2f$luxemart$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("option", {
                                            value: "rating",
                                            children: "Highest Rated"
                                        }, void 0, false, {
                                            fileName: "[project]/Downloads/web Application/luxemart/src/app/products/page.tsx",
                                            lineNumber: 157,
                                            columnNumber: 29
                                        }, this)
                                    ]
                                }, void 0, true, {
                                    fileName: "[project]/Downloads/web Application/luxemart/src/app/products/page.tsx",
                                    lineNumber: 143,
                                    columnNumber: 25
                                }, this),
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$web__Application$2f$luxemart$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                    className: "hidden md:flex rounded-xl overflow-hidden",
                                    style: {
                                        border: "1px solid var(--border-color)"
                                    },
                                    children: [
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$web__Application$2f$luxemart$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                                            onClick: ()=>setViewMode("grid"),
                                            className: "p-2.5 transition-colors",
                                            style: {
                                                background: viewMode === "grid" ? "var(--bg-glass-strong)" : "transparent",
                                                color: "var(--text-secondary)"
                                            },
                                            children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$web__Application$2f$luxemart$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$web__Application$2f$luxemart$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$grid$2d$3x3$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__Grid3X3$3e$__["Grid3X3"], {
                                                size: 18
                                            }, void 0, false, {
                                                fileName: "[project]/Downloads/web Application/luxemart/src/app/products/page.tsx",
                                                lineNumber: 170,
                                                columnNumber: 33
                                            }, this)
                                        }, void 0, false, {
                                            fileName: "[project]/Downloads/web Application/luxemart/src/app/products/page.tsx",
                                            lineNumber: 162,
                                            columnNumber: 29
                                        }, this),
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$web__Application$2f$luxemart$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                                            onClick: ()=>setViewMode("list"),
                                            className: "p-2.5 transition-colors",
                                            style: {
                                                background: viewMode === "list" ? "var(--bg-glass-strong)" : "transparent",
                                                color: "var(--text-secondary)"
                                            },
                                            children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$web__Application$2f$luxemart$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$web__Application$2f$luxemart$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$layout$2d$list$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__LayoutList$3e$__["LayoutList"], {
                                                size: 18
                                            }, void 0, false, {
                                                fileName: "[project]/Downloads/web Application/luxemart/src/app/products/page.tsx",
                                                lineNumber: 180,
                                                columnNumber: 33
                                            }, this)
                                        }, void 0, false, {
                                            fileName: "[project]/Downloads/web Application/luxemart/src/app/products/page.tsx",
                                            lineNumber: 172,
                                            columnNumber: 29
                                        }, this)
                                    ]
                                }, void 0, true, {
                                    fileName: "[project]/Downloads/web Application/luxemart/src/app/products/page.tsx",
                                    lineNumber: 161,
                                    columnNumber: 25
                                }, this)
                            ]
                        }, void 0, true, {
                            fileName: "[project]/Downloads/web Application/luxemart/src/app/products/page.tsx",
                            lineNumber: 141,
                            columnNumber: 21
                        }, this)
                    ]
                }, void 0, true, {
                    fileName: "[project]/Downloads/web Application/luxemart/src/app/products/page.tsx",
                    lineNumber: 104,
                    columnNumber: 17
                }, this),
                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$web__Application$2f$luxemart$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                    className: "flex gap-8",
                    children: [
                        showFilters && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$web__Application$2f$luxemart$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$web__Application$2f$luxemart$2f$node_modules$2f$framer$2d$motion$2f$dist$2f$es$2f$render$2f$components$2f$motion$2f$proxy$2e$mjs__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["motion"].aside, {
                            initial: {
                                opacity: 0,
                                x: -20
                            },
                            animate: {
                                opacity: 1,
                                x: 0
                            },
                            className: "w-64 shrink-0 hidden md:block",
                            children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$web__Application$2f$luxemart$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                className: "premium-card p-6 sticky top-24",
                                children: [
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$web__Application$2f$luxemart$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                        className: "flex items-center justify-between mb-6",
                                        children: [
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$web__Application$2f$luxemart$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("h3", {
                                                className: "font-semibold",
                                                style: {
                                                    color: "var(--text-primary)"
                                                },
                                                children: "Filters"
                                            }, void 0, false, {
                                                fileName: "[project]/Downloads/web Application/luxemart/src/app/products/page.tsx",
                                                lineNumber: 196,
                                                columnNumber: 37
                                            }, this),
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$web__Application$2f$luxemart$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                                                onClick: ()=>setShowFilters(false),
                                                children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$web__Application$2f$luxemart$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$web__Application$2f$luxemart$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$x$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__X$3e$__["X"], {
                                                    size: 18,
                                                    style: {
                                                        color: "var(--text-tertiary)"
                                                    }
                                                }, void 0, false, {
                                                    fileName: "[project]/Downloads/web Application/luxemart/src/app/products/page.tsx",
                                                    lineNumber: 200,
                                                    columnNumber: 41
                                                }, this)
                                            }, void 0, false, {
                                                fileName: "[project]/Downloads/web Application/luxemart/src/app/products/page.tsx",
                                                lineNumber: 199,
                                                columnNumber: 37
                                            }, this)
                                        ]
                                    }, void 0, true, {
                                        fileName: "[project]/Downloads/web Application/luxemart/src/app/products/page.tsx",
                                        lineNumber: 195,
                                        columnNumber: 33
                                    }, this),
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$web__Application$2f$luxemart$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                        className: "mb-6",
                                        children: [
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$web__Application$2f$luxemart$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("h4", {
                                                className: "text-sm font-semibold mb-3",
                                                style: {
                                                    color: "var(--text-primary)"
                                                },
                                                children: "Category"
                                            }, void 0, false, {
                                                fileName: "[project]/Downloads/web Application/luxemart/src/app/products/page.tsx",
                                                lineNumber: 206,
                                                columnNumber: 37
                                            }, this),
                                            allCategories.map((cat)=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$web__Application$2f$luxemart$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                                                    onClick: ()=>setSelectedCategory(cat),
                                                    className: "block w-full text-left px-3 py-2 rounded-lg text-sm capitalize transition-colors mb-1",
                                                    style: {
                                                        background: selectedCategory === cat ? "var(--bg-card-hover)" : "transparent",
                                                        color: selectedCategory === cat ? "var(--text-primary)" : "var(--text-secondary)"
                                                    },
                                                    children: cat === "all" ? "All Categories" : cat.replace("-", " ")
                                                }, cat, false, {
                                                    fileName: "[project]/Downloads/web Application/luxemart/src/app/products/page.tsx",
                                                    lineNumber: 210,
                                                    columnNumber: 41
                                                }, this))
                                        ]
                                    }, void 0, true, {
                                        fileName: "[project]/Downloads/web Application/luxemart/src/app/products/page.tsx",
                                        lineNumber: 205,
                                        columnNumber: 33
                                    }, this),
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$web__Application$2f$luxemart$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                        children: [
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$web__Application$2f$luxemart$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("h4", {
                                                className: "text-sm font-semibold mb-3",
                                                style: {
                                                    color: "var(--text-primary)"
                                                },
                                                children: "Price Range"
                                            }, void 0, false, {
                                                fileName: "[project]/Downloads/web Application/luxemart/src/app/products/page.tsx",
                                                lineNumber: 226,
                                                columnNumber: 37
                                            }, this),
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$web__Application$2f$luxemart$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                className: "flex gap-3",
                                                children: [
                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$web__Application$2f$luxemart$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("input", {
                                                        type: "number",
                                                        placeholder: "Min",
                                                        value: priceRange[0] || "",
                                                        onChange: (e)=>setPriceRange([
                                                                Number(e.target.value) || 0,
                                                                priceRange[1]
                                                            ]),
                                                        className: "w-full px-3 py-2 rounded-lg text-sm outline-none",
                                                        style: {
                                                            background: "var(--bg-tertiary)",
                                                            color: "var(--text-primary)",
                                                            border: "1px solid var(--border-color)"
                                                        }
                                                    }, void 0, false, {
                                                        fileName: "[project]/Downloads/web Application/luxemart/src/app/products/page.tsx",
                                                        lineNumber: 230,
                                                        columnNumber: 41
                                                    }, this),
                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$web__Application$2f$luxemart$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("input", {
                                                        type: "number",
                                                        placeholder: "Max",
                                                        value: priceRange[1] || "",
                                                        onChange: (e)=>setPriceRange([
                                                                priceRange[0],
                                                                Number(e.target.value) || 1000
                                                            ]),
                                                        className: "w-full px-3 py-2 rounded-lg text-sm outline-none",
                                                        style: {
                                                            background: "var(--bg-tertiary)",
                                                            color: "var(--text-primary)",
                                                            border: "1px solid var(--border-color)"
                                                        }
                                                    }, void 0, false, {
                                                        fileName: "[project]/Downloads/web Application/luxemart/src/app/products/page.tsx",
                                                        lineNumber: 244,
                                                        columnNumber: 41
                                                    }, this)
                                                ]
                                            }, void 0, true, {
                                                fileName: "[project]/Downloads/web Application/luxemart/src/app/products/page.tsx",
                                                lineNumber: 229,
                                                columnNumber: 37
                                            }, this)
                                        ]
                                    }, void 0, true, {
                                        fileName: "[project]/Downloads/web Application/luxemart/src/app/products/page.tsx",
                                        lineNumber: 225,
                                        columnNumber: 33
                                    }, this)
                                ]
                            }, void 0, true, {
                                fileName: "[project]/Downloads/web Application/luxemart/src/app/products/page.tsx",
                                lineNumber: 194,
                                columnNumber: 29
                            }, this)
                        }, void 0, false, {
                            fileName: "[project]/Downloads/web Application/luxemart/src/app/products/page.tsx",
                            lineNumber: 189,
                            columnNumber: 25
                        }, this),
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$web__Application$2f$luxemart$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                            className: "flex-1",
                            children: [
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$web__Application$2f$luxemart$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                    className: viewMode === "grid" ? "grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6" : "flex flex-col gap-4",
                                    children: filtered.map((product, i)=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$web__Application$2f$luxemart$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$web__Application$2f$luxemart$2f$node_modules$2f$framer$2d$motion$2f$dist$2f$es$2f$render$2f$components$2f$motion$2f$proxy$2e$mjs__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["motion"].div, {
                                            initial: {
                                                opacity: 0,
                                                y: 20
                                            },
                                            animate: {
                                                opacity: 1,
                                                y: 0
                                            },
                                            transition: {
                                                duration: 0.3,
                                                delay: i * 0.03
                                            },
                                            layout: true,
                                            children: viewMode === "grid" ? /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$web__Application$2f$luxemart$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                className: "group premium-card overflow-hidden",
                                                children: [
                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$web__Application$2f$luxemart$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                        className: "relative aspect-square overflow-hidden",
                                                        children: [
                                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$web__Application$2f$luxemart$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$web__Application$2f$luxemart$2f$node_modules$2f$next$2f$image$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["default"], {
                                                                src: product.thumbnail,
                                                                alt: product.name,
                                                                fill: true,
                                                                className: "object-cover transition-transform duration-700 group-hover:scale-110",
                                                                sizes: "(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
                                                            }, void 0, false, {
                                                                fileName: "[project]/Downloads/web Application/luxemart/src/app/products/page.tsx",
                                                                lineNumber: 284,
                                                                columnNumber: 49
                                                            }, this),
                                                            product.discount > 0 && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$web__Application$2f$luxemart$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                                className: "absolute top-3 left-3 px-3 py-1 rounded-full text-xs font-bold text-white bg-[var(--color-error)]",
                                                                children: [
                                                                    "-",
                                                                    product.discount,
                                                                    "%"
                                                                ]
                                                            }, void 0, true, {
                                                                fileName: "[project]/Downloads/web Application/luxemart/src/app/products/page.tsx",
                                                                lineNumber: 292,
                                                                columnNumber: 53
                                                            }, this),
                                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$web__Application$2f$luxemart$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                                className: "absolute inset-0 flex items-center justify-center gap-3 opacity-0 group-hover:opacity-100 transition-opacity duration-300 bg-black/30",
                                                                children: [
                                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$web__Application$2f$luxemart$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$web__Application$2f$luxemart$2f$node_modules$2f$framer$2d$motion$2f$dist$2f$es$2f$render$2f$components$2f$motion$2f$proxy$2e$mjs__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["motion"].button, {
                                                                        whileHover: {
                                                                            scale: 1.1
                                                                        },
                                                                        whileTap: {
                                                                            scale: 0.95
                                                                        },
                                                                        onClick: ()=>addItem({
                                                                                id: product._id,
                                                                                name: product.name,
                                                                                price: product.price,
                                                                                image: product.thumbnail,
                                                                                quantity: 1,
                                                                                stock: product.stock
                                                                            }),
                                                                        className: "w-11 h-11 rounded-full bg-white text-gray-900 flex items-center justify-center shadow-lg",
                                                                        children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$web__Application$2f$luxemart$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$web__Application$2f$luxemart$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$shopping$2d$bag$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__ShoppingBag$3e$__["ShoppingBag"], {
                                                                            size: 18
                                                                        }, void 0, false, {
                                                                            fileName: "[project]/Downloads/web Application/luxemart/src/app/products/page.tsx",
                                                                            lineNumber: 312,
                                                                            columnNumber: 57
                                                                        }, this)
                                                                    }, void 0, false, {
                                                                        fileName: "[project]/Downloads/web Application/luxemart/src/app/products/page.tsx",
                                                                        lineNumber: 297,
                                                                        columnNumber: 53
                                                                    }, this),
                                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$web__Application$2f$luxemart$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$web__Application$2f$luxemart$2f$node_modules$2f$framer$2d$motion$2f$dist$2f$es$2f$render$2f$components$2f$motion$2f$proxy$2e$mjs__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["motion"].button, {
                                                                        whileHover: {
                                                                            scale: 1.1
                                                                        },
                                                                        whileTap: {
                                                                            scale: 0.95
                                                                        },
                                                                        onClick: ()=>toggleWishlist(product._id),
                                                                        className: "w-11 h-11 rounded-full bg-white text-gray-900 flex items-center justify-center shadow-lg",
                                                                        children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$web__Application$2f$luxemart$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$web__Application$2f$luxemart$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$heart$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__Heart$3e$__["Heart"], {
                                                                            size: 18,
                                                                            fill: wishlist.includes(product._id) ? "#ef4444" : "none",
                                                                            stroke: wishlist.includes(product._id) ? "#ef4444" : "currentColor"
                                                                        }, void 0, false, {
                                                                            fileName: "[project]/Downloads/web Application/luxemart/src/app/products/page.tsx",
                                                                            lineNumber: 320,
                                                                            columnNumber: 57
                                                                        }, this)
                                                                    }, void 0, false, {
                                                                        fileName: "[project]/Downloads/web Application/luxemart/src/app/products/page.tsx",
                                                                        lineNumber: 314,
                                                                        columnNumber: 53
                                                                    }, this),
                                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$web__Application$2f$luxemart$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$web__Application$2f$luxemart$2f$node_modules$2f$next$2f$dist$2f$client$2f$app$2d$dir$2f$link$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["default"], {
                                                                        href: `/products/${product.slug}`,
                                                                        children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$web__Application$2f$luxemart$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$web__Application$2f$luxemart$2f$node_modules$2f$framer$2d$motion$2f$dist$2f$es$2f$render$2f$components$2f$motion$2f$proxy$2e$mjs__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["motion"].div, {
                                                                            whileHover: {
                                                                                scale: 1.1
                                                                            },
                                                                            className: "w-11 h-11 rounded-full bg-white text-gray-900 flex items-center justify-center shadow-lg",
                                                                            children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$web__Application$2f$luxemart$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$web__Application$2f$luxemart$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$eye$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__Eye$3e$__["Eye"], {
                                                                                size: 18
                                                                            }, void 0, false, {
                                                                                fileName: "[project]/Downloads/web Application/luxemart/src/app/products/page.tsx",
                                                                                lineNumber: 331,
                                                                                columnNumber: 61
                                                                            }, this)
                                                                        }, void 0, false, {
                                                                            fileName: "[project]/Downloads/web Application/luxemart/src/app/products/page.tsx",
                                                                            lineNumber: 327,
                                                                            columnNumber: 57
                                                                        }, this)
                                                                    }, void 0, false, {
                                                                        fileName: "[project]/Downloads/web Application/luxemart/src/app/products/page.tsx",
                                                                        lineNumber: 326,
                                                                        columnNumber: 53
                                                                    }, this)
                                                                ]
                                                            }, void 0, true, {
                                                                fileName: "[project]/Downloads/web Application/luxemart/src/app/products/page.tsx",
                                                                lineNumber: 296,
                                                                columnNumber: 49
                                                            }, this)
                                                        ]
                                                    }, void 0, true, {
                                                        fileName: "[project]/Downloads/web Application/luxemart/src/app/products/page.tsx",
                                                        lineNumber: 283,
                                                        columnNumber: 45
                                                    }, this),
                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$web__Application$2f$luxemart$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                        className: "p-5",
                                                        children: [
                                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$web__Application$2f$luxemart$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                                                className: "text-xs font-medium uppercase tracking-wider mb-1",
                                                                style: {
                                                                    color: "var(--text-tertiary)"
                                                                },
                                                                children: product.brand
                                                            }, void 0, false, {
                                                                fileName: "[project]/Downloads/web Application/luxemart/src/app/products/page.tsx",
                                                                lineNumber: 337,
                                                                columnNumber: 49
                                                            }, this),
                                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$web__Application$2f$luxemart$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$web__Application$2f$luxemart$2f$node_modules$2f$next$2f$dist$2f$client$2f$app$2d$dir$2f$link$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["default"], {
                                                                href: `/products/${product.slug}`,
                                                                children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$web__Application$2f$luxemart$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("h3", {
                                                                    className: "font-semibold text-base mb-2 line-clamp-1 hover:underline",
                                                                    style: {
                                                                        color: "var(--text-primary)"
                                                                    },
                                                                    children: product.name
                                                                }, void 0, false, {
                                                                    fileName: "[project]/Downloads/web Application/luxemart/src/app/products/page.tsx",
                                                                    lineNumber: 341,
                                                                    columnNumber: 53
                                                                }, this)
                                                            }, void 0, false, {
                                                                fileName: "[project]/Downloads/web Application/luxemart/src/app/products/page.tsx",
                                                                lineNumber: 340,
                                                                columnNumber: 49
                                                            }, this),
                                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$web__Application$2f$luxemart$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                                className: "flex items-center gap-1.5 mb-3",
                                                                children: [
                                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$web__Application$2f$luxemart$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                                        className: "flex gap-0.5",
                                                                        children: Array.from({
                                                                            length: 5
                                                                        }).map((_, j)=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$web__Application$2f$luxemart$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$web__Application$2f$luxemart$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$star$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__Star$3e$__["Star"], {
                                                                                size: 13,
                                                                                fill: j < Math.round(product.rating) ? "#f59e0b" : "none",
                                                                                stroke: j < Math.round(product.rating) ? "#f59e0b" : "var(--text-tertiary)"
                                                                            }, j, false, {
                                                                                fileName: "[project]/Downloads/web Application/luxemart/src/app/products/page.tsx",
                                                                                lineNumber: 348,
                                                                                columnNumber: 61
                                                                            }, this))
                                                                    }, void 0, false, {
                                                                        fileName: "[project]/Downloads/web Application/luxemart/src/app/products/page.tsx",
                                                                        lineNumber: 346,
                                                                        columnNumber: 53
                                                                    }, this),
                                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$web__Application$2f$luxemart$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                                        className: "text-xs",
                                                                        style: {
                                                                            color: "var(--text-tertiary)"
                                                                        },
                                                                        children: [
                                                                            "(",
                                                                            product.numReviews,
                                                                            ")"
                                                                        ]
                                                                    }, void 0, true, {
                                                                        fileName: "[project]/Downloads/web Application/luxemart/src/app/products/page.tsx",
                                                                        lineNumber: 351,
                                                                        columnNumber: 53
                                                                    }, this)
                                                                ]
                                                            }, void 0, true, {
                                                                fileName: "[project]/Downloads/web Application/luxemart/src/app/products/page.tsx",
                                                                lineNumber: 345,
                                                                columnNumber: 49
                                                            }, this),
                                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$web__Application$2f$luxemart$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                                className: "flex items-center gap-2",
                                                                children: [
                                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$web__Application$2f$luxemart$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                                        className: "text-lg font-bold",
                                                                        style: {
                                                                            color: "var(--text-primary)"
                                                                        },
                                                                        children: (0, __TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$web__Application$2f$luxemart$2f$src$2f$lib$2f$utils$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["formatPrice"])(product.price)
                                                                    }, void 0, false, {
                                                                        fileName: "[project]/Downloads/web Application/luxemart/src/app/products/page.tsx",
                                                                        lineNumber: 354,
                                                                        columnNumber: 53
                                                                    }, this),
                                                                    product.comparePrice && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$web__Application$2f$luxemart$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                                        className: "text-sm line-through",
                                                                        style: {
                                                                            color: "var(--text-tertiary)"
                                                                        },
                                                                        children: (0, __TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$web__Application$2f$luxemart$2f$src$2f$lib$2f$utils$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["formatPrice"])(product.comparePrice)
                                                                    }, void 0, false, {
                                                                        fileName: "[project]/Downloads/web Application/luxemart/src/app/products/page.tsx",
                                                                        lineNumber: 355,
                                                                        columnNumber: 78
                                                                    }, this)
                                                                ]
                                                            }, void 0, true, {
                                                                fileName: "[project]/Downloads/web Application/luxemart/src/app/products/page.tsx",
                                                                lineNumber: 353,
                                                                columnNumber: 49
                                                            }, this)
                                                        ]
                                                    }, void 0, true, {
                                                        fileName: "[project]/Downloads/web Application/luxemart/src/app/products/page.tsx",
                                                        lineNumber: 336,
                                                        columnNumber: 45
                                                    }, this)
                                                ]
                                            }, void 0, true, {
                                                fileName: "[project]/Downloads/web Application/luxemart/src/app/products/page.tsx",
                                                lineNumber: 282,
                                                columnNumber: 41
                                            }, this) : /* List View */ /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$web__Application$2f$luxemart$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                className: "premium-card flex overflow-hidden",
                                                children: [
                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$web__Application$2f$luxemart$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                        className: "relative w-48 h-48 shrink-0 overflow-hidden",
                                                        children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$web__Application$2f$luxemart$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$web__Application$2f$luxemart$2f$node_modules$2f$next$2f$image$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["default"], {
                                                            src: product.thumbnail,
                                                            alt: product.name,
                                                            fill: true,
                                                            className: "object-cover"
                                                        }, void 0, false, {
                                                            fileName: "[project]/Downloads/web Application/luxemart/src/app/products/page.tsx",
                                                            lineNumber: 363,
                                                            columnNumber: 49
                                                        }, this)
                                                    }, void 0, false, {
                                                        fileName: "[project]/Downloads/web Application/luxemart/src/app/products/page.tsx",
                                                        lineNumber: 362,
                                                        columnNumber: 45
                                                    }, this),
                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$web__Application$2f$luxemart$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                        className: "flex-1 p-6",
                                                        children: [
                                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$web__Application$2f$luxemart$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                                                className: "text-xs uppercase tracking-wider mb-1",
                                                                style: {
                                                                    color: "var(--text-tertiary)"
                                                                },
                                                                children: product.brand
                                                            }, void 0, false, {
                                                                fileName: "[project]/Downloads/web Application/luxemart/src/app/products/page.tsx",
                                                                lineNumber: 366,
                                                                columnNumber: 49
                                                            }, this),
                                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$web__Application$2f$luxemart$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$web__Application$2f$luxemart$2f$node_modules$2f$next$2f$dist$2f$client$2f$app$2d$dir$2f$link$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["default"], {
                                                                href: `/products/${product.slug}`,
                                                                children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$web__Application$2f$luxemart$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("h3", {
                                                                    className: "font-semibold text-lg mb-2 hover:underline",
                                                                    style: {
                                                                        color: "var(--text-primary)"
                                                                    },
                                                                    children: product.name
                                                                }, void 0, false, {
                                                                    fileName: "[project]/Downloads/web Application/luxemart/src/app/products/page.tsx",
                                                                    lineNumber: 368,
                                                                    columnNumber: 53
                                                                }, this)
                                                            }, void 0, false, {
                                                                fileName: "[project]/Downloads/web Application/luxemart/src/app/products/page.tsx",
                                                                lineNumber: 367,
                                                                columnNumber: 49
                                                            }, this),
                                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$web__Application$2f$luxemart$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                                                className: "text-sm mb-3 line-clamp-2",
                                                                style: {
                                                                    color: "var(--text-secondary)"
                                                                },
                                                                children: product.shortDescription
                                                            }, void 0, false, {
                                                                fileName: "[project]/Downloads/web Application/luxemart/src/app/products/page.tsx",
                                                                lineNumber: 370,
                                                                columnNumber: 49
                                                            }, this),
                                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$web__Application$2f$luxemart$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                                className: "flex items-center gap-4",
                                                                children: [
                                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$web__Application$2f$luxemart$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                                        className: "text-xl font-bold",
                                                                        style: {
                                                                            color: "var(--text-primary)"
                                                                        },
                                                                        children: (0, __TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$web__Application$2f$luxemart$2f$src$2f$lib$2f$utils$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["formatPrice"])(product.price)
                                                                    }, void 0, false, {
                                                                        fileName: "[project]/Downloads/web Application/luxemart/src/app/products/page.tsx",
                                                                        lineNumber: 372,
                                                                        columnNumber: 53
                                                                    }, this),
                                                                    product.comparePrice && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$web__Application$2f$luxemart$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                                        className: "text-sm line-through",
                                                                        style: {
                                                                            color: "var(--text-tertiary)"
                                                                        },
                                                                        children: (0, __TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$web__Application$2f$luxemart$2f$src$2f$lib$2f$utils$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["formatPrice"])(product.comparePrice)
                                                                    }, void 0, false, {
                                                                        fileName: "[project]/Downloads/web Application/luxemart/src/app/products/page.tsx",
                                                                        lineNumber: 373,
                                                                        columnNumber: 78
                                                                    }, this),
                                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$web__Application$2f$luxemart$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                                                                        onClick: ()=>addItem({
                                                                                id: product._id,
                                                                                name: product.name,
                                                                                price: product.price,
                                                                                image: product.thumbnail,
                                                                                quantity: 1,
                                                                                stock: product.stock
                                                                            }),
                                                                        className: "btn-primary text-sm px-6 py-2 ml-auto",
                                                                        children: "Add to Cart"
                                                                    }, void 0, false, {
                                                                        fileName: "[project]/Downloads/web Application/luxemart/src/app/products/page.tsx",
                                                                        lineNumber: 374,
                                                                        columnNumber: 53
                                                                    }, this)
                                                                ]
                                                            }, void 0, true, {
                                                                fileName: "[project]/Downloads/web Application/luxemart/src/app/products/page.tsx",
                                                                lineNumber: 371,
                                                                columnNumber: 49
                                                            }, this)
                                                        ]
                                                    }, void 0, true, {
                                                        fileName: "[project]/Downloads/web Application/luxemart/src/app/products/page.tsx",
                                                        lineNumber: 365,
                                                        columnNumber: 45
                                                    }, this)
                                                ]
                                            }, void 0, true, {
                                                fileName: "[project]/Downloads/web Application/luxemart/src/app/products/page.tsx",
                                                lineNumber: 361,
                                                columnNumber: 41
                                            }, this)
                                        }, product._id, false, {
                                            fileName: "[project]/Downloads/web Application/luxemart/src/app/products/page.tsx",
                                            lineNumber: 274,
                                            columnNumber: 33
                                        }, this))
                                }, void 0, false, {
                                    fileName: "[project]/Downloads/web Application/luxemart/src/app/products/page.tsx",
                                    lineNumber: 266,
                                    columnNumber: 25
                                }, this),
                                filtered.length === 0 && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$web__Application$2f$luxemart$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                    className: "text-center py-20",
                                    children: [
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$web__Application$2f$luxemart$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                            className: "text-xl font-semibold mb-2",
                                            style: {
                                                color: "var(--text-primary)"
                                            },
                                            children: "No products found"
                                        }, void 0, false, {
                                            fileName: "[project]/Downloads/web Application/luxemart/src/app/products/page.tsx",
                                            lineNumber: 390,
                                            columnNumber: 33
                                        }, this),
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$web__Application$2f$luxemart$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                            style: {
                                                color: "var(--text-secondary)"
                                            },
                                            children: "Try adjusting your filters or search term."
                                        }, void 0, false, {
                                            fileName: "[project]/Downloads/web Application/luxemart/src/app/products/page.tsx",
                                            lineNumber: 391,
                                            columnNumber: 33
                                        }, this)
                                    ]
                                }, void 0, true, {
                                    fileName: "[project]/Downloads/web Application/luxemart/src/app/products/page.tsx",
                                    lineNumber: 389,
                                    columnNumber: 29
                                }, this)
                            ]
                        }, void 0, true, {
                            fileName: "[project]/Downloads/web Application/luxemart/src/app/products/page.tsx",
                            lineNumber: 265,
                            columnNumber: 21
                        }, this)
                    ]
                }, void 0, true, {
                    fileName: "[project]/Downloads/web Application/luxemart/src/app/products/page.tsx",
                    lineNumber: 186,
                    columnNumber: 17
                }, this)
            ]
        }, void 0, true, {
            fileName: "[project]/Downloads/web Application/luxemart/src/app/products/page.tsx",
            lineNumber: 84,
            columnNumber: 13
        }, this)
    }, void 0, false, {
        fileName: "[project]/Downloads/web Application/luxemart/src/app/products/page.tsx",
        lineNumber: 83,
        columnNumber: 9
    }, this);
}
}),
];

//# sourceMappingURL=Downloads_web%20Application_luxemart_src_0a93f2cd._.js.map