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
"[project]/Downloads/web Application/luxemart/src/app/admin/page.tsx [app-ssr] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "default",
    ()=>AdminPage
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$web__Application$2f$luxemart$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/Downloads/web Application/luxemart/node_modules/next/dist/server/route-modules/app-page/vendored/ssr/react-jsx-dev-runtime.js [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$web__Application$2f$luxemart$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/Downloads/web Application/luxemart/node_modules/next/dist/server/route-modules/app-page/vendored/ssr/react.js [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$web__Application$2f$luxemart$2f$node_modules$2f$framer$2d$motion$2f$dist$2f$es$2f$render$2f$components$2f$motion$2f$proxy$2e$mjs__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/Downloads/web Application/luxemart/node_modules/framer-motion/dist/es/render/components/motion/proxy.mjs [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$web__Application$2f$luxemart$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$layout$2d$dashboard$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__LayoutDashboard$3e$__ = __turbopack_context__.i("[project]/Downloads/web Application/luxemart/node_modules/lucide-react/dist/esm/icons/layout-dashboard.js [app-ssr] (ecmascript) <export default as LayoutDashboard>");
var __TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$web__Application$2f$luxemart$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$package$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__Package$3e$__ = __turbopack_context__.i("[project]/Downloads/web Application/luxemart/node_modules/lucide-react/dist/esm/icons/package.js [app-ssr] (ecmascript) <export default as Package>");
var __TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$web__Application$2f$luxemart$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$shopping$2d$cart$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__ShoppingCart$3e$__ = __turbopack_context__.i("[project]/Downloads/web Application/luxemart/node_modules/lucide-react/dist/esm/icons/shopping-cart.js [app-ssr] (ecmascript) <export default as ShoppingCart>");
var __TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$web__Application$2f$luxemart$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$users$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__Users$3e$__ = __turbopack_context__.i("[project]/Downloads/web Application/luxemart/node_modules/lucide-react/dist/esm/icons/users.js [app-ssr] (ecmascript) <export default as Users>");
var __TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$web__Application$2f$luxemart$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$chart$2d$column$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__BarChart3$3e$__ = __turbopack_context__.i("[project]/Downloads/web Application/luxemart/node_modules/lucide-react/dist/esm/icons/chart-column.js [app-ssr] (ecmascript) <export default as BarChart3>");
var __TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$web__Application$2f$luxemart$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$settings$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__Settings$3e$__ = __turbopack_context__.i("[project]/Downloads/web Application/luxemart/node_modules/lucide-react/dist/esm/icons/settings.js [app-ssr] (ecmascript) <export default as Settings>");
var __TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$web__Application$2f$luxemart$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$plus$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__Plus$3e$__ = __turbopack_context__.i("[project]/Downloads/web Application/luxemart/node_modules/lucide-react/dist/esm/icons/plus.js [app-ssr] (ecmascript) <export default as Plus>");
var __TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$web__Application$2f$luxemart$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$search$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__Search$3e$__ = __turbopack_context__.i("[project]/Downloads/web Application/luxemart/node_modules/lucide-react/dist/esm/icons/search.js [app-ssr] (ecmascript) <export default as Search>");
var __TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$web__Application$2f$luxemart$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$eye$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__Eye$3e$__ = __turbopack_context__.i("[project]/Downloads/web Application/luxemart/node_modules/lucide-react/dist/esm/icons/eye.js [app-ssr] (ecmascript) <export default as Eye>");
var __TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$web__Application$2f$luxemart$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$square$2d$pen$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__Edit$3e$__ = __turbopack_context__.i("[project]/Downloads/web Application/luxemart/node_modules/lucide-react/dist/esm/icons/square-pen.js [app-ssr] (ecmascript) <export default as Edit>");
var __TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$web__Application$2f$luxemart$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$trash$2d$2$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__Trash2$3e$__ = __turbopack_context__.i("[project]/Downloads/web Application/luxemart/node_modules/lucide-react/dist/esm/icons/trash-2.js [app-ssr] (ecmascript) <export default as Trash2>");
var __TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$web__Application$2f$luxemart$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$trending$2d$up$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__TrendingUp$3e$__ = __turbopack_context__.i("[project]/Downloads/web Application/luxemart/node_modules/lucide-react/dist/esm/icons/trending-up.js [app-ssr] (ecmascript) <export default as TrendingUp>");
var __TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$web__Application$2f$luxemart$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$dollar$2d$sign$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__DollarSign$3e$__ = __turbopack_context__.i("[project]/Downloads/web Application/luxemart/node_modules/lucide-react/dist/esm/icons/dollar-sign.js [app-ssr] (ecmascript) <export default as DollarSign>");
var __TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$web__Application$2f$luxemart$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$arrow$2d$up$2d$right$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__ArrowUpRight$3e$__ = __turbopack_context__.i("[project]/Downloads/web Application/luxemart/node_modules/lucide-react/dist/esm/icons/arrow-up-right.js [app-ssr] (ecmascript) <export default as ArrowUpRight>");
var __TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$web__Application$2f$luxemart$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$arrow$2d$down$2d$right$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__ArrowDownRight$3e$__ = __turbopack_context__.i("[project]/Downloads/web Application/luxemart/node_modules/lucide-react/dist/esm/icons/arrow-down-right.js [app-ssr] (ecmascript) <export default as ArrowDownRight>");
var __TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$web__Application$2f$luxemart$2f$node_modules$2f$next$2f$image$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/Downloads/web Application/luxemart/node_modules/next/image.js [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$web__Application$2f$luxemart$2f$src$2f$data$2f$products$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/Downloads/web Application/luxemart/src/data/products.ts [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$web__Application$2f$luxemart$2f$src$2f$lib$2f$utils$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/Downloads/web Application/luxemart/src/lib/utils.ts [app-ssr] (ecmascript)");
"use client";
;
;
;
;
;
;
;
const stats = [
    {
        title: "Total Revenue",
        value: "$124,563.00",
        change: "+12.5%",
        up: true,
        icon: __TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$web__Application$2f$luxemart$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$dollar$2d$sign$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__DollarSign$3e$__["DollarSign"]
    },
    {
        title: "Total Orders",
        value: "1,245",
        change: "+8.2%",
        up: true,
        icon: __TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$web__Application$2f$luxemart$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$shopping$2d$cart$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__ShoppingCart$3e$__["ShoppingCart"]
    },
    {
        title: "Total Products",
        value: "156",
        change: "+3.1%",
        up: true,
        icon: __TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$web__Application$2f$luxemart$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$package$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__Package$3e$__["Package"]
    },
    {
        title: "Total Customers",
        value: "8,432",
        change: "-2.4%",
        up: false,
        icon: __TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$web__Application$2f$luxemart$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$users$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__Users$3e$__["Users"]
    }
];
const recentOrders = [
    {
        id: "LXM-28374651",
        customer: "John Smith",
        email: "john@email.com",
        amount: 449.98,
        status: "Delivered",
        date: "Mar 5, 2026"
    },
    {
        id: "LXM-19284756",
        customer: "Sarah Johnson",
        email: "sarah@email.com",
        amount: 599.99,
        status: "Shipped",
        date: "Mar 4, 2026"
    },
    {
        id: "LXM-47382916",
        customer: "Mike Davis",
        email: "mike@email.com",
        amount: 189.99,
        status: "Processing",
        date: "Mar 3, 2026"
    },
    {
        id: "LXM-56291847",
        customer: "Emily Brown",
        email: "emily@email.com",
        amount: 899.98,
        status: "Pending",
        date: "Mar 2, 2026"
    },
    {
        id: "LXM-73849261",
        customer: "Chris Wilson",
        email: "chris@email.com",
        amount: 339.99,
        status: "Delivered",
        date: "Mar 1, 2026"
    }
];
function AdminPage() {
    const [activeTab, setActiveTab] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$web__Application$2f$luxemart$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useState"])("dashboard");
    const [searchQuery, setSearchQuery] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$web__Application$2f$luxemart$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useState"])("");
    const sidebarItems = [
        {
            id: "dashboard",
            name: "Dashboard",
            icon: __TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$web__Application$2f$luxemart$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$layout$2d$dashboard$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__LayoutDashboard$3e$__["LayoutDashboard"]
        },
        {
            id: "products",
            name: "Products",
            icon: __TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$web__Application$2f$luxemart$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$package$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__Package$3e$__["Package"]
        },
        {
            id: "orders",
            name: "Orders",
            icon: __TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$web__Application$2f$luxemart$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$shopping$2d$cart$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__ShoppingCart$3e$__["ShoppingCart"]
        },
        {
            id: "customers",
            name: "Customers",
            icon: __TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$web__Application$2f$luxemart$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$users$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__Users$3e$__["Users"]
        },
        {
            id: "analytics",
            name: "Analytics",
            icon: __TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$web__Application$2f$luxemart$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$chart$2d$column$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__BarChart3$3e$__["BarChart3"]
        },
        {
            id: "settings",
            name: "Settings",
            icon: __TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$web__Application$2f$luxemart$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$settings$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__Settings$3e$__["Settings"]
        }
    ];
    const getStatusColor = (status)=>{
        switch(status){
            case "Delivered":
                return {
                    bg: "rgba(16,185,129,0.1)",
                    color: "var(--color-success)"
                };
            case "Shipped":
                return {
                    bg: "rgba(99,102,241,0.1)",
                    color: "var(--color-primary)"
                };
            case "Processing":
                return {
                    bg: "rgba(245,158,11,0.1)",
                    color: "var(--color-warning)"
                };
            case "Pending":
                return {
                    bg: "rgba(255,255,255,0.05)",
                    color: "var(--text-secondary)"
                };
            case "Cancelled":
                return {
                    bg: "rgba(239,68,68,0.1)",
                    color: "var(--color-error)"
                };
            default:
                return {
                    bg: "transparent",
                    color: "var(--text-secondary)"
                };
        }
    };
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$web__Application$2f$luxemart$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
        className: "min-h-screen pt-20",
        style: {
            background: "var(--bg-primary)"
        },
        children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$web__Application$2f$luxemart$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
            className: "flex",
            children: [
                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$web__Application$2f$luxemart$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("aside", {
                    className: "w-64 min-h-[calc(100vh-80px)] shrink-0 hidden lg:block p-4",
                    style: {
                        background: "var(--bg-secondary)",
                        borderRight: "1px solid var(--border-color)"
                    },
                    children: [
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$web__Application$2f$luxemart$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                            className: "mb-6 px-2",
                            children: [
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$web__Application$2f$luxemart$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("h2", {
                                    className: "text-lg font-bold",
                                    style: {
                                        color: "var(--text-primary)",
                                        fontFamily: "var(--font-display)"
                                    },
                                    children: "Admin Panel"
                                }, void 0, false, {
                                    fileName: "[project]/Downloads/web Application/luxemart/src/app/admin/page.tsx",
                                    lineNumber: 76,
                                    columnNumber: 25
                                }, this),
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$web__Application$2f$luxemart$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                    className: "text-xs mt-1",
                                    style: {
                                        color: "var(--text-tertiary)"
                                    },
                                    children: "Manage your store"
                                }, void 0, false, {
                                    fileName: "[project]/Downloads/web Application/luxemart/src/app/admin/page.tsx",
                                    lineNumber: 79,
                                    columnNumber: 25
                                }, this)
                            ]
                        }, void 0, true, {
                            fileName: "[project]/Downloads/web Application/luxemart/src/app/admin/page.tsx",
                            lineNumber: 75,
                            columnNumber: 21
                        }, this),
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$web__Application$2f$luxemart$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("nav", {
                            className: "space-y-1",
                            children: sidebarItems.map((item)=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$web__Application$2f$luxemart$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                                    onClick: ()=>setActiveTab(item.id),
                                    className: "w-full flex items-center gap-3 px-4 py-3 rounded-xl text-sm font-medium transition-all text-left",
                                    style: {
                                        background: activeTab === item.id ? "var(--gradient-accent)" : "transparent",
                                        color: activeTab === item.id ? "white" : "var(--text-secondary)"
                                    },
                                    children: [
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$web__Application$2f$luxemart$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(item.icon, {
                                            size: 18
                                        }, void 0, false, {
                                            fileName: "[project]/Downloads/web Application/luxemart/src/app/admin/page.tsx",
                                            lineNumber: 93,
                                            columnNumber: 33
                                        }, this),
                                        item.name
                                    ]
                                }, item.id, true, {
                                    fileName: "[project]/Downloads/web Application/luxemart/src/app/admin/page.tsx",
                                    lineNumber: 84,
                                    columnNumber: 29
                                }, this))
                        }, void 0, false, {
                            fileName: "[project]/Downloads/web Application/luxemart/src/app/admin/page.tsx",
                            lineNumber: 82,
                            columnNumber: 21
                        }, this)
                    ]
                }, void 0, true, {
                    fileName: "[project]/Downloads/web Application/luxemart/src/app/admin/page.tsx",
                    lineNumber: 71,
                    columnNumber: 17
                }, this),
                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$web__Application$2f$luxemart$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("main", {
                    className: "flex-1 p-6 md:p-8",
                    children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$web__Application$2f$luxemart$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$web__Application$2f$luxemart$2f$node_modules$2f$framer$2d$motion$2f$dist$2f$es$2f$render$2f$components$2f$motion$2f$proxy$2e$mjs__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["motion"].div, {
                        initial: {
                            opacity: 0,
                            y: 10
                        },
                        animate: {
                            opacity: 1,
                            y: 0
                        },
                        children: [
                            activeTab === "dashboard" && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$web__Application$2f$luxemart$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$web__Application$2f$luxemart$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["Fragment"], {
                                children: [
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$web__Application$2f$luxemart$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("h1", {
                                        className: "text-2xl font-bold mb-8",
                                        style: {
                                            fontFamily: "var(--font-display)",
                                            color: "var(--text-primary)"
                                        },
                                        children: "Dashboard Overview"
                                    }, void 0, false, {
                                        fileName: "[project]/Downloads/web Application/luxemart/src/app/admin/page.tsx",
                                        lineNumber: 106,
                                        columnNumber: 33
                                    }, this),
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$web__Application$2f$luxemart$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                        className: "grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-4 mb-8",
                                        children: stats.map((stat, i)=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$web__Application$2f$luxemart$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$web__Application$2f$luxemart$2f$node_modules$2f$framer$2d$motion$2f$dist$2f$es$2f$render$2f$components$2f$motion$2f$proxy$2e$mjs__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["motion"].div, {
                                                initial: {
                                                    opacity: 0,
                                                    y: 20
                                                },
                                                animate: {
                                                    opacity: 1,
                                                    y: 0
                                                },
                                                transition: {
                                                    delay: i * 0.1
                                                },
                                                className: "premium-card p-6",
                                                children: [
                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$web__Application$2f$luxemart$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                        className: "flex items-center justify-between mb-4",
                                                        children: [
                                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$web__Application$2f$luxemart$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                                className: "w-12 h-12 rounded-xl flex items-center justify-center",
                                                                style: {
                                                                    background: "var(--bg-glass)",
                                                                    border: "1px solid var(--border-color)"
                                                                },
                                                                children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$web__Application$2f$luxemart$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(stat.icon, {
                                                                    size: 22,
                                                                    style: {
                                                                        color: "var(--color-primary)"
                                                                    }
                                                                }, void 0, false, {
                                                                    fileName: "[project]/Downloads/web Application/luxemart/src/app/admin/page.tsx",
                                                                    lineNumber: 122,
                                                                    columnNumber: 53
                                                                }, this)
                                                            }, void 0, false, {
                                                                fileName: "[project]/Downloads/web Application/luxemart/src/app/admin/page.tsx",
                                                                lineNumber: 121,
                                                                columnNumber: 49
                                                            }, this),
                                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$web__Application$2f$luxemart$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                                className: "flex items-center gap-1 text-sm font-medium",
                                                                style: {
                                                                    color: stat.up ? "var(--color-success)" : "var(--color-error)"
                                                                },
                                                                children: [
                                                                    stat.up ? /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$web__Application$2f$luxemart$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$web__Application$2f$luxemart$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$arrow$2d$up$2d$right$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__ArrowUpRight$3e$__["ArrowUpRight"], {
                                                                        size: 16
                                                                    }, void 0, false, {
                                                                        fileName: "[project]/Downloads/web Application/luxemart/src/app/admin/page.tsx",
                                                                        lineNumber: 128,
                                                                        columnNumber: 64
                                                                    }, this) : /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$web__Application$2f$luxemart$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$web__Application$2f$luxemart$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$arrow$2d$down$2d$right$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__ArrowDownRight$3e$__["ArrowDownRight"], {
                                                                        size: 16
                                                                    }, void 0, false, {
                                                                        fileName: "[project]/Downloads/web Application/luxemart/src/app/admin/page.tsx",
                                                                        lineNumber: 128,
                                                                        columnNumber: 93
                                                                    }, this),
                                                                    stat.change
                                                                ]
                                                            }, void 0, true, {
                                                                fileName: "[project]/Downloads/web Application/luxemart/src/app/admin/page.tsx",
                                                                lineNumber: 124,
                                                                columnNumber: 49
                                                            }, this)
                                                        ]
                                                    }, void 0, true, {
                                                        fileName: "[project]/Downloads/web Application/luxemart/src/app/admin/page.tsx",
                                                        lineNumber: 120,
                                                        columnNumber: 45
                                                    }, this),
                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$web__Application$2f$luxemart$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                                        className: "text-2xl font-bold mb-1",
                                                        style: {
                                                            color: "var(--text-primary)"
                                                        },
                                                        children: stat.value
                                                    }, void 0, false, {
                                                        fileName: "[project]/Downloads/web Application/luxemart/src/app/admin/page.tsx",
                                                        lineNumber: 132,
                                                        columnNumber: 45
                                                    }, this),
                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$web__Application$2f$luxemart$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                                        className: "text-sm",
                                                        style: {
                                                            color: "var(--text-tertiary)"
                                                        },
                                                        children: stat.title
                                                    }, void 0, false, {
                                                        fileName: "[project]/Downloads/web Application/luxemart/src/app/admin/page.tsx",
                                                        lineNumber: 133,
                                                        columnNumber: 45
                                                    }, this)
                                                ]
                                            }, stat.title, true, {
                                                fileName: "[project]/Downloads/web Application/luxemart/src/app/admin/page.tsx",
                                                lineNumber: 113,
                                                columnNumber: 41
                                            }, this))
                                    }, void 0, false, {
                                        fileName: "[project]/Downloads/web Application/luxemart/src/app/admin/page.tsx",
                                        lineNumber: 111,
                                        columnNumber: 33
                                    }, this),
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$web__Application$2f$luxemart$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                        className: "premium-card p-6 mb-8",
                                        children: [
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$web__Application$2f$luxemart$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("h3", {
                                                className: "text-lg font-bold mb-4",
                                                style: {
                                                    color: "var(--text-primary)"
                                                },
                                                children: "Sales Overview"
                                            }, void 0, false, {
                                                fileName: "[project]/Downloads/web Application/luxemart/src/app/admin/page.tsx",
                                                lineNumber: 140,
                                                columnNumber: 37
                                            }, this),
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$web__Application$2f$luxemart$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                className: "h-64 flex items-end justify-between gap-2 px-4",
                                                children: [
                                                    40,
                                                    65,
                                                    45,
                                                    80,
                                                    55,
                                                    90,
                                                    70,
                                                    85,
                                                    60,
                                                    95,
                                                    75,
                                                    88
                                                ].map((h, i)=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$web__Application$2f$luxemart$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$web__Application$2f$luxemart$2f$node_modules$2f$framer$2d$motion$2f$dist$2f$es$2f$render$2f$components$2f$motion$2f$proxy$2e$mjs__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["motion"].div, {
                                                        initial: {
                                                            height: 0
                                                        },
                                                        animate: {
                                                            height: `${h}%`
                                                        },
                                                        transition: {
                                                            delay: i * 0.05,
                                                            duration: 0.5
                                                        },
                                                        className: "flex-1 rounded-t-lg",
                                                        style: {
                                                            background: i === 9 ? "var(--gradient-accent)" : "var(--bg-card-hover)",
                                                            minWidth: "20px"
                                                        }
                                                    }, i, false, {
                                                        fileName: "[project]/Downloads/web Application/luxemart/src/app/admin/page.tsx",
                                                        lineNumber: 143,
                                                        columnNumber: 45
                                                    }, this))
                                            }, void 0, false, {
                                                fileName: "[project]/Downloads/web Application/luxemart/src/app/admin/page.tsx",
                                                lineNumber: 141,
                                                columnNumber: 37
                                            }, this),
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$web__Application$2f$luxemart$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                className: "flex justify-between mt-2 px-4",
                                                children: [
                                                    "Jan",
                                                    "Feb",
                                                    "Mar",
                                                    "Apr",
                                                    "May",
                                                    "Jun",
                                                    "Jul",
                                                    "Aug",
                                                    "Sep",
                                                    "Oct",
                                                    "Nov",
                                                    "Dec"
                                                ].map((m)=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$web__Application$2f$luxemart$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                        className: "text-xs",
                                                        style: {
                                                            color: "var(--text-tertiary)"
                                                        },
                                                        children: m
                                                    }, m, false, {
                                                        fileName: "[project]/Downloads/web Application/luxemart/src/app/admin/page.tsx",
                                                        lineNumber: 155,
                                                        columnNumber: 45
                                                    }, this))
                                            }, void 0, false, {
                                                fileName: "[project]/Downloads/web Application/luxemart/src/app/admin/page.tsx",
                                                lineNumber: 153,
                                                columnNumber: 37
                                            }, this)
                                        ]
                                    }, void 0, true, {
                                        fileName: "[project]/Downloads/web Application/luxemart/src/app/admin/page.tsx",
                                        lineNumber: 139,
                                        columnNumber: 33
                                    }, this),
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$web__Application$2f$luxemart$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                        className: "premium-card overflow-hidden",
                                        children: [
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$web__Application$2f$luxemart$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                className: "p-6 flex items-center justify-between",
                                                children: [
                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$web__Application$2f$luxemart$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("h3", {
                                                        className: "text-lg font-bold",
                                                        style: {
                                                            color: "var(--text-primary)"
                                                        },
                                                        children: "Recent Orders"
                                                    }, void 0, false, {
                                                        fileName: "[project]/Downloads/web Application/luxemart/src/app/admin/page.tsx",
                                                        lineNumber: 163,
                                                        columnNumber: 41
                                                    }, this),
                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$web__Application$2f$luxemart$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                                                        className: "text-sm font-medium",
                                                        style: {
                                                            color: "var(--color-primary)"
                                                        },
                                                        onClick: ()=>setActiveTab("orders"),
                                                        children: "View All"
                                                    }, void 0, false, {
                                                        fileName: "[project]/Downloads/web Application/luxemart/src/app/admin/page.tsx",
                                                        lineNumber: 164,
                                                        columnNumber: 41
                                                    }, this)
                                                ]
                                            }, void 0, true, {
                                                fileName: "[project]/Downloads/web Application/luxemart/src/app/admin/page.tsx",
                                                lineNumber: 162,
                                                columnNumber: 37
                                            }, this),
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$web__Application$2f$luxemart$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                className: "overflow-x-auto",
                                                children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$web__Application$2f$luxemart$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("table", {
                                                    className: "w-full",
                                                    children: [
                                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$web__Application$2f$luxemart$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("thead", {
                                                            children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$web__Application$2f$luxemart$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("tr", {
                                                                style: {
                                                                    borderBottom: "1px solid var(--border-color)"
                                                                },
                                                                children: [
                                                                    "Order ID",
                                                                    "Customer",
                                                                    "Amount",
                                                                    "Status",
                                                                    "Date"
                                                                ].map((h)=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$web__Application$2f$luxemart$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("th", {
                                                                        className: "text-left px-6 py-3 text-xs font-semibold uppercase tracking-wider",
                                                                        style: {
                                                                            color: "var(--text-tertiary)"
                                                                        },
                                                                        children: h
                                                                    }, h, false, {
                                                                        fileName: "[project]/Downloads/web Application/luxemart/src/app/admin/page.tsx",
                                                                        lineNumber: 173,
                                                                        columnNumber: 57
                                                                    }, this))
                                                            }, void 0, false, {
                                                                fileName: "[project]/Downloads/web Application/luxemart/src/app/admin/page.tsx",
                                                                lineNumber: 171,
                                                                columnNumber: 49
                                                            }, this)
                                                        }, void 0, false, {
                                                            fileName: "[project]/Downloads/web Application/luxemart/src/app/admin/page.tsx",
                                                            lineNumber: 170,
                                                            columnNumber: 45
                                                        }, this),
                                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$web__Application$2f$luxemart$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("tbody", {
                                                            children: recentOrders.slice(0, 5).map((order)=>{
                                                                const sc = getStatusColor(order.status);
                                                                return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$web__Application$2f$luxemart$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("tr", {
                                                                    style: {
                                                                        borderBottom: "1px solid var(--border-color)"
                                                                    },
                                                                    children: [
                                                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$web__Application$2f$luxemart$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("td", {
                                                                            className: "px-6 py-4 text-sm font-medium",
                                                                            style: {
                                                                                color: "var(--text-primary)"
                                                                            },
                                                                            children: order.id
                                                                        }, void 0, false, {
                                                                            fileName: "[project]/Downloads/web Application/luxemart/src/app/admin/page.tsx",
                                                                            lineNumber: 184,
                                                                            columnNumber: 61
                                                                        }, this),
                                                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$web__Application$2f$luxemart$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("td", {
                                                                            className: "px-6 py-4",
                                                                            children: [
                                                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$web__Application$2f$luxemart$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                                                                    className: "text-sm font-medium",
                                                                                    style: {
                                                                                        color: "var(--text-primary)"
                                                                                    },
                                                                                    children: order.customer
                                                                                }, void 0, false, {
                                                                                    fileName: "[project]/Downloads/web Application/luxemart/src/app/admin/page.tsx",
                                                                                    lineNumber: 186,
                                                                                    columnNumber: 65
                                                                                }, this),
                                                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$web__Application$2f$luxemart$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                                                                    className: "text-xs",
                                                                                    style: {
                                                                                        color: "var(--text-tertiary)"
                                                                                    },
                                                                                    children: order.email
                                                                                }, void 0, false, {
                                                                                    fileName: "[project]/Downloads/web Application/luxemart/src/app/admin/page.tsx",
                                                                                    lineNumber: 187,
                                                                                    columnNumber: 65
                                                                                }, this)
                                                                            ]
                                                                        }, void 0, true, {
                                                                            fileName: "[project]/Downloads/web Application/luxemart/src/app/admin/page.tsx",
                                                                            lineNumber: 185,
                                                                            columnNumber: 61
                                                                        }, this),
                                                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$web__Application$2f$luxemart$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("td", {
                                                                            className: "px-6 py-4 text-sm font-semibold",
                                                                            style: {
                                                                                color: "var(--text-primary)"
                                                                            },
                                                                            children: (0, __TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$web__Application$2f$luxemart$2f$src$2f$lib$2f$utils$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["formatPrice"])(order.amount)
                                                                        }, void 0, false, {
                                                                            fileName: "[project]/Downloads/web Application/luxemart/src/app/admin/page.tsx",
                                                                            lineNumber: 189,
                                                                            columnNumber: 61
                                                                        }, this),
                                                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$web__Application$2f$luxemart$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("td", {
                                                                            className: "px-6 py-4",
                                                                            children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$web__Application$2f$luxemart$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                                                className: "px-3 py-1 rounded-full text-xs font-medium",
                                                                                style: {
                                                                                    background: sc.bg,
                                                                                    color: sc.color
                                                                                },
                                                                                children: order.status
                                                                            }, void 0, false, {
                                                                                fileName: "[project]/Downloads/web Application/luxemart/src/app/admin/page.tsx",
                                                                                lineNumber: 191,
                                                                                columnNumber: 65
                                                                            }, this)
                                                                        }, void 0, false, {
                                                                            fileName: "[project]/Downloads/web Application/luxemart/src/app/admin/page.tsx",
                                                                            lineNumber: 190,
                                                                            columnNumber: 61
                                                                        }, this),
                                                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$web__Application$2f$luxemart$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("td", {
                                                                            className: "px-6 py-4 text-sm",
                                                                            style: {
                                                                                color: "var(--text-tertiary)"
                                                                            },
                                                                            children: order.date
                                                                        }, void 0, false, {
                                                                            fileName: "[project]/Downloads/web Application/luxemart/src/app/admin/page.tsx",
                                                                            lineNumber: 195,
                                                                            columnNumber: 61
                                                                        }, this)
                                                                    ]
                                                                }, order.id, true, {
                                                                    fileName: "[project]/Downloads/web Application/luxemart/src/app/admin/page.tsx",
                                                                    lineNumber: 183,
                                                                    columnNumber: 57
                                                                }, this);
                                                            })
                                                        }, void 0, false, {
                                                            fileName: "[project]/Downloads/web Application/luxemart/src/app/admin/page.tsx",
                                                            lineNumber: 179,
                                                            columnNumber: 45
                                                        }, this)
                                                    ]
                                                }, void 0, true, {
                                                    fileName: "[project]/Downloads/web Application/luxemart/src/app/admin/page.tsx",
                                                    lineNumber: 169,
                                                    columnNumber: 41
                                                }, this)
                                            }, void 0, false, {
                                                fileName: "[project]/Downloads/web Application/luxemart/src/app/admin/page.tsx",
                                                lineNumber: 168,
                                                columnNumber: 37
                                            }, this)
                                        ]
                                    }, void 0, true, {
                                        fileName: "[project]/Downloads/web Application/luxemart/src/app/admin/page.tsx",
                                        lineNumber: 161,
                                        columnNumber: 33
                                    }, this)
                                ]
                            }, void 0, true),
                            activeTab === "products" && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$web__Application$2f$luxemart$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$web__Application$2f$luxemart$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["Fragment"], {
                                children: [
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$web__Application$2f$luxemart$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                        className: "flex items-center justify-between mb-8",
                                        children: [
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$web__Application$2f$luxemart$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("h1", {
                                                className: "text-2xl font-bold",
                                                style: {
                                                    fontFamily: "var(--font-display)",
                                                    color: "var(--text-primary)"
                                                },
                                                children: "Products"
                                            }, void 0, false, {
                                                fileName: "[project]/Downloads/web Application/luxemart/src/app/admin/page.tsx",
                                                lineNumber: 210,
                                                columnNumber: 37
                                            }, this),
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$web__Application$2f$luxemart$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                                                className: "btn-primary flex items-center gap-2 text-sm",
                                                children: [
                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$web__Application$2f$luxemart$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$web__Application$2f$luxemart$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$plus$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__Plus$3e$__["Plus"], {
                                                        size: 16
                                                    }, void 0, false, {
                                                        fileName: "[project]/Downloads/web Application/luxemart/src/app/admin/page.tsx",
                                                        lineNumber: 212,
                                                        columnNumber: 41
                                                    }, this),
                                                    " Add Product"
                                                ]
                                            }, void 0, true, {
                                                fileName: "[project]/Downloads/web Application/luxemart/src/app/admin/page.tsx",
                                                lineNumber: 211,
                                                columnNumber: 37
                                            }, this)
                                        ]
                                    }, void 0, true, {
                                        fileName: "[project]/Downloads/web Application/luxemart/src/app/admin/page.tsx",
                                        lineNumber: 209,
                                        columnNumber: 33
                                    }, this),
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$web__Application$2f$luxemart$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                        className: "flex gap-4 mb-6",
                                        children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$web__Application$2f$luxemart$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                            className: "flex-1 flex items-center gap-2 px-4 py-2.5 rounded-xl",
                                            style: {
                                                background: "var(--bg-tertiary)",
                                                border: "1px solid var(--border-color)"
                                            },
                                            children: [
                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$web__Application$2f$luxemart$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$web__Application$2f$luxemart$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$search$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__Search$3e$__["Search"], {
                                                    size: 16,
                                                    style: {
                                                        color: "var(--text-tertiary)"
                                                    }
                                                }, void 0, false, {
                                                    fileName: "[project]/Downloads/web Application/luxemart/src/app/admin/page.tsx",
                                                    lineNumber: 219,
                                                    columnNumber: 41
                                                }, this),
                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$web__Application$2f$luxemart$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("input", {
                                                    type: "text",
                                                    value: searchQuery,
                                                    onChange: (e)=>setSearchQuery(e.target.value),
                                                    placeholder: "Search products...",
                                                    className: "flex-1 bg-transparent outline-none text-sm",
                                                    style: {
                                                        color: "var(--text-primary)"
                                                    }
                                                }, void 0, false, {
                                                    fileName: "[project]/Downloads/web Application/luxemart/src/app/admin/page.tsx",
                                                    lineNumber: 220,
                                                    columnNumber: 41
                                                }, this)
                                            ]
                                        }, void 0, true, {
                                            fileName: "[project]/Downloads/web Application/luxemart/src/app/admin/page.tsx",
                                            lineNumber: 218,
                                            columnNumber: 37
                                        }, this)
                                    }, void 0, false, {
                                        fileName: "[project]/Downloads/web Application/luxemart/src/app/admin/page.tsx",
                                        lineNumber: 217,
                                        columnNumber: 33
                                    }, this),
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$web__Application$2f$luxemart$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                        className: "premium-card overflow-hidden",
                                        children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$web__Application$2f$luxemart$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                            className: "overflow-x-auto",
                                            children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$web__Application$2f$luxemart$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("table", {
                                                className: "w-full",
                                                children: [
                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$web__Application$2f$luxemart$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("thead", {
                                                        children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$web__Application$2f$luxemart$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("tr", {
                                                            style: {
                                                                borderBottom: "1px solid var(--border-color)"
                                                            },
                                                            children: [
                                                                "Product",
                                                                "Category",
                                                                "Price",
                                                                "Stock",
                                                                "Sold",
                                                                "Rating",
                                                                "Actions"
                                                            ].map((h)=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$web__Application$2f$luxemart$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("th", {
                                                                    className: "text-left px-6 py-3 text-xs font-semibold uppercase tracking-wider",
                                                                    style: {
                                                                        color: "var(--text-tertiary)"
                                                                    },
                                                                    children: h
                                                                }, h, false, {
                                                                    fileName: "[project]/Downloads/web Application/luxemart/src/app/admin/page.tsx",
                                                                    lineNumber: 238,
                                                                    columnNumber: 57
                                                                }, this))
                                                        }, void 0, false, {
                                                            fileName: "[project]/Downloads/web Application/luxemart/src/app/admin/page.tsx",
                                                            lineNumber: 236,
                                                            columnNumber: 49
                                                        }, this)
                                                    }, void 0, false, {
                                                        fileName: "[project]/Downloads/web Application/luxemart/src/app/admin/page.tsx",
                                                        lineNumber: 235,
                                                        columnNumber: 45
                                                    }, this),
                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$web__Application$2f$luxemart$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("tbody", {
                                                        children: __TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$web__Application$2f$luxemart$2f$src$2f$data$2f$products$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["products"].filter((p)=>p.name.toLowerCase().includes(searchQuery.toLowerCase())).map((product)=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$web__Application$2f$luxemart$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("tr", {
                                                                style: {
                                                                    borderBottom: "1px solid var(--border-color)"
                                                                },
                                                                children: [
                                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$web__Application$2f$luxemart$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("td", {
                                                                        className: "px-6 py-4",
                                                                        children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$web__Application$2f$luxemart$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                                            className: "flex items-center gap-3",
                                                                            children: [
                                                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$web__Application$2f$luxemart$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                                                    className: "relative w-12 h-12 rounded-lg overflow-hidden shrink-0",
                                                                                    children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$web__Application$2f$luxemart$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$web__Application$2f$luxemart$2f$node_modules$2f$next$2f$image$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["default"], {
                                                                                        src: product.thumbnail,
                                                                                        alt: product.name,
                                                                                        fill: true,
                                                                                        className: "object-cover",
                                                                                        sizes: "48px"
                                                                                    }, void 0, false, {
                                                                                        fileName: "[project]/Downloads/web Application/luxemart/src/app/admin/page.tsx",
                                                                                        lineNumber: 252,
                                                                                        columnNumber: 73
                                                                                    }, this)
                                                                                }, void 0, false, {
                                                                                    fileName: "[project]/Downloads/web Application/luxemart/src/app/admin/page.tsx",
                                                                                    lineNumber: 251,
                                                                                    columnNumber: 69
                                                                                }, this),
                                                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$web__Application$2f$luxemart$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                                                    children: [
                                                                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$web__Application$2f$luxemart$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                                                                            className: "text-sm font-medium line-clamp-1",
                                                                                            style: {
                                                                                                color: "var(--text-primary)"
                                                                                            },
                                                                                            children: product.name
                                                                                        }, void 0, false, {
                                                                                            fileName: "[project]/Downloads/web Application/luxemart/src/app/admin/page.tsx",
                                                                                            lineNumber: 255,
                                                                                            columnNumber: 73
                                                                                        }, this),
                                                                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$web__Application$2f$luxemart$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                                                                            className: "text-xs",
                                                                                            style: {
                                                                                                color: "var(--text-tertiary)"
                                                                                            },
                                                                                            children: [
                                                                                                "SKU: ",
                                                                                                product.sku
                                                                                            ]
                                                                                        }, void 0, true, {
                                                                                            fileName: "[project]/Downloads/web Application/luxemart/src/app/admin/page.tsx",
                                                                                            lineNumber: 256,
                                                                                            columnNumber: 73
                                                                                        }, this)
                                                                                    ]
                                                                                }, void 0, true, {
                                                                                    fileName: "[project]/Downloads/web Application/luxemart/src/app/admin/page.tsx",
                                                                                    lineNumber: 254,
                                                                                    columnNumber: 69
                                                                                }, this)
                                                                            ]
                                                                        }, void 0, true, {
                                                                            fileName: "[project]/Downloads/web Application/luxemart/src/app/admin/page.tsx",
                                                                            lineNumber: 250,
                                                                            columnNumber: 65
                                                                        }, this)
                                                                    }, void 0, false, {
                                                                        fileName: "[project]/Downloads/web Application/luxemart/src/app/admin/page.tsx",
                                                                        lineNumber: 249,
                                                                        columnNumber: 61
                                                                    }, this),
                                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$web__Application$2f$luxemart$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("td", {
                                                                        className: "px-6 py-4 text-sm capitalize",
                                                                        style: {
                                                                            color: "var(--text-secondary)"
                                                                        },
                                                                        children: product.category.replace("-", " ")
                                                                    }, void 0, false, {
                                                                        fileName: "[project]/Downloads/web Application/luxemart/src/app/admin/page.tsx",
                                                                        lineNumber: 260,
                                                                        columnNumber: 61
                                                                    }, this),
                                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$web__Application$2f$luxemart$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("td", {
                                                                        className: "px-6 py-4 text-sm font-medium",
                                                                        style: {
                                                                            color: "var(--text-primary)"
                                                                        },
                                                                        children: (0, __TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$web__Application$2f$luxemart$2f$src$2f$lib$2f$utils$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["formatPrice"])(product.price)
                                                                    }, void 0, false, {
                                                                        fileName: "[project]/Downloads/web Application/luxemart/src/app/admin/page.tsx",
                                                                        lineNumber: 261,
                                                                        columnNumber: 61
                                                                    }, this),
                                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$web__Application$2f$luxemart$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("td", {
                                                                        className: "px-6 py-4 text-sm",
                                                                        style: {
                                                                            color: product.stock < 50 ? "var(--color-warning)" : "var(--text-secondary)"
                                                                        },
                                                                        children: product.stock
                                                                    }, void 0, false, {
                                                                        fileName: "[project]/Downloads/web Application/luxemart/src/app/admin/page.tsx",
                                                                        lineNumber: 262,
                                                                        columnNumber: 61
                                                                    }, this),
                                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$web__Application$2f$luxemart$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("td", {
                                                                        className: "px-6 py-4 text-sm",
                                                                        style: {
                                                                            color: "var(--text-secondary)"
                                                                        },
                                                                        children: product.sold
                                                                    }, void 0, false, {
                                                                        fileName: "[project]/Downloads/web Application/luxemart/src/app/admin/page.tsx",
                                                                        lineNumber: 263,
                                                                        columnNumber: 61
                                                                    }, this),
                                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$web__Application$2f$luxemart$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("td", {
                                                                        className: "px-6 py-4 text-sm",
                                                                        style: {
                                                                            color: "var(--text-secondary)"
                                                                        },
                                                                        children: [
                                                                            "⭐ ",
                                                                            product.rating
                                                                        ]
                                                                    }, void 0, true, {
                                                                        fileName: "[project]/Downloads/web Application/luxemart/src/app/admin/page.tsx",
                                                                        lineNumber: 264,
                                                                        columnNumber: 61
                                                                    }, this),
                                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$web__Application$2f$luxemart$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("td", {
                                                                        className: "px-6 py-4",
                                                                        children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$web__Application$2f$luxemart$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                                            className: "flex gap-2",
                                                                            children: [
                                                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$web__Application$2f$luxemart$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                                                                                    className: "p-2 rounded-lg transition-colors",
                                                                                    style: {
                                                                                        color: "var(--text-secondary)"
                                                                                    },
                                                                                    children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$web__Application$2f$luxemart$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$web__Application$2f$luxemart$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$eye$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__Eye$3e$__["Eye"], {
                                                                                        size: 16
                                                                                    }, void 0, false, {
                                                                                        fileName: "[project]/Downloads/web Application/luxemart/src/app/admin/page.tsx",
                                                                                        lineNumber: 267,
                                                                                        columnNumber: 165
                                                                                    }, this)
                                                                                }, void 0, false, {
                                                                                    fileName: "[project]/Downloads/web Application/luxemart/src/app/admin/page.tsx",
                                                                                    lineNumber: 267,
                                                                                    columnNumber: 69
                                                                                }, this),
                                                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$web__Application$2f$luxemart$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                                                                                    className: "p-2 rounded-lg transition-colors",
                                                                                    style: {
                                                                                        color: "var(--text-secondary)"
                                                                                    },
                                                                                    children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$web__Application$2f$luxemart$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$web__Application$2f$luxemart$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$square$2d$pen$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__Edit$3e$__["Edit"], {
                                                                                        size: 16
                                                                                    }, void 0, false, {
                                                                                        fileName: "[project]/Downloads/web Application/luxemart/src/app/admin/page.tsx",
                                                                                        lineNumber: 268,
                                                                                        columnNumber: 165
                                                                                    }, this)
                                                                                }, void 0, false, {
                                                                                    fileName: "[project]/Downloads/web Application/luxemart/src/app/admin/page.tsx",
                                                                                    lineNumber: 268,
                                                                                    columnNumber: 69
                                                                                }, this),
                                                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$web__Application$2f$luxemart$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                                                                                    className: "p-2 rounded-lg transition-colors",
                                                                                    style: {
                                                                                        color: "var(--color-error)"
                                                                                    },
                                                                                    children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$web__Application$2f$luxemart$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$web__Application$2f$luxemart$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$trash$2d$2$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__Trash2$3e$__["Trash2"], {
                                                                                        size: 16
                                                                                    }, void 0, false, {
                                                                                        fileName: "[project]/Downloads/web Application/luxemart/src/app/admin/page.tsx",
                                                                                        lineNumber: 269,
                                                                                        columnNumber: 162
                                                                                    }, this)
                                                                                }, void 0, false, {
                                                                                    fileName: "[project]/Downloads/web Application/luxemart/src/app/admin/page.tsx",
                                                                                    lineNumber: 269,
                                                                                    columnNumber: 69
                                                                                }, this)
                                                                            ]
                                                                        }, void 0, true, {
                                                                            fileName: "[project]/Downloads/web Application/luxemart/src/app/admin/page.tsx",
                                                                            lineNumber: 266,
                                                                            columnNumber: 65
                                                                        }, this)
                                                                    }, void 0, false, {
                                                                        fileName: "[project]/Downloads/web Application/luxemart/src/app/admin/page.tsx",
                                                                        lineNumber: 265,
                                                                        columnNumber: 61
                                                                    }, this)
                                                                ]
                                                            }, product._id, true, {
                                                                fileName: "[project]/Downloads/web Application/luxemart/src/app/admin/page.tsx",
                                                                lineNumber: 248,
                                                                columnNumber: 57
                                                            }, this))
                                                    }, void 0, false, {
                                                        fileName: "[project]/Downloads/web Application/luxemart/src/app/admin/page.tsx",
                                                        lineNumber: 244,
                                                        columnNumber: 45
                                                    }, this)
                                                ]
                                            }, void 0, true, {
                                                fileName: "[project]/Downloads/web Application/luxemart/src/app/admin/page.tsx",
                                                lineNumber: 234,
                                                columnNumber: 41
                                            }, this)
                                        }, void 0, false, {
                                            fileName: "[project]/Downloads/web Application/luxemart/src/app/admin/page.tsx",
                                            lineNumber: 233,
                                            columnNumber: 37
                                        }, this)
                                    }, void 0, false, {
                                        fileName: "[project]/Downloads/web Application/luxemart/src/app/admin/page.tsx",
                                        lineNumber: 232,
                                        columnNumber: 33
                                    }, this)
                                ]
                            }, void 0, true),
                            activeTab === "orders" && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$web__Application$2f$luxemart$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$web__Application$2f$luxemart$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["Fragment"], {
                                children: [
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$web__Application$2f$luxemart$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("h1", {
                                        className: "text-2xl font-bold mb-8",
                                        style: {
                                            fontFamily: "var(--font-display)",
                                            color: "var(--text-primary)"
                                        },
                                        children: "Orders"
                                    }, void 0, false, {
                                        fileName: "[project]/Downloads/web Application/luxemart/src/app/admin/page.tsx",
                                        lineNumber: 284,
                                        columnNumber: 33
                                    }, this),
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$web__Application$2f$luxemart$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                        className: "premium-card overflow-hidden",
                                        children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$web__Application$2f$luxemart$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                            className: "overflow-x-auto",
                                            children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$web__Application$2f$luxemart$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("table", {
                                                className: "w-full",
                                                children: [
                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$web__Application$2f$luxemart$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("thead", {
                                                        children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$web__Application$2f$luxemart$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("tr", {
                                                            style: {
                                                                borderBottom: "1px solid var(--border-color)"
                                                            },
                                                            children: [
                                                                "Order ID",
                                                                "Customer",
                                                                "Email",
                                                                "Amount",
                                                                "Status",
                                                                "Date",
                                                                "Actions"
                                                            ].map((h)=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$web__Application$2f$luxemart$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("th", {
                                                                    className: "text-left px-6 py-3 text-xs font-semibold uppercase tracking-wider",
                                                                    style: {
                                                                        color: "var(--text-tertiary)"
                                                                    },
                                                                    children: h
                                                                }, h, false, {
                                                                    fileName: "[project]/Downloads/web Application/luxemart/src/app/admin/page.tsx",
                                                                    lineNumber: 291,
                                                                    columnNumber: 57
                                                                }, this))
                                                        }, void 0, false, {
                                                            fileName: "[project]/Downloads/web Application/luxemart/src/app/admin/page.tsx",
                                                            lineNumber: 289,
                                                            columnNumber: 49
                                                        }, this)
                                                    }, void 0, false, {
                                                        fileName: "[project]/Downloads/web Application/luxemart/src/app/admin/page.tsx",
                                                        lineNumber: 288,
                                                        columnNumber: 45
                                                    }, this),
                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$web__Application$2f$luxemart$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("tbody", {
                                                        children: recentOrders.map((order)=>{
                                                            const sc = getStatusColor(order.status);
                                                            return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$web__Application$2f$luxemart$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("tr", {
                                                                style: {
                                                                    borderBottom: "1px solid var(--border-color)"
                                                                },
                                                                children: [
                                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$web__Application$2f$luxemart$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("td", {
                                                                        className: "px-6 py-4 text-sm font-medium",
                                                                        style: {
                                                                            color: "var(--text-primary)"
                                                                        },
                                                                        children: order.id
                                                                    }, void 0, false, {
                                                                        fileName: "[project]/Downloads/web Application/luxemart/src/app/admin/page.tsx",
                                                                        lineNumber: 302,
                                                                        columnNumber: 61
                                                                    }, this),
                                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$web__Application$2f$luxemart$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("td", {
                                                                        className: "px-6 py-4 text-sm",
                                                                        style: {
                                                                            color: "var(--text-primary)"
                                                                        },
                                                                        children: order.customer
                                                                    }, void 0, false, {
                                                                        fileName: "[project]/Downloads/web Application/luxemart/src/app/admin/page.tsx",
                                                                        lineNumber: 303,
                                                                        columnNumber: 61
                                                                    }, this),
                                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$web__Application$2f$luxemart$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("td", {
                                                                        className: "px-6 py-4 text-sm",
                                                                        style: {
                                                                            color: "var(--text-tertiary)"
                                                                        },
                                                                        children: order.email
                                                                    }, void 0, false, {
                                                                        fileName: "[project]/Downloads/web Application/luxemart/src/app/admin/page.tsx",
                                                                        lineNumber: 304,
                                                                        columnNumber: 61
                                                                    }, this),
                                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$web__Application$2f$luxemart$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("td", {
                                                                        className: "px-6 py-4 text-sm font-semibold",
                                                                        style: {
                                                                            color: "var(--text-primary)"
                                                                        },
                                                                        children: (0, __TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$web__Application$2f$luxemart$2f$src$2f$lib$2f$utils$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["formatPrice"])(order.amount)
                                                                    }, void 0, false, {
                                                                        fileName: "[project]/Downloads/web Application/luxemart/src/app/admin/page.tsx",
                                                                        lineNumber: 305,
                                                                        columnNumber: 61
                                                                    }, this),
                                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$web__Application$2f$luxemart$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("td", {
                                                                        className: "px-6 py-4",
                                                                        children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$web__Application$2f$luxemart$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                                            className: "px-3 py-1 rounded-full text-xs font-medium",
                                                                            style: {
                                                                                background: sc.bg,
                                                                                color: sc.color
                                                                            },
                                                                            children: order.status
                                                                        }, void 0, false, {
                                                                            fileName: "[project]/Downloads/web Application/luxemart/src/app/admin/page.tsx",
                                                                            lineNumber: 307,
                                                                            columnNumber: 65
                                                                        }, this)
                                                                    }, void 0, false, {
                                                                        fileName: "[project]/Downloads/web Application/luxemart/src/app/admin/page.tsx",
                                                                        lineNumber: 306,
                                                                        columnNumber: 61
                                                                    }, this),
                                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$web__Application$2f$luxemart$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("td", {
                                                                        className: "px-6 py-4 text-sm",
                                                                        style: {
                                                                            color: "var(--text-tertiary)"
                                                                        },
                                                                        children: order.date
                                                                    }, void 0, false, {
                                                                        fileName: "[project]/Downloads/web Application/luxemart/src/app/admin/page.tsx",
                                                                        lineNumber: 309,
                                                                        columnNumber: 61
                                                                    }, this),
                                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$web__Application$2f$luxemart$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("td", {
                                                                        className: "px-6 py-4",
                                                                        children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$web__Application$2f$luxemart$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$web__Application$2f$luxemart$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$eye$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__Eye$3e$__["Eye"], {
                                                                            size: 16,
                                                                            style: {
                                                                                color: "var(--text-secondary)"
                                                                            }
                                                                        }, void 0, false, {
                                                                            fileName: "[project]/Downloads/web Application/luxemart/src/app/admin/page.tsx",
                                                                            lineNumber: 310,
                                                                            columnNumber: 87
                                                                        }, this)
                                                                    }, void 0, false, {
                                                                        fileName: "[project]/Downloads/web Application/luxemart/src/app/admin/page.tsx",
                                                                        lineNumber: 310,
                                                                        columnNumber: 61
                                                                    }, this)
                                                                ]
                                                            }, order.id, true, {
                                                                fileName: "[project]/Downloads/web Application/luxemart/src/app/admin/page.tsx",
                                                                lineNumber: 301,
                                                                columnNumber: 57
                                                            }, this);
                                                        })
                                                    }, void 0, false, {
                                                        fileName: "[project]/Downloads/web Application/luxemart/src/app/admin/page.tsx",
                                                        lineNumber: 297,
                                                        columnNumber: 45
                                                    }, this)
                                                ]
                                            }, void 0, true, {
                                                fileName: "[project]/Downloads/web Application/luxemart/src/app/admin/page.tsx",
                                                lineNumber: 287,
                                                columnNumber: 41
                                            }, this)
                                        }, void 0, false, {
                                            fileName: "[project]/Downloads/web Application/luxemart/src/app/admin/page.tsx",
                                            lineNumber: 286,
                                            columnNumber: 37
                                        }, this)
                                    }, void 0, false, {
                                        fileName: "[project]/Downloads/web Application/luxemart/src/app/admin/page.tsx",
                                        lineNumber: 285,
                                        columnNumber: 33
                                    }, this)
                                ]
                            }, void 0, true),
                            activeTab === "analytics" && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$web__Application$2f$luxemart$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$web__Application$2f$luxemart$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["Fragment"], {
                                children: [
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$web__Application$2f$luxemart$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("h1", {
                                        className: "text-2xl font-bold mb-8",
                                        style: {
                                            fontFamily: "var(--font-display)",
                                            color: "var(--text-primary)"
                                        },
                                        children: "Analytics"
                                    }, void 0, false, {
                                        fileName: "[project]/Downloads/web Application/luxemart/src/app/admin/page.tsx",
                                        lineNumber: 324,
                                        columnNumber: 33
                                    }, this),
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$web__Application$2f$luxemart$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                        className: "grid grid-cols-1 md:grid-cols-2 gap-6",
                                        children: [
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$web__Application$2f$luxemart$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                className: "premium-card p-6",
                                                children: [
                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$web__Application$2f$luxemart$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("h3", {
                                                        className: "text-lg font-bold mb-4",
                                                        style: {
                                                            color: "var(--text-primary)"
                                                        },
                                                        children: "Top Selling Products"
                                                    }, void 0, false, {
                                                        fileName: "[project]/Downloads/web Application/luxemart/src/app/admin/page.tsx",
                                                        lineNumber: 328,
                                                        columnNumber: 41
                                                    }, this),
                                                    __TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$web__Application$2f$luxemart$2f$src$2f$data$2f$products$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["products"].sort((a, b)=>b.sold - a.sold).slice(0, 5).map((p, i)=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$web__Application$2f$luxemart$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                            className: "flex items-center gap-3 py-3",
                                                            style: {
                                                                borderBottom: i < 4 ? "1px solid var(--border-color)" : "none"
                                                            },
                                                            children: [
                                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$web__Application$2f$luxemart$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                                    className: "text-sm font-bold w-6",
                                                                    style: {
                                                                        color: "var(--text-tertiary)"
                                                                    },
                                                                    children: [
                                                                        "#",
                                                                        i + 1
                                                                    ]
                                                                }, void 0, true, {
                                                                    fileName: "[project]/Downloads/web Application/luxemart/src/app/admin/page.tsx",
                                                                    lineNumber: 331,
                                                                    columnNumber: 49
                                                                }, this),
                                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$web__Application$2f$luxemart$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                                    className: "relative w-10 h-10 rounded-lg overflow-hidden shrink-0",
                                                                    children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$web__Application$2f$luxemart$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$web__Application$2f$luxemart$2f$node_modules$2f$next$2f$image$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["default"], {
                                                                        src: p.thumbnail,
                                                                        alt: p.name,
                                                                        fill: true,
                                                                        className: "object-cover",
                                                                        sizes: "40px"
                                                                    }, void 0, false, {
                                                                        fileName: "[project]/Downloads/web Application/luxemart/src/app/admin/page.tsx",
                                                                        lineNumber: 333,
                                                                        columnNumber: 53
                                                                    }, this)
                                                                }, void 0, false, {
                                                                    fileName: "[project]/Downloads/web Application/luxemart/src/app/admin/page.tsx",
                                                                    lineNumber: 332,
                                                                    columnNumber: 49
                                                                }, this),
                                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$web__Application$2f$luxemart$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                                    className: "flex-1 min-w-0",
                                                                    children: [
                                                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$web__Application$2f$luxemart$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                                                            className: "text-sm font-medium line-clamp-1",
                                                                            style: {
                                                                                color: "var(--text-primary)"
                                                                            },
                                                                            children: p.name
                                                                        }, void 0, false, {
                                                                            fileName: "[project]/Downloads/web Application/luxemart/src/app/admin/page.tsx",
                                                                            lineNumber: 336,
                                                                            columnNumber: 53
                                                                        }, this),
                                                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$web__Application$2f$luxemart$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                                                            className: "text-xs",
                                                                            style: {
                                                                                color: "var(--text-tertiary)"
                                                                            },
                                                                            children: [
                                                                                p.sold,
                                                                                " sold"
                                                                            ]
                                                                        }, void 0, true, {
                                                                            fileName: "[project]/Downloads/web Application/luxemart/src/app/admin/page.tsx",
                                                                            lineNumber: 337,
                                                                            columnNumber: 53
                                                                        }, this)
                                                                    ]
                                                                }, void 0, true, {
                                                                    fileName: "[project]/Downloads/web Application/luxemart/src/app/admin/page.tsx",
                                                                    lineNumber: 335,
                                                                    columnNumber: 49
                                                                }, this),
                                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$web__Application$2f$luxemart$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                                    className: "text-sm font-semibold",
                                                                    style: {
                                                                        color: "var(--text-primary)"
                                                                    },
                                                                    children: (0, __TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$web__Application$2f$luxemart$2f$src$2f$lib$2f$utils$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["formatPrice"])(p.price)
                                                                }, void 0, false, {
                                                                    fileName: "[project]/Downloads/web Application/luxemart/src/app/admin/page.tsx",
                                                                    lineNumber: 339,
                                                                    columnNumber: 49
                                                                }, this)
                                                            ]
                                                        }, p._id, true, {
                                                            fileName: "[project]/Downloads/web Application/luxemart/src/app/admin/page.tsx",
                                                            lineNumber: 330,
                                                            columnNumber: 45
                                                        }, this))
                                                ]
                                            }, void 0, true, {
                                                fileName: "[project]/Downloads/web Application/luxemart/src/app/admin/page.tsx",
                                                lineNumber: 327,
                                                columnNumber: 37
                                            }, this),
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$web__Application$2f$luxemart$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                className: "premium-card p-6",
                                                children: [
                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$web__Application$2f$luxemart$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("h3", {
                                                        className: "text-lg font-bold mb-4",
                                                        style: {
                                                            color: "var(--text-primary)"
                                                        },
                                                        children: "Revenue by Category"
                                                    }, void 0, false, {
                                                        fileName: "[project]/Downloads/web Application/luxemart/src/app/admin/page.tsx",
                                                        lineNumber: 346,
                                                        columnNumber: 41
                                                    }, this),
                                                    [
                                                        {
                                                            name: "Electronics",
                                                            percentage: 38,
                                                            revenue: "$47,334"
                                                        },
                                                        {
                                                            name: "Fashion",
                                                            percentage: 25,
                                                            revenue: "$31,141"
                                                        },
                                                        {
                                                            name: "Gadgets",
                                                            percentage: 18,
                                                            revenue: "$22,421"
                                                        },
                                                        {
                                                            name: "Accessories",
                                                            percentage: 12,
                                                            revenue: "$14,948"
                                                        },
                                                        {
                                                            name: "Home Essentials",
                                                            percentage: 7,
                                                            revenue: "$8,719"
                                                        }
                                                    ].map((cat)=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$web__Application$2f$luxemart$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                            className: "mb-4",
                                                            children: [
                                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$web__Application$2f$luxemart$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                                    className: "flex items-center justify-between mb-1",
                                                                    children: [
                                                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$web__Application$2f$luxemart$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                                            className: "text-sm font-medium",
                                                                            style: {
                                                                                color: "var(--text-primary)"
                                                                            },
                                                                            children: cat.name
                                                                        }, void 0, false, {
                                                                            fileName: "[project]/Downloads/web Application/luxemart/src/app/admin/page.tsx",
                                                                            lineNumber: 356,
                                                                            columnNumber: 53
                                                                        }, this),
                                                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$web__Application$2f$luxemart$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                                            className: "text-sm",
                                                                            style: {
                                                                                color: "var(--text-tertiary)"
                                                                            },
                                                                            children: [
                                                                                cat.revenue,
                                                                                " (",
                                                                                cat.percentage,
                                                                                "%)"
                                                                            ]
                                                                        }, void 0, true, {
                                                                            fileName: "[project]/Downloads/web Application/luxemart/src/app/admin/page.tsx",
                                                                            lineNumber: 357,
                                                                            columnNumber: 53
                                                                        }, this)
                                                                    ]
                                                                }, void 0, true, {
                                                                    fileName: "[project]/Downloads/web Application/luxemart/src/app/admin/page.tsx",
                                                                    lineNumber: 355,
                                                                    columnNumber: 49
                                                                }, this),
                                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$web__Application$2f$luxemart$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                                    className: "h-2 rounded-full overflow-hidden",
                                                                    style: {
                                                                        background: "var(--bg-tertiary)"
                                                                    },
                                                                    children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$web__Application$2f$luxemart$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$web__Application$2f$luxemart$2f$node_modules$2f$framer$2d$motion$2f$dist$2f$es$2f$render$2f$components$2f$motion$2f$proxy$2e$mjs__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["motion"].div, {
                                                                        initial: {
                                                                            width: 0
                                                                        },
                                                                        animate: {
                                                                            width: `${cat.percentage}%`
                                                                        },
                                                                        transition: {
                                                                            duration: 0.8,
                                                                            delay: 0.2
                                                                        },
                                                                        className: "h-full rounded-full",
                                                                        style: {
                                                                            background: "var(--gradient-accent)"
                                                                        }
                                                                    }, void 0, false, {
                                                                        fileName: "[project]/Downloads/web Application/luxemart/src/app/admin/page.tsx",
                                                                        lineNumber: 360,
                                                                        columnNumber: 53
                                                                    }, this)
                                                                }, void 0, false, {
                                                                    fileName: "[project]/Downloads/web Application/luxemart/src/app/admin/page.tsx",
                                                                    lineNumber: 359,
                                                                    columnNumber: 49
                                                                }, this)
                                                            ]
                                                        }, cat.name, true, {
                                                            fileName: "[project]/Downloads/web Application/luxemart/src/app/admin/page.tsx",
                                                            lineNumber: 354,
                                                            columnNumber: 45
                                                        }, this))
                                                ]
                                            }, void 0, true, {
                                                fileName: "[project]/Downloads/web Application/luxemart/src/app/admin/page.tsx",
                                                lineNumber: 345,
                                                columnNumber: 37
                                            }, this),
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$web__Application$2f$luxemart$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                className: "premium-card p-6 md:col-span-2",
                                                children: [
                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$web__Application$2f$luxemart$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("h3", {
                                                        className: "text-lg font-bold mb-4 flex items-center gap-2",
                                                        style: {
                                                            color: "var(--text-primary)"
                                                        },
                                                        children: [
                                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$web__Application$2f$luxemart$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$web__Application$2f$luxemart$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$trending$2d$up$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__TrendingUp$3e$__["TrendingUp"], {
                                                                size: 20,
                                                                style: {
                                                                    color: "var(--color-success)"
                                                                }
                                                            }, void 0, false, {
                                                                fileName: "[project]/Downloads/web Application/luxemart/src/app/admin/page.tsx",
                                                                lineNumber: 375,
                                                                columnNumber: 45
                                                            }, this),
                                                            "Key Performance Indicators"
                                                        ]
                                                    }, void 0, true, {
                                                        fileName: "[project]/Downloads/web Application/luxemart/src/app/admin/page.tsx",
                                                        lineNumber: 374,
                                                        columnNumber: 41
                                                    }, this),
                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$web__Application$2f$luxemart$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                        className: "grid grid-cols-2 md:grid-cols-4 gap-4",
                                                        children: [
                                                            {
                                                                label: "Avg. Order Value",
                                                                value: "$245.50",
                                                                change: "+5.2%"
                                                            },
                                                            {
                                                                label: "Conversion Rate",
                                                                value: "3.8%",
                                                                change: "+0.4%"
                                                            },
                                                            {
                                                                label: "Cart Abandonment",
                                                                value: "24.3%",
                                                                change: "-2.1%"
                                                            },
                                                            {
                                                                label: "Return Rate",
                                                                value: "2.1%",
                                                                change: "-0.3%"
                                                            }
                                                        ].map((kpi)=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$web__Application$2f$luxemart$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                                className: "p-4 rounded-xl",
                                                                style: {
                                                                    background: "var(--bg-glass)",
                                                                    border: "1px solid var(--border-color)"
                                                                },
                                                                children: [
                                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$web__Application$2f$luxemart$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                                                        className: "text-xs mb-1",
                                                                        style: {
                                                                            color: "var(--text-tertiary)"
                                                                        },
                                                                        children: kpi.label
                                                                    }, void 0, false, {
                                                                        fileName: "[project]/Downloads/web Application/luxemart/src/app/admin/page.tsx",
                                                                        lineNumber: 386,
                                                                        columnNumber: 53
                                                                    }, this),
                                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$web__Application$2f$luxemart$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                                                        className: "text-xl font-bold",
                                                                        style: {
                                                                            color: "var(--text-primary)"
                                                                        },
                                                                        children: kpi.value
                                                                    }, void 0, false, {
                                                                        fileName: "[project]/Downloads/web Application/luxemart/src/app/admin/page.tsx",
                                                                        lineNumber: 387,
                                                                        columnNumber: 53
                                                                    }, this),
                                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$web__Application$2f$luxemart$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                                                        className: "text-xs mt-1",
                                                                        style: {
                                                                            color: "var(--color-success)"
                                                                        },
                                                                        children: kpi.change
                                                                    }, void 0, false, {
                                                                        fileName: "[project]/Downloads/web Application/luxemart/src/app/admin/page.tsx",
                                                                        lineNumber: 388,
                                                                        columnNumber: 53
                                                                    }, this)
                                                                ]
                                                            }, kpi.label, true, {
                                                                fileName: "[project]/Downloads/web Application/luxemart/src/app/admin/page.tsx",
                                                                lineNumber: 385,
                                                                columnNumber: 49
                                                            }, this))
                                                    }, void 0, false, {
                                                        fileName: "[project]/Downloads/web Application/luxemart/src/app/admin/page.tsx",
                                                        lineNumber: 378,
                                                        columnNumber: 41
                                                    }, this)
                                                ]
                                            }, void 0, true, {
                                                fileName: "[project]/Downloads/web Application/luxemart/src/app/admin/page.tsx",
                                                lineNumber: 373,
                                                columnNumber: 37
                                            }, this)
                                        ]
                                    }, void 0, true, {
                                        fileName: "[project]/Downloads/web Application/luxemart/src/app/admin/page.tsx",
                                        lineNumber: 325,
                                        columnNumber: 33
                                    }, this)
                                ]
                            }, void 0, true),
                            (activeTab === "customers" || activeTab === "settings") && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$web__Application$2f$luxemart$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                className: "premium-card p-8 text-center",
                                children: [
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$web__Application$2f$luxemart$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("h1", {
                                        className: "text-2xl font-bold mb-3",
                                        style: {
                                            fontFamily: "var(--font-display)",
                                            color: "var(--text-primary)"
                                        },
                                        children: activeTab === "customers" ? "Customers" : "Settings"
                                    }, void 0, false, {
                                        fileName: "[project]/Downloads/web Application/luxemart/src/app/admin/page.tsx",
                                        lineNumber: 400,
                                        columnNumber: 33
                                    }, this),
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$web__Application$2f$luxemart$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                        style: {
                                            color: "var(--text-secondary)"
                                        },
                                        children: "This section will be available once you connect your MongoDB database."
                                    }, void 0, false, {
                                        fileName: "[project]/Downloads/web Application/luxemart/src/app/admin/page.tsx",
                                        lineNumber: 403,
                                        columnNumber: 33
                                    }, this)
                                ]
                            }, void 0, true, {
                                fileName: "[project]/Downloads/web Application/luxemart/src/app/admin/page.tsx",
                                lineNumber: 399,
                                columnNumber: 29
                            }, this)
                        ]
                    }, activeTab, true, {
                        fileName: "[project]/Downloads/web Application/luxemart/src/app/admin/page.tsx",
                        lineNumber: 102,
                        columnNumber: 21
                    }, this)
                }, void 0, false, {
                    fileName: "[project]/Downloads/web Application/luxemart/src/app/admin/page.tsx",
                    lineNumber: 101,
                    columnNumber: 17
                }, this)
            ]
        }, void 0, true, {
            fileName: "[project]/Downloads/web Application/luxemart/src/app/admin/page.tsx",
            lineNumber: 69,
            columnNumber: 13
        }, this)
    }, void 0, false, {
        fileName: "[project]/Downloads/web Application/luxemart/src/app/admin/page.tsx",
        lineNumber: 68,
        columnNumber: 9
    }, this);
}
}),
];

//# sourceMappingURL=Downloads_web%20Application_luxemart_src_20f91c15._.js.map