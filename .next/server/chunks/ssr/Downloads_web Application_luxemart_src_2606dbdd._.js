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
"[project]/Downloads/web Application/luxemart/src/app/products/[id]/page.tsx [app-ssr] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "default",
    ()=>ProductDetailPage
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$web__Application$2f$luxemart$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/Downloads/web Application/luxemart/node_modules/next/dist/server/route-modules/app-page/vendored/ssr/react-jsx-dev-runtime.js [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$web__Application$2f$luxemart$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/Downloads/web Application/luxemart/node_modules/next/dist/server/route-modules/app-page/vendored/ssr/react.js [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$web__Application$2f$luxemart$2f$node_modules$2f$next$2f$navigation$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/Downloads/web Application/luxemart/node_modules/next/navigation.js [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$web__Application$2f$luxemart$2f$node_modules$2f$next$2f$image$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/Downloads/web Application/luxemart/node_modules/next/image.js [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$web__Application$2f$luxemart$2f$node_modules$2f$next$2f$dist$2f$client$2f$app$2d$dir$2f$link$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/Downloads/web Application/luxemart/node_modules/next/dist/client/app-dir/link.js [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$web__Application$2f$luxemart$2f$node_modules$2f$framer$2d$motion$2f$dist$2f$es$2f$render$2f$components$2f$motion$2f$proxy$2e$mjs__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/Downloads/web Application/luxemart/node_modules/framer-motion/dist/es/render/components/motion/proxy.mjs [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$web__Application$2f$luxemart$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$star$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__Star$3e$__ = __turbopack_context__.i("[project]/Downloads/web Application/luxemart/node_modules/lucide-react/dist/esm/icons/star.js [app-ssr] (ecmascript) <export default as Star>");
var __TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$web__Application$2f$luxemart$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$heart$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__Heart$3e$__ = __turbopack_context__.i("[project]/Downloads/web Application/luxemart/node_modules/lucide-react/dist/esm/icons/heart.js [app-ssr] (ecmascript) <export default as Heart>");
var __TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$web__Application$2f$luxemart$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$shopping$2d$bag$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__ShoppingBag$3e$__ = __turbopack_context__.i("[project]/Downloads/web Application/luxemart/node_modules/lucide-react/dist/esm/icons/shopping-bag.js [app-ssr] (ecmascript) <export default as ShoppingBag>");
var __TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$web__Application$2f$luxemart$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$minus$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__Minus$3e$__ = __turbopack_context__.i("[project]/Downloads/web Application/luxemart/node_modules/lucide-react/dist/esm/icons/minus.js [app-ssr] (ecmascript) <export default as Minus>");
var __TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$web__Application$2f$luxemart$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$plus$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__Plus$3e$__ = __turbopack_context__.i("[project]/Downloads/web Application/luxemart/node_modules/lucide-react/dist/esm/icons/plus.js [app-ssr] (ecmascript) <export default as Plus>");
var __TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$web__Application$2f$luxemart$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$truck$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__Truck$3e$__ = __turbopack_context__.i("[project]/Downloads/web Application/luxemart/node_modules/lucide-react/dist/esm/icons/truck.js [app-ssr] (ecmascript) <export default as Truck>");
var __TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$web__Application$2f$luxemart$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$rotate$2d$ccw$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__RotateCcw$3e$__ = __turbopack_context__.i("[project]/Downloads/web Application/luxemart/node_modules/lucide-react/dist/esm/icons/rotate-ccw.js [app-ssr] (ecmascript) <export default as RotateCcw>");
var __TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$web__Application$2f$luxemart$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$shield$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__Shield$3e$__ = __turbopack_context__.i("[project]/Downloads/web Application/luxemart/node_modules/lucide-react/dist/esm/icons/shield.js [app-ssr] (ecmascript) <export default as Shield>");
var __TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$web__Application$2f$luxemart$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$chevron$2d$right$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__ChevronRight$3e$__ = __turbopack_context__.i("[project]/Downloads/web Application/luxemart/node_modules/lucide-react/dist/esm/icons/chevron-right.js [app-ssr] (ecmascript) <export default as ChevronRight>");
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
function ProductDetailPage() {
    const params = (0, __TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$web__Application$2f$luxemart$2f$node_modules$2f$next$2f$navigation$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useParams"])();
    const product = __TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$web__Application$2f$luxemart$2f$src$2f$data$2f$products$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["products"].find((p)=>p.slug === params.id);
    const [selectedImage, setSelectedImage] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$web__Application$2f$luxemart$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useState"])(0);
    const [selectedColor, setSelectedColor] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$web__Application$2f$luxemart$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useState"])(0);
    const [selectedSize, setSelectedSize] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$web__Application$2f$luxemart$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useState"])(0);
    const [quantity, setQuantity] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$web__Application$2f$luxemart$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useState"])(1);
    const [activeTab, setActiveTab] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$web__Application$2f$luxemart$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useState"])("description");
    const addItem = (0, __TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$web__Application$2f$luxemart$2f$src$2f$store$2f$cartStore$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useCartStore"])((s)=>s.addItem);
    const toggleWishlist = (0, __TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$web__Application$2f$luxemart$2f$src$2f$store$2f$cartStore$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useCartStore"])((s)=>s.toggleWishlist);
    const wishlist = (0, __TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$web__Application$2f$luxemart$2f$src$2f$store$2f$cartStore$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useCartStore"])((s)=>s.wishlist);
    if (!product) {
        return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$web__Application$2f$luxemart$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
            className: "min-h-screen pt-32 text-center",
            style: {
                background: "var(--bg-primary)"
            },
            children: [
                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$web__Application$2f$luxemart$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("h1", {
                    className: "text-3xl font-bold",
                    style: {
                        color: "var(--text-primary)"
                    },
                    children: "Product Not Found"
                }, void 0, false, {
                    fileName: "[project]/Downloads/web Application/luxemart/src/app/products/[id]/page.tsx",
                    lineNumber: 40,
                    columnNumber: 17
                }, this),
                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$web__Application$2f$luxemart$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$web__Application$2f$luxemart$2f$node_modules$2f$next$2f$dist$2f$client$2f$app$2d$dir$2f$link$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["default"], {
                    href: "/products",
                    className: "btn-primary inline-block mt-6",
                    children: "Back to Shop"
                }, void 0, false, {
                    fileName: "[project]/Downloads/web Application/luxemart/src/app/products/[id]/page.tsx",
                    lineNumber: 41,
                    columnNumber: 17
                }, this)
            ]
        }, void 0, true, {
            fileName: "[project]/Downloads/web Application/luxemart/src/app/products/[id]/page.tsx",
            lineNumber: 39,
            columnNumber: 13
        }, this);
    }
    const isWished = wishlist.includes(product._id);
    const handleAddToCart = ()=>{
        addItem({
            id: product._id,
            name: product.name,
            price: product.price,
            image: product.thumbnail,
            quantity,
            color: product.colors[selectedColor]?.name,
            size: product.sizes[selectedSize],
            stock: product.stock
        });
    };
    const relatedProducts = __TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$web__Application$2f$luxemart$2f$src$2f$data$2f$products$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["products"].filter((p)=>p.category === product.category && p._id !== product._id).slice(0, 4);
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$web__Application$2f$luxemart$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
        className: "min-h-screen pt-24",
        style: {
            background: "var(--bg-primary)"
        },
        children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$web__Application$2f$luxemart$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
            className: "container-custom py-8",
            children: [
                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$web__Application$2f$luxemart$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                    className: "flex items-center gap-2 text-sm mb-8",
                    style: {
                        color: "var(--text-tertiary)"
                    },
                    children: [
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$web__Application$2f$luxemart$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$web__Application$2f$luxemart$2f$node_modules$2f$next$2f$dist$2f$client$2f$app$2d$dir$2f$link$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["default"], {
                            href: "/",
                            className: "hover:underline",
                            style: {
                                color: "var(--text-secondary)"
                            },
                            children: "Home"
                        }, void 0, false, {
                            fileName: "[project]/Downloads/web Application/luxemart/src/app/products/[id]/page.tsx",
                            lineNumber: 70,
                            columnNumber: 21
                        }, this),
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$web__Application$2f$luxemart$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$web__Application$2f$luxemart$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$chevron$2d$right$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__ChevronRight$3e$__["ChevronRight"], {
                            size: 14
                        }, void 0, false, {
                            fileName: "[project]/Downloads/web Application/luxemart/src/app/products/[id]/page.tsx",
                            lineNumber: 71,
                            columnNumber: 21
                        }, this),
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$web__Application$2f$luxemart$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$web__Application$2f$luxemart$2f$node_modules$2f$next$2f$dist$2f$client$2f$app$2d$dir$2f$link$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["default"], {
                            href: "/products",
                            className: "hover:underline",
                            style: {
                                color: "var(--text-secondary)"
                            },
                            children: "Products"
                        }, void 0, false, {
                            fileName: "[project]/Downloads/web Application/luxemart/src/app/products/[id]/page.tsx",
                            lineNumber: 72,
                            columnNumber: 21
                        }, this),
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$web__Application$2f$luxemart$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$web__Application$2f$luxemart$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$chevron$2d$right$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__ChevronRight$3e$__["ChevronRight"], {
                            size: 14
                        }, void 0, false, {
                            fileName: "[project]/Downloads/web Application/luxemart/src/app/products/[id]/page.tsx",
                            lineNumber: 73,
                            columnNumber: 21
                        }, this),
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$web__Application$2f$luxemart$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                            style: {
                                color: "var(--text-primary)"
                            },
                            children: product.name
                        }, void 0, false, {
                            fileName: "[project]/Downloads/web Application/luxemart/src/app/products/[id]/page.tsx",
                            lineNumber: 74,
                            columnNumber: 21
                        }, this)
                    ]
                }, void 0, true, {
                    fileName: "[project]/Downloads/web Application/luxemart/src/app/products/[id]/page.tsx",
                    lineNumber: 69,
                    columnNumber: 17
                }, this),
                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$web__Application$2f$luxemart$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                    className: "grid grid-cols-1 lg:grid-cols-2 gap-12",
                    children: [
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$web__Application$2f$luxemart$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$web__Application$2f$luxemart$2f$node_modules$2f$framer$2d$motion$2f$dist$2f$es$2f$render$2f$components$2f$motion$2f$proxy$2e$mjs__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["motion"].div, {
                            initial: {
                                opacity: 0,
                                x: -30
                            },
                            animate: {
                                opacity: 1,
                                x: 0
                            },
                            transition: {
                                duration: 0.6
                            },
                            children: [
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$web__Application$2f$luxemart$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                    className: "relative aspect-square rounded-2xl overflow-hidden mb-4 group cursor-zoom-in",
                                    style: {
                                        background: "var(--bg-tertiary)"
                                    },
                                    children: [
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$web__Application$2f$luxemart$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$web__Application$2f$luxemart$2f$node_modules$2f$next$2f$image$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["default"], {
                                            src: product.images[selectedImage],
                                            alt: product.name,
                                            fill: true,
                                            className: "object-cover transition-transform duration-500 group-hover:scale-150",
                                            priority: true,
                                            sizes: "(max-width: 1024px) 100vw, 50vw"
                                        }, void 0, false, {
                                            fileName: "[project]/Downloads/web Application/luxemart/src/app/products/[id]/page.tsx",
                                            lineNumber: 81,
                                            columnNumber: 29
                                        }, this),
                                        product.discount > 0 && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$web__Application$2f$luxemart$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                            className: "absolute top-4 left-4 px-4 py-1.5 rounded-full text-sm font-bold text-white bg-[var(--color-error)]",
                                            children: [
                                                "-",
                                                product.discount,
                                                "% OFF"
                                            ]
                                        }, void 0, true, {
                                            fileName: "[project]/Downloads/web Application/luxemart/src/app/products/[id]/page.tsx",
                                            lineNumber: 90,
                                            columnNumber: 33
                                        }, this)
                                    ]
                                }, void 0, true, {
                                    fileName: "[project]/Downloads/web Application/luxemart/src/app/products/[id]/page.tsx",
                                    lineNumber: 80,
                                    columnNumber: 25
                                }, this),
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$web__Application$2f$luxemart$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                    className: "flex gap-3 overflow-x-auto pb-2",
                                    children: product.images.map((img, i)=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$web__Application$2f$luxemart$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                                            onClick: ()=>setSelectedImage(i),
                                            className: "relative w-20 h-20 rounded-xl overflow-hidden shrink-0 transition-all",
                                            style: {
                                                border: selectedImage === i ? "2px solid var(--color-primary)" : "2px solid var(--border-color)",
                                                opacity: selectedImage === i ? 1 : 0.6
                                            },
                                            children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$web__Application$2f$luxemart$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$web__Application$2f$luxemart$2f$node_modules$2f$next$2f$image$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["default"], {
                                                src: img,
                                                alt: "",
                                                fill: true,
                                                className: "object-cover",
                                                sizes: "80px"
                                            }, void 0, false, {
                                                fileName: "[project]/Downloads/web Application/luxemart/src/app/products/[id]/page.tsx",
                                                lineNumber: 106,
                                                columnNumber: 37
                                            }, this)
                                        }, i, false, {
                                            fileName: "[project]/Downloads/web Application/luxemart/src/app/products/[id]/page.tsx",
                                            lineNumber: 97,
                                            columnNumber: 33
                                        }, this))
                                }, void 0, false, {
                                    fileName: "[project]/Downloads/web Application/luxemart/src/app/products/[id]/page.tsx",
                                    lineNumber: 95,
                                    columnNumber: 25
                                }, this)
                            ]
                        }, void 0, true, {
                            fileName: "[project]/Downloads/web Application/luxemart/src/app/products/[id]/page.tsx",
                            lineNumber: 79,
                            columnNumber: 21
                        }, this),
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$web__Application$2f$luxemart$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$web__Application$2f$luxemart$2f$node_modules$2f$framer$2d$motion$2f$dist$2f$es$2f$render$2f$components$2f$motion$2f$proxy$2e$mjs__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["motion"].div, {
                            initial: {
                                opacity: 0,
                                x: 30
                            },
                            animate: {
                                opacity: 1,
                                x: 0
                            },
                            transition: {
                                duration: 0.6
                            },
                            children: [
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$web__Application$2f$luxemart$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                    className: "text-sm font-medium uppercase tracking-wider mb-2",
                                    style: {
                                        color: "var(--text-tertiary)"
                                    },
                                    children: product.brand
                                }, void 0, false, {
                                    fileName: "[project]/Downloads/web Application/luxemart/src/app/products/[id]/page.tsx",
                                    lineNumber: 114,
                                    columnNumber: 25
                                }, this),
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$web__Application$2f$luxemart$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("h1", {
                                    className: "text-3xl md:text-4xl font-bold mb-4",
                                    style: {
                                        fontFamily: "var(--font-display)",
                                        color: "var(--text-primary)"
                                    },
                                    children: product.name
                                }, void 0, false, {
                                    fileName: "[project]/Downloads/web Application/luxemart/src/app/products/[id]/page.tsx",
                                    lineNumber: 115,
                                    columnNumber: 25
                                }, this),
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$web__Application$2f$luxemart$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                    className: "flex items-center gap-3 mb-6",
                                    children: [
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$web__Application$2f$luxemart$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                            className: "flex gap-0.5",
                                            children: Array.from({
                                                length: 5
                                            }).map((_, i)=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$web__Application$2f$luxemart$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$web__Application$2f$luxemart$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$star$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__Star$3e$__["Star"], {
                                                    size: 18,
                                                    fill: i < Math.round(product.rating) ? "#f59e0b" : "none",
                                                    stroke: i < Math.round(product.rating) ? "#f59e0b" : "var(--text-tertiary)"
                                                }, i, false, {
                                                    fileName: "[project]/Downloads/web Application/luxemart/src/app/products/[id]/page.tsx",
                                                    lineNumber: 121,
                                                    columnNumber: 37
                                                }, this))
                                        }, void 0, false, {
                                            fileName: "[project]/Downloads/web Application/luxemart/src/app/products/[id]/page.tsx",
                                            lineNumber: 119,
                                            columnNumber: 29
                                        }, this),
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$web__Application$2f$luxemart$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                            className: "text-sm font-medium",
                                            style: {
                                                color: "var(--text-secondary)"
                                            },
                                            children: product.rating
                                        }, void 0, false, {
                                            fileName: "[project]/Downloads/web Application/luxemart/src/app/products/[id]/page.tsx",
                                            lineNumber: 124,
                                            columnNumber: 29
                                        }, this),
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$web__Application$2f$luxemart$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                            className: "text-sm",
                                            style: {
                                                color: "var(--text-tertiary)"
                                            },
                                            children: [
                                                "(",
                                                product.numReviews,
                                                " reviews)"
                                            ]
                                        }, void 0, true, {
                                            fileName: "[project]/Downloads/web Application/luxemart/src/app/products/[id]/page.tsx",
                                            lineNumber: 125,
                                            columnNumber: 29
                                        }, this),
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$web__Application$2f$luxemart$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                            className: "text-sm",
                                            style: {
                                                color: "var(--color-success)"
                                            },
                                            children: [
                                                "• ",
                                                product.sold,
                                                " sold"
                                            ]
                                        }, void 0, true, {
                                            fileName: "[project]/Downloads/web Application/luxemart/src/app/products/[id]/page.tsx",
                                            lineNumber: 126,
                                            columnNumber: 29
                                        }, this)
                                    ]
                                }, void 0, true, {
                                    fileName: "[project]/Downloads/web Application/luxemart/src/app/products/[id]/page.tsx",
                                    lineNumber: 118,
                                    columnNumber: 25
                                }, this),
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$web__Application$2f$luxemart$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                    className: "flex items-center gap-4 mb-6",
                                    children: [
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$web__Application$2f$luxemart$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                            className: "text-3xl font-bold",
                                            style: {
                                                color: "var(--text-primary)"
                                            },
                                            children: (0, __TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$web__Application$2f$luxemart$2f$src$2f$lib$2f$utils$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["formatPrice"])(product.price)
                                        }, void 0, false, {
                                            fileName: "[project]/Downloads/web Application/luxemart/src/app/products/[id]/page.tsx",
                                            lineNumber: 131,
                                            columnNumber: 29
                                        }, this),
                                        product.comparePrice && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$web__Application$2f$luxemart$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                            className: "text-xl line-through",
                                            style: {
                                                color: "var(--text-tertiary)"
                                            },
                                            children: (0, __TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$web__Application$2f$luxemart$2f$src$2f$lib$2f$utils$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["formatPrice"])(product.comparePrice)
                                        }, void 0, false, {
                                            fileName: "[project]/Downloads/web Application/luxemart/src/app/products/[id]/page.tsx",
                                            lineNumber: 133,
                                            columnNumber: 33
                                        }, this),
                                        product.discount > 0 && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$web__Application$2f$luxemart$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                            className: "px-3 py-1 rounded-full text-sm font-semibold text-white bg-[var(--color-success)]",
                                            children: [
                                                "Save ",
                                                (0, __TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$web__Application$2f$luxemart$2f$src$2f$lib$2f$utils$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["formatPrice"])((product.comparePrice || product.price) - product.price)
                                            ]
                                        }, void 0, true, {
                                            fileName: "[project]/Downloads/web Application/luxemart/src/app/products/[id]/page.tsx",
                                            lineNumber: 136,
                                            columnNumber: 33
                                        }, this)
                                    ]
                                }, void 0, true, {
                                    fileName: "[project]/Downloads/web Application/luxemart/src/app/products/[id]/page.tsx",
                                    lineNumber: 130,
                                    columnNumber: 25
                                }, this),
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$web__Application$2f$luxemart$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                    className: "text-base mb-8 leading-relaxed",
                                    style: {
                                        color: "var(--text-secondary)"
                                    },
                                    children: product.shortDescription
                                }, void 0, false, {
                                    fileName: "[project]/Downloads/web Application/luxemart/src/app/products/[id]/page.tsx",
                                    lineNumber: 142,
                                    columnNumber: 25
                                }, this),
                                product.colors.length > 0 && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$web__Application$2f$luxemart$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                    className: "mb-6",
                                    children: [
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$web__Application$2f$luxemart$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                            className: "text-sm font-semibold mb-3",
                                            style: {
                                                color: "var(--text-primary)"
                                            },
                                            children: [
                                                "Color: ",
                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$web__Application$2f$luxemart$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                    style: {
                                                        color: "var(--text-secondary)"
                                                    },
                                                    children: product.colors[selectedColor]?.name
                                                }, void 0, false, {
                                                    fileName: "[project]/Downloads/web Application/luxemart/src/app/products/[id]/page.tsx",
                                                    lineNumber: 148,
                                                    columnNumber: 44
                                                }, this)
                                            ]
                                        }, void 0, true, {
                                            fileName: "[project]/Downloads/web Application/luxemart/src/app/products/[id]/page.tsx",
                                            lineNumber: 147,
                                            columnNumber: 33
                                        }, this),
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$web__Application$2f$luxemart$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                            className: "flex gap-3",
                                            children: product.colors.map((c, i)=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$web__Application$2f$luxemart$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                                                    onClick: ()=>setSelectedColor(i),
                                                    className: "w-10 h-10 rounded-full transition-all",
                                                    style: {
                                                        background: c.hex,
                                                        border: selectedColor === i ? "3px solid var(--color-primary)" : "3px solid var(--border-color)",
                                                        boxShadow: selectedColor === i ? "0 0 0 2px var(--bg-primary)" : "none"
                                                    },
                                                    "aria-label": c.name
                                                }, i, false, {
                                                    fileName: "[project]/Downloads/web Application/luxemart/src/app/products/[id]/page.tsx",
                                                    lineNumber: 152,
                                                    columnNumber: 41
                                                }, this))
                                        }, void 0, false, {
                                            fileName: "[project]/Downloads/web Application/luxemart/src/app/products/[id]/page.tsx",
                                            lineNumber: 150,
                                            columnNumber: 33
                                        }, this)
                                    ]
                                }, void 0, true, {
                                    fileName: "[project]/Downloads/web Application/luxemart/src/app/products/[id]/page.tsx",
                                    lineNumber: 146,
                                    columnNumber: 29
                                }, this),
                                product.sizes.length > 0 && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$web__Application$2f$luxemart$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                    className: "mb-6",
                                    children: [
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$web__Application$2f$luxemart$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                            className: "text-sm font-semibold mb-3",
                                            style: {
                                                color: "var(--text-primary)"
                                            },
                                            children: "Size"
                                        }, void 0, false, {
                                            fileName: "[project]/Downloads/web Application/luxemart/src/app/products/[id]/page.tsx",
                                            lineNumber: 171,
                                            columnNumber: 33
                                        }, this),
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$web__Application$2f$luxemart$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                            className: "flex flex-wrap gap-3",
                                            children: product.sizes.map((s, i)=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$web__Application$2f$luxemart$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                                                    onClick: ()=>setSelectedSize(i),
                                                    className: "px-5 py-2.5 rounded-xl text-sm font-medium transition-all",
                                                    style: {
                                                        background: selectedSize === i ? "var(--gradient-accent)" : "var(--bg-glass)",
                                                        color: selectedSize === i ? "#fff" : "var(--text-secondary)",
                                                        border: `1px solid ${selectedSize === i ? "transparent" : "var(--border-color)"}`
                                                    },
                                                    children: s
                                                }, i, false, {
                                                    fileName: "[project]/Downloads/web Application/luxemart/src/app/products/[id]/page.tsx",
                                                    lineNumber: 174,
                                                    columnNumber: 41
                                                }, this))
                                        }, void 0, false, {
                                            fileName: "[project]/Downloads/web Application/luxemart/src/app/products/[id]/page.tsx",
                                            lineNumber: 172,
                                            columnNumber: 33
                                        }, this)
                                    ]
                                }, void 0, true, {
                                    fileName: "[project]/Downloads/web Application/luxemart/src/app/products/[id]/page.tsx",
                                    lineNumber: 170,
                                    columnNumber: 29
                                }, this),
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$web__Application$2f$luxemart$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                    className: "flex items-center gap-4 mb-6",
                                    children: [
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$web__Application$2f$luxemart$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                            className: "flex items-center rounded-xl overflow-hidden",
                                            style: {
                                                border: "1px solid var(--border-color)"
                                            },
                                            children: [
                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$web__Application$2f$luxemart$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                                                    onClick: ()=>setQuantity(Math.max(1, quantity - 1)),
                                                    className: "px-4 py-3 transition-colors",
                                                    style: {
                                                        color: "var(--text-secondary)"
                                                    },
                                                    children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$web__Application$2f$luxemart$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$web__Application$2f$luxemart$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$minus$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__Minus$3e$__["Minus"], {
                                                        size: 16
                                                    }, void 0, false, {
                                                        fileName: "[project]/Downloads/web Application/luxemart/src/app/products/[id]/page.tsx",
                                                        lineNumber: 202,
                                                        columnNumber: 37
                                                    }, this)
                                                }, void 0, false, {
                                                    fileName: "[project]/Downloads/web Application/luxemart/src/app/products/[id]/page.tsx",
                                                    lineNumber: 197,
                                                    columnNumber: 33
                                                }, this),
                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$web__Application$2f$luxemart$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                    className: "px-4 py-3 min-w-[50px] text-center font-medium",
                                                    style: {
                                                        color: "var(--text-primary)"
                                                    },
                                                    children: quantity
                                                }, void 0, false, {
                                                    fileName: "[project]/Downloads/web Application/luxemart/src/app/products/[id]/page.tsx",
                                                    lineNumber: 204,
                                                    columnNumber: 33
                                                }, this),
                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$web__Application$2f$luxemart$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                                                    onClick: ()=>setQuantity(Math.min(product.stock, quantity + 1)),
                                                    className: "px-4 py-3 transition-colors",
                                                    style: {
                                                        color: "var(--text-secondary)"
                                                    },
                                                    children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$web__Application$2f$luxemart$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$web__Application$2f$luxemart$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$plus$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__Plus$3e$__["Plus"], {
                                                        size: 16
                                                    }, void 0, false, {
                                                        fileName: "[project]/Downloads/web Application/luxemart/src/app/products/[id]/page.tsx",
                                                        lineNumber: 212,
                                                        columnNumber: 37
                                                    }, this)
                                                }, void 0, false, {
                                                    fileName: "[project]/Downloads/web Application/luxemart/src/app/products/[id]/page.tsx",
                                                    lineNumber: 207,
                                                    columnNumber: 33
                                                }, this)
                                            ]
                                        }, void 0, true, {
                                            fileName: "[project]/Downloads/web Application/luxemart/src/app/products/[id]/page.tsx",
                                            lineNumber: 193,
                                            columnNumber: 29
                                        }, this),
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$web__Application$2f$luxemart$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                                            onClick: handleAddToCart,
                                            className: "btn-primary flex items-center gap-2 flex-1",
                                            children: [
                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$web__Application$2f$luxemart$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$web__Application$2f$luxemart$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$shopping$2d$bag$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__ShoppingBag$3e$__["ShoppingBag"], {
                                                    size: 18
                                                }, void 0, false, {
                                                    fileName: "[project]/Downloads/web Application/luxemart/src/app/products/[id]/page.tsx",
                                                    lineNumber: 217,
                                                    columnNumber: 33
                                                }, this),
                                                "Add to Cart"
                                            ]
                                        }, void 0, true, {
                                            fileName: "[project]/Downloads/web Application/luxemart/src/app/products/[id]/page.tsx",
                                            lineNumber: 216,
                                            columnNumber: 29
                                        }, this),
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$web__Application$2f$luxemart$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                                            onClick: ()=>toggleWishlist(product._id),
                                            className: "p-3.5 rounded-xl transition-all",
                                            style: {
                                                border: "1px solid var(--border-color)",
                                                color: isWished ? "#ef4444" : "var(--text-secondary)"
                                            },
                                            children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$web__Application$2f$luxemart$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$web__Application$2f$luxemart$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$heart$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__Heart$3e$__["Heart"], {
                                                size: 20,
                                                fill: isWished ? "#ef4444" : "none"
                                            }, void 0, false, {
                                                fileName: "[project]/Downloads/web Application/luxemart/src/app/products/[id]/page.tsx",
                                                lineNumber: 229,
                                                columnNumber: 33
                                            }, this)
                                        }, void 0, false, {
                                            fileName: "[project]/Downloads/web Application/luxemart/src/app/products/[id]/page.tsx",
                                            lineNumber: 221,
                                            columnNumber: 29
                                        }, this)
                                    ]
                                }, void 0, true, {
                                    fileName: "[project]/Downloads/web Application/luxemart/src/app/products/[id]/page.tsx",
                                    lineNumber: 192,
                                    columnNumber: 25
                                }, this),
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$web__Application$2f$luxemart$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$web__Application$2f$luxemart$2f$node_modules$2f$next$2f$dist$2f$client$2f$app$2d$dir$2f$link$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["default"], {
                                    href: "/checkout",
                                    onClick: handleAddToCart,
                                    className: "btn-secondary w-full text-center block mb-8",
                                    children: "Buy Now"
                                }, void 0, false, {
                                    fileName: "[project]/Downloads/web Application/luxemart/src/app/products/[id]/page.tsx",
                                    lineNumber: 234,
                                    columnNumber: 25
                                }, this),
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$web__Application$2f$luxemart$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                    className: "grid grid-cols-3 gap-4",
                                    children: [
                                        {
                                            icon: __TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$web__Application$2f$luxemart$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$truck$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__Truck$3e$__["Truck"],
                                            text: "Free Shipping"
                                        },
                                        {
                                            icon: __TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$web__Application$2f$luxemart$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$rotate$2d$ccw$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__RotateCcw$3e$__["RotateCcw"],
                                            text: "30-Day Returns"
                                        },
                                        {
                                            icon: __TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$web__Application$2f$luxemart$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$shield$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__Shield$3e$__["Shield"],
                                            text: "2-Year Warranty"
                                        }
                                    ].map((b)=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$web__Application$2f$luxemart$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                            className: "flex flex-col items-center gap-2 py-4 rounded-xl",
                                            style: {
                                                background: "var(--bg-glass)",
                                                border: "1px solid var(--border-color)"
                                            },
                                            children: [
                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$web__Application$2f$luxemart$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(b.icon, {
                                                    size: 20,
                                                    style: {
                                                        color: "var(--color-primary)"
                                                    }
                                                }, void 0, false, {
                                                    fileName: "[project]/Downloads/web Application/luxemart/src/app/products/[id]/page.tsx",
                                                    lineNumber: 250,
                                                    columnNumber: 37
                                                }, this),
                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$web__Application$2f$luxemart$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                    className: "text-xs font-medium text-center",
                                                    style: {
                                                        color: "var(--text-secondary)"
                                                    },
                                                    children: b.text
                                                }, void 0, false, {
                                                    fileName: "[project]/Downloads/web Application/luxemart/src/app/products/[id]/page.tsx",
                                                    lineNumber: 251,
                                                    columnNumber: 37
                                                }, this)
                                            ]
                                        }, b.text, true, {
                                            fileName: "[project]/Downloads/web Application/luxemart/src/app/products/[id]/page.tsx",
                                            lineNumber: 245,
                                            columnNumber: 33
                                        }, this))
                                }, void 0, false, {
                                    fileName: "[project]/Downloads/web Application/luxemart/src/app/products/[id]/page.tsx",
                                    lineNumber: 239,
                                    columnNumber: 25
                                }, this)
                            ]
                        }, void 0, true, {
                            fileName: "[project]/Downloads/web Application/luxemart/src/app/products/[id]/page.tsx",
                            lineNumber: 113,
                            columnNumber: 21
                        }, this)
                    ]
                }, void 0, true, {
                    fileName: "[project]/Downloads/web Application/luxemart/src/app/products/[id]/page.tsx",
                    lineNumber: 77,
                    columnNumber: 17
                }, this),
                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$web__Application$2f$luxemart$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                    className: "mt-16",
                    children: [
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$web__Application$2f$luxemart$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                            className: "flex gap-1 mb-8",
                            style: {
                                borderBottom: "1px solid var(--border-color)"
                            },
                            children: [
                                "description",
                                "specs",
                                "reviews"
                            ].map((tab)=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$web__Application$2f$luxemart$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                                    onClick: ()=>setActiveTab(tab),
                                    className: "px-6 py-4 text-sm font-semibold capitalize transition-all relative",
                                    style: {
                                        color: activeTab === tab ? "var(--text-primary)" : "var(--text-tertiary)"
                                    },
                                    children: [
                                        tab === "specs" ? "Specifications" : tab,
                                        activeTab === tab && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$web__Application$2f$luxemart$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$web__Application$2f$luxemart$2f$node_modules$2f$framer$2d$motion$2f$dist$2f$es$2f$render$2f$components$2f$motion$2f$proxy$2e$mjs__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["motion"].div, {
                                            layoutId: "activeTab",
                                            className: "absolute bottom-0 left-0 right-0 h-0.5",
                                            style: {
                                                background: "var(--color-primary)"
                                            }
                                        }, void 0, false, {
                                            fileName: "[project]/Downloads/web Application/luxemart/src/app/products/[id]/page.tsx",
                                            lineNumber: 270,
                                            columnNumber: 37
                                        }, this)
                                    ]
                                }, tab, true, {
                                    fileName: "[project]/Downloads/web Application/luxemart/src/app/products/[id]/page.tsx",
                                    lineNumber: 262,
                                    columnNumber: 29
                                }, this))
                        }, void 0, false, {
                            fileName: "[project]/Downloads/web Application/luxemart/src/app/products/[id]/page.tsx",
                            lineNumber: 260,
                            columnNumber: 21
                        }, this),
                        activeTab === "description" && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$web__Application$2f$luxemart$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                            className: "max-w-3xl",
                            children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$web__Application$2f$luxemart$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                className: "text-base leading-relaxed",
                                style: {
                                    color: "var(--text-secondary)"
                                },
                                children: product.description
                            }, void 0, false, {
                                fileName: "[project]/Downloads/web Application/luxemart/src/app/products/[id]/page.tsx",
                                lineNumber: 278,
                                columnNumber: 29
                            }, this)
                        }, void 0, false, {
                            fileName: "[project]/Downloads/web Application/luxemart/src/app/products/[id]/page.tsx",
                            lineNumber: 277,
                            columnNumber: 25
                        }, this),
                        activeTab === "specs" && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$web__Application$2f$luxemart$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                            className: "max-w-2xl",
                            children: product.specifications.map((spec, i)=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$web__Application$2f$luxemart$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                    className: "flex py-4",
                                    style: {
                                        borderBottom: "1px solid var(--border-color)"
                                    },
                                    children: [
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$web__Application$2f$luxemart$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                            className: "w-48 text-sm font-medium shrink-0",
                                            style: {
                                                color: "var(--text-primary)"
                                            },
                                            children: spec.key
                                        }, void 0, false, {
                                            fileName: "[project]/Downloads/web Application/luxemart/src/app/products/[id]/page.tsx",
                                            lineNumber: 290,
                                            columnNumber: 37
                                        }, this),
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$web__Application$2f$luxemart$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                            className: "text-sm",
                                            style: {
                                                color: "var(--text-secondary)"
                                            },
                                            children: spec.value
                                        }, void 0, false, {
                                            fileName: "[project]/Downloads/web Application/luxemart/src/app/products/[id]/page.tsx",
                                            lineNumber: 291,
                                            columnNumber: 37
                                        }, this)
                                    ]
                                }, i, true, {
                                    fileName: "[project]/Downloads/web Application/luxemart/src/app/products/[id]/page.tsx",
                                    lineNumber: 285,
                                    columnNumber: 33
                                }, this))
                        }, void 0, false, {
                            fileName: "[project]/Downloads/web Application/luxemart/src/app/products/[id]/page.tsx",
                            lineNumber: 283,
                            columnNumber: 25
                        }, this),
                        activeTab === "reviews" && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$web__Application$2f$luxemart$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                            className: "max-w-3xl",
                            children: product.reviews.length === 0 ? /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$web__Application$2f$luxemart$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                style: {
                                    color: "var(--text-secondary)"
                                },
                                children: "No reviews yet. Be the first to review this product!"
                            }, void 0, false, {
                                fileName: "[project]/Downloads/web Application/luxemart/src/app/products/[id]/page.tsx",
                                lineNumber: 300,
                                columnNumber: 33
                            }, this) : product.reviews.map((r, i)=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$web__Application$2f$luxemart$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                    className: "py-6",
                                    style: {
                                        borderBottom: "1px solid var(--border-color)"
                                    },
                                    children: [
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$web__Application$2f$luxemart$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                            className: "flex items-center gap-3 mb-2",
                                            children: [
                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$web__Application$2f$luxemart$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                    className: "w-10 h-10 rounded-full flex items-center justify-center text-sm font-bold text-white",
                                                    style: {
                                                        background: "var(--gradient-accent)"
                                                    },
                                                    children: r.userName[0]
                                                }, void 0, false, {
                                                    fileName: "[project]/Downloads/web Application/luxemart/src/app/products/[id]/page.tsx",
                                                    lineNumber: 305,
                                                    columnNumber: 45
                                                }, this),
                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$web__Application$2f$luxemart$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                    children: [
                                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$web__Application$2f$luxemart$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                                            className: "text-sm font-semibold",
                                                            style: {
                                                                color: "var(--text-primary)"
                                                            },
                                                            children: r.userName
                                                        }, void 0, false, {
                                                            fileName: "[project]/Downloads/web Application/luxemart/src/app/products/[id]/page.tsx",
                                                            lineNumber: 309,
                                                            columnNumber: 49
                                                        }, this),
                                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$web__Application$2f$luxemart$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                            className: "flex gap-0.5",
                                                            children: Array.from({
                                                                length: 5
                                                            }).map((_, j)=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$web__Application$2f$luxemart$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$web__Application$2f$luxemart$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$star$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__Star$3e$__["Star"], {
                                                                    size: 12,
                                                                    fill: j < r.rating ? "#f59e0b" : "none",
                                                                    stroke: j < r.rating ? "#f59e0b" : "var(--text-tertiary)"
                                                                }, j, false, {
                                                                    fileName: "[project]/Downloads/web Application/luxemart/src/app/products/[id]/page.tsx",
                                                                    lineNumber: 312,
                                                                    columnNumber: 57
                                                                }, this))
                                                        }, void 0, false, {
                                                            fileName: "[project]/Downloads/web Application/luxemart/src/app/products/[id]/page.tsx",
                                                            lineNumber: 310,
                                                            columnNumber: 49
                                                        }, this)
                                                    ]
                                                }, void 0, true, {
                                                    fileName: "[project]/Downloads/web Application/luxemart/src/app/products/[id]/page.tsx",
                                                    lineNumber: 308,
                                                    columnNumber: 45
                                                }, this),
                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$web__Application$2f$luxemart$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                    className: "text-xs ml-auto",
                                                    style: {
                                                        color: "var(--text-tertiary)"
                                                    },
                                                    children: r.createdAt
                                                }, void 0, false, {
                                                    fileName: "[project]/Downloads/web Application/luxemart/src/app/products/[id]/page.tsx",
                                                    lineNumber: 316,
                                                    columnNumber: 45
                                                }, this)
                                            ]
                                        }, void 0, true, {
                                            fileName: "[project]/Downloads/web Application/luxemart/src/app/products/[id]/page.tsx",
                                            lineNumber: 304,
                                            columnNumber: 41
                                        }, this),
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$web__Application$2f$luxemart$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("h4", {
                                            className: "font-semibold text-sm mb-1",
                                            style: {
                                                color: "var(--text-primary)"
                                            },
                                            children: r.title
                                        }, void 0, false, {
                                            fileName: "[project]/Downloads/web Application/luxemart/src/app/products/[id]/page.tsx",
                                            lineNumber: 318,
                                            columnNumber: 41
                                        }, this),
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$web__Application$2f$luxemart$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                            className: "text-sm",
                                            style: {
                                                color: "var(--text-secondary)"
                                            },
                                            children: r.comment
                                        }, void 0, false, {
                                            fileName: "[project]/Downloads/web Application/luxemart/src/app/products/[id]/page.tsx",
                                            lineNumber: 319,
                                            columnNumber: 41
                                        }, this)
                                    ]
                                }, i, true, {
                                    fileName: "[project]/Downloads/web Application/luxemart/src/app/products/[id]/page.tsx",
                                    lineNumber: 303,
                                    columnNumber: 37
                                }, this))
                        }, void 0, false, {
                            fileName: "[project]/Downloads/web Application/luxemart/src/app/products/[id]/page.tsx",
                            lineNumber: 298,
                            columnNumber: 25
                        }, this)
                    ]
                }, void 0, true, {
                    fileName: "[project]/Downloads/web Application/luxemart/src/app/products/[id]/page.tsx",
                    lineNumber: 259,
                    columnNumber: 17
                }, this),
                relatedProducts.length > 0 && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$web__Application$2f$luxemart$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                    className: "mt-20",
                    children: [
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$web__Application$2f$luxemart$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("h2", {
                            className: "text-2xl font-bold mb-8",
                            style: {
                                fontFamily: "var(--font-display)",
                                color: "var(--text-primary)"
                            },
                            children: "You May Also Like"
                        }, void 0, false, {
                            fileName: "[project]/Downloads/web Application/luxemart/src/app/products/[id]/page.tsx",
                            lineNumber: 330,
                            columnNumber: 25
                        }, this),
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$web__Application$2f$luxemart$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                            className: "grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6",
                            children: relatedProducts.map((rp)=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$web__Application$2f$luxemart$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$web__Application$2f$luxemart$2f$node_modules$2f$next$2f$dist$2f$client$2f$app$2d$dir$2f$link$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["default"], {
                                    href: `/products/${rp.slug}`,
                                    className: "premium-card overflow-hidden group",
                                    children: [
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$web__Application$2f$luxemart$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                            className: "relative aspect-square overflow-hidden",
                                            children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$web__Application$2f$luxemart$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$web__Application$2f$luxemart$2f$node_modules$2f$next$2f$image$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["default"], {
                                                src: rp.thumbnail,
                                                alt: rp.name,
                                                fill: true,
                                                className: "object-cover transition-transform duration-500 group-hover:scale-110",
                                                sizes: "25vw"
                                            }, void 0, false, {
                                                fileName: "[project]/Downloads/web Application/luxemart/src/app/products/[id]/page.tsx",
                                                lineNumber: 337,
                                                columnNumber: 41
                                            }, this)
                                        }, void 0, false, {
                                            fileName: "[project]/Downloads/web Application/luxemart/src/app/products/[id]/page.tsx",
                                            lineNumber: 336,
                                            columnNumber: 37
                                        }, this),
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$web__Application$2f$luxemart$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                            className: "p-4",
                                            children: [
                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$web__Application$2f$luxemart$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("h3", {
                                                    className: "font-semibold text-sm mb-1 line-clamp-1",
                                                    style: {
                                                        color: "var(--text-primary)"
                                                    },
                                                    children: rp.name
                                                }, void 0, false, {
                                                    fileName: "[project]/Downloads/web Application/luxemart/src/app/products/[id]/page.tsx",
                                                    lineNumber: 340,
                                                    columnNumber: 41
                                                }, this),
                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$web__Application$2f$luxemart$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                    className: "text-sm font-bold",
                                                    style: {
                                                        color: "var(--text-primary)"
                                                    },
                                                    children: (0, __TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$web__Application$2f$luxemart$2f$src$2f$lib$2f$utils$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["formatPrice"])(rp.price)
                                                }, void 0, false, {
                                                    fileName: "[project]/Downloads/web Application/luxemart/src/app/products/[id]/page.tsx",
                                                    lineNumber: 341,
                                                    columnNumber: 41
                                                }, this)
                                            ]
                                        }, void 0, true, {
                                            fileName: "[project]/Downloads/web Application/luxemart/src/app/products/[id]/page.tsx",
                                            lineNumber: 339,
                                            columnNumber: 37
                                        }, this)
                                    ]
                                }, rp._id, true, {
                                    fileName: "[project]/Downloads/web Application/luxemart/src/app/products/[id]/page.tsx",
                                    lineNumber: 335,
                                    columnNumber: 33
                                }, this))
                        }, void 0, false, {
                            fileName: "[project]/Downloads/web Application/luxemart/src/app/products/[id]/page.tsx",
                            lineNumber: 333,
                            columnNumber: 25
                        }, this)
                    ]
                }, void 0, true, {
                    fileName: "[project]/Downloads/web Application/luxemart/src/app/products/[id]/page.tsx",
                    lineNumber: 329,
                    columnNumber: 21
                }, this)
            ]
        }, void 0, true, {
            fileName: "[project]/Downloads/web Application/luxemart/src/app/products/[id]/page.tsx",
            lineNumber: 67,
            columnNumber: 13
        }, this)
    }, void 0, false, {
        fileName: "[project]/Downloads/web Application/luxemart/src/app/products/[id]/page.tsx",
        lineNumber: 66,
        columnNumber: 9
    }, this);
}
}),
];

//# sourceMappingURL=Downloads_web%20Application_luxemart_src_2606dbdd._.js.map