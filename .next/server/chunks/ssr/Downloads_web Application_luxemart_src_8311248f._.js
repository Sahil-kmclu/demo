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
"[project]/Downloads/web Application/luxemart/src/app/account/page.tsx [app-ssr] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "default",
    ()=>AccountPage
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$web__Application$2f$luxemart$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/Downloads/web Application/luxemart/node_modules/next/dist/server/route-modules/app-page/vendored/ssr/react-jsx-dev-runtime.js [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$web__Application$2f$luxemart$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/Downloads/web Application/luxemart/node_modules/next/dist/server/route-modules/app-page/vendored/ssr/react.js [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$web__Application$2f$luxemart$2f$node_modules$2f$framer$2d$motion$2f$dist$2f$es$2f$render$2f$components$2f$motion$2f$proxy$2e$mjs__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/Downloads/web Application/luxemart/node_modules/framer-motion/dist/es/render/components/motion/proxy.mjs [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$web__Application$2f$luxemart$2f$node_modules$2f$next$2f$dist$2f$client$2f$app$2d$dir$2f$link$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/Downloads/web Application/luxemart/node_modules/next/dist/client/app-dir/link.js [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$web__Application$2f$luxemart$2f$node_modules$2f$next$2f$image$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/Downloads/web Application/luxemart/node_modules/next/image.js [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$web__Application$2f$luxemart$2f$node_modules$2f$next$2f$navigation$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/Downloads/web Application/luxemart/node_modules/next/navigation.js [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$web__Application$2f$luxemart$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$user$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__User$3e$__ = __turbopack_context__.i("[project]/Downloads/web Application/luxemart/node_modules/lucide-react/dist/esm/icons/user.js [app-ssr] (ecmascript) <export default as User>");
var __TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$web__Application$2f$luxemart$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$package$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__Package$3e$__ = __turbopack_context__.i("[project]/Downloads/web Application/luxemart/node_modules/lucide-react/dist/esm/icons/package.js [app-ssr] (ecmascript) <export default as Package>");
var __TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$web__Application$2f$luxemart$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$heart$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__Heart$3e$__ = __turbopack_context__.i("[project]/Downloads/web Application/luxemart/node_modules/lucide-react/dist/esm/icons/heart.js [app-ssr] (ecmascript) <export default as Heart>");
var __TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$web__Application$2f$luxemart$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$settings$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__Settings$3e$__ = __turbopack_context__.i("[project]/Downloads/web Application/luxemart/node_modules/lucide-react/dist/esm/icons/settings.js [app-ssr] (ecmascript) <export default as Settings>");
var __TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$web__Application$2f$luxemart$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$log$2d$out$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__LogOut$3e$__ = __turbopack_context__.i("[project]/Downloads/web Application/luxemart/node_modules/lucide-react/dist/esm/icons/log-out.js [app-ssr] (ecmascript) <export default as LogOut>");
var __TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$web__Application$2f$luxemart$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$map$2d$pin$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__MapPin$3e$__ = __turbopack_context__.i("[project]/Downloads/web Application/luxemart/node_modules/lucide-react/dist/esm/icons/map-pin.js [app-ssr] (ecmascript) <export default as MapPin>");
var __TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$web__Application$2f$luxemart$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$chevron$2d$right$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__ChevronRight$3e$__ = __turbopack_context__.i("[project]/Downloads/web Application/luxemart/node_modules/lucide-react/dist/esm/icons/chevron-right.js [app-ssr] (ecmascript) <export default as ChevronRight>");
var __TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$web__Application$2f$luxemart$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$star$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__Star$3e$__ = __turbopack_context__.i("[project]/Downloads/web Application/luxemart/node_modules/lucide-react/dist/esm/icons/star.js [app-ssr] (ecmascript) <export default as Star>");
var __TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$web__Application$2f$luxemart$2f$src$2f$store$2f$cartStore$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/Downloads/web Application/luxemart/src/store/cartStore.ts [app-ssr] (ecmascript)");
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
;
;
;
function AccountPage() {
    const router = (0, __TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$web__Application$2f$luxemart$2f$node_modules$2f$next$2f$navigation$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useRouter"])();
    const searchParams = (0, __TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$web__Application$2f$luxemart$2f$node_modules$2f$next$2f$navigation$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useSearchParams"])();
    const tabParam = searchParams.get("tab");
    const [activeTab, setActiveTab] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$web__Application$2f$luxemart$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useState"])(tabParam || "profile");
    const [user, setUser] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$web__Application$2f$luxemart$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useState"])(null);
    const wishlist = (0, __TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$web__Application$2f$luxemart$2f$src$2f$store$2f$cartStore$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useCartStore"])((s)=>s.wishlist);
    const toggleWishlist = (0, __TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$web__Application$2f$luxemart$2f$src$2f$store$2f$cartStore$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useCartStore"])((s)=>s.toggleWishlist);
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$web__Application$2f$luxemart$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useEffect"])(()=>{
        const stored = localStorage.getItem("luxemart-user");
        if (stored) {
            setUser(JSON.parse(stored));
        }
    }, []);
    const handleLogout = ()=>{
        localStorage.removeItem("luxemart-token");
        localStorage.removeItem("luxemart-user");
        router.push("/login");
    };
    const wishlistProducts = __TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$web__Application$2f$luxemart$2f$src$2f$data$2f$products$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["products"].filter((p)=>wishlist.includes(p._id));
    const tabs = [
        {
            id: "profile",
            name: "Profile",
            icon: __TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$web__Application$2f$luxemart$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$user$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__User$3e$__["User"]
        },
        {
            id: "orders",
            name: "Orders",
            icon: __TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$web__Application$2f$luxemart$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$package$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__Package$3e$__["Package"]
        },
        {
            id: "wishlist",
            name: "Wishlist",
            icon: __TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$web__Application$2f$luxemart$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$heart$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__Heart$3e$__["Heart"]
        },
        {
            id: "addresses",
            name: "Addresses",
            icon: __TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$web__Application$2f$luxemart$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$map$2d$pin$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__MapPin$3e$__["MapPin"]
        },
        {
            id: "settings",
            name: "Settings",
            icon: __TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$web__Application$2f$luxemart$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$settings$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__Settings$3e$__["Settings"]
        }
    ];
    const mockOrders = [
        {
            id: "LXM-28374651",
            date: "Mar 5, 2026",
            status: "Delivered",
            total: 449.98,
            items: 2
        },
        {
            id: "LXM-19284756",
            date: "Feb 28, 2026",
            status: "Shipped",
            total: 599.99,
            items: 1
        },
        {
            id: "LXM-47382916",
            date: "Feb 15, 2026",
            status: "Processing",
            total: 189.99,
            items: 1
        }
    ];
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$web__Application$2f$luxemart$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
        className: "min-h-screen pt-24",
        style: {
            background: "var(--bg-primary)"
        },
        children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$web__Application$2f$luxemart$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
            className: "container-custom py-8",
            children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$web__Application$2f$luxemart$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                className: "grid grid-cols-1 lg:grid-cols-4 gap-8",
                children: [
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$web__Application$2f$luxemart$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                        children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$web__Application$2f$luxemart$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                            className: "premium-card p-6",
                            children: [
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$web__Application$2f$luxemart$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                    className: "text-center mb-6",
                                    children: [
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$web__Application$2f$luxemart$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                            className: "w-20 h-20 rounded-full mx-auto mb-3 flex items-center justify-center text-2xl font-bold text-white",
                                            style: {
                                                background: "var(--gradient-accent)"
                                            },
                                            children: user?.name?.[0] || "U"
                                        }, void 0, false, {
                                            fileName: "[project]/Downloads/web Application/luxemart/src/app/account/page.tsx",
                                            lineNumber: 68,
                                            columnNumber: 33
                                        }, this),
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$web__Application$2f$luxemart$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("h3", {
                                            className: "font-semibold",
                                            style: {
                                                color: "var(--text-primary)"
                                            },
                                            children: user?.name || "Guest"
                                        }, void 0, false, {
                                            fileName: "[project]/Downloads/web Application/luxemart/src/app/account/page.tsx",
                                            lineNumber: 71,
                                            columnNumber: 33
                                        }, this),
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$web__Application$2f$luxemart$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                            className: "text-sm",
                                            style: {
                                                color: "var(--text-tertiary)"
                                            },
                                            children: user?.email || "Not signed in"
                                        }, void 0, false, {
                                            fileName: "[project]/Downloads/web Application/luxemart/src/app/account/page.tsx",
                                            lineNumber: 72,
                                            columnNumber: 33
                                        }, this)
                                    ]
                                }, void 0, true, {
                                    fileName: "[project]/Downloads/web Application/luxemart/src/app/account/page.tsx",
                                    lineNumber: 67,
                                    columnNumber: 29
                                }, this),
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$web__Application$2f$luxemart$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("nav", {
                                    className: "space-y-1",
                                    children: [
                                        tabs.map((tab)=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$web__Application$2f$luxemart$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                                                onClick: ()=>setActiveTab(tab.id),
                                                className: "w-full flex items-center gap-3 px-4 py-3 rounded-xl text-sm font-medium transition-all text-left",
                                                style: {
                                                    background: activeTab === tab.id ? "var(--bg-card-hover)" : "transparent",
                                                    color: activeTab === tab.id ? "var(--text-primary)" : "var(--text-secondary)"
                                                },
                                                children: [
                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$web__Application$2f$luxemart$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(tab.icon, {
                                                        size: 18
                                                    }, void 0, false, {
                                                        fileName: "[project]/Downloads/web Application/luxemart/src/app/account/page.tsx",
                                                        lineNumber: 86,
                                                        columnNumber: 41
                                                    }, this),
                                                    tab.name,
                                                    tab.id === "wishlist" && wishlist.length > 0 && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$web__Application$2f$luxemart$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                        className: "ml-auto text-xs px-2 py-0.5 rounded-full",
                                                        style: {
                                                            background: "var(--color-primary)",
                                                            color: "white"
                                                        },
                                                        children: wishlist.length
                                                    }, void 0, false, {
                                                        fileName: "[project]/Downloads/web Application/luxemart/src/app/account/page.tsx",
                                                        lineNumber: 89,
                                                        columnNumber: 45
                                                    }, this)
                                                ]
                                            }, tab.id, true, {
                                                fileName: "[project]/Downloads/web Application/luxemart/src/app/account/page.tsx",
                                                lineNumber: 77,
                                                columnNumber: 37
                                            }, this)),
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$web__Application$2f$luxemart$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                                            onClick: handleLogout,
                                            className: "w-full flex items-center gap-3 px-4 py-3 rounded-xl text-sm font-medium transition-colors text-left",
                                            style: {
                                                color: "var(--color-error)"
                                            },
                                            children: [
                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$web__Application$2f$luxemart$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$web__Application$2f$luxemart$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$log$2d$out$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__LogOut$3e$__["LogOut"], {
                                                    size: 18
                                                }, void 0, false, {
                                                    fileName: "[project]/Downloads/web Application/luxemart/src/app/account/page.tsx",
                                                    lineNumber: 100,
                                                    columnNumber: 37
                                                }, this),
                                                "Sign Out"
                                            ]
                                        }, void 0, true, {
                                            fileName: "[project]/Downloads/web Application/luxemart/src/app/account/page.tsx",
                                            lineNumber: 95,
                                            columnNumber: 33
                                        }, this)
                                    ]
                                }, void 0, true, {
                                    fileName: "[project]/Downloads/web Application/luxemart/src/app/account/page.tsx",
                                    lineNumber: 75,
                                    columnNumber: 29
                                }, this)
                            ]
                        }, void 0, true, {
                            fileName: "[project]/Downloads/web Application/luxemart/src/app/account/page.tsx",
                            lineNumber: 66,
                            columnNumber: 25
                        }, this)
                    }, void 0, false, {
                        fileName: "[project]/Downloads/web Application/luxemart/src/app/account/page.tsx",
                        lineNumber: 65,
                        columnNumber: 21
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$web__Application$2f$luxemart$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                        className: "lg:col-span-3",
                        children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$web__Application$2f$luxemart$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$web__Application$2f$luxemart$2f$node_modules$2f$framer$2d$motion$2f$dist$2f$es$2f$render$2f$components$2f$motion$2f$proxy$2e$mjs__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["motion"].div, {
                            initial: {
                                opacity: 0,
                                y: 10
                            },
                            animate: {
                                opacity: 1,
                                y: 0
                            },
                            transition: {
                                duration: 0.3
                            },
                            children: [
                                activeTab === "profile" && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$web__Application$2f$luxemart$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                    className: "premium-card p-6 md:p-8",
                                    children: [
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$web__Application$2f$luxemart$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("h2", {
                                            className: "text-xl font-bold mb-6",
                                            style: {
                                                fontFamily: "var(--font-display)",
                                                color: "var(--text-primary)"
                                            },
                                            children: "Profile Information"
                                        }, void 0, false, {
                                            fileName: "[project]/Downloads/web Application/luxemart/src/app/account/page.tsx",
                                            lineNumber: 113,
                                            columnNumber: 37
                                        }, this),
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$web__Application$2f$luxemart$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                            className: "grid grid-cols-1 sm:grid-cols-2 gap-4",
                                            children: [
                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$web__Application$2f$luxemart$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                    children: [
                                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$web__Application$2f$luxemart$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("label", {
                                                            className: "text-sm font-medium mb-1 block",
                                                            style: {
                                                                color: "var(--text-secondary)"
                                                            },
                                                            children: "Full Name"
                                                        }, void 0, false, {
                                                            fileName: "[project]/Downloads/web Application/luxemart/src/app/account/page.tsx",
                                                            lineNumber: 116,
                                                            columnNumber: 45
                                                        }, this),
                                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$web__Application$2f$luxemart$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("input", {
                                                            type: "text",
                                                            defaultValue: user?.name || "",
                                                            className: "w-full px-4 py-3 rounded-xl outline-none text-sm",
                                                            style: {
                                                                background: "var(--bg-tertiary)",
                                                                color: "var(--text-primary)",
                                                                border: "1px solid var(--border-color)"
                                                            }
                                                        }, void 0, false, {
                                                            fileName: "[project]/Downloads/web Application/luxemart/src/app/account/page.tsx",
                                                            lineNumber: 117,
                                                            columnNumber: 45
                                                        }, this)
                                                    ]
                                                }, void 0, true, {
                                                    fileName: "[project]/Downloads/web Application/luxemart/src/app/account/page.tsx",
                                                    lineNumber: 115,
                                                    columnNumber: 41
                                                }, this),
                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$web__Application$2f$luxemart$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                    children: [
                                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$web__Application$2f$luxemart$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("label", {
                                                            className: "text-sm font-medium mb-1 block",
                                                            style: {
                                                                color: "var(--text-secondary)"
                                                            },
                                                            children: "Email"
                                                        }, void 0, false, {
                                                            fileName: "[project]/Downloads/web Application/luxemart/src/app/account/page.tsx",
                                                            lineNumber: 120,
                                                            columnNumber: 45
                                                        }, this),
                                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$web__Application$2f$luxemart$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("input", {
                                                            type: "email",
                                                            defaultValue: user?.email || "",
                                                            className: "w-full px-4 py-3 rounded-xl outline-none text-sm",
                                                            style: {
                                                                background: "var(--bg-tertiary)",
                                                                color: "var(--text-primary)",
                                                                border: "1px solid var(--border-color)"
                                                            }
                                                        }, void 0, false, {
                                                            fileName: "[project]/Downloads/web Application/luxemart/src/app/account/page.tsx",
                                                            lineNumber: 121,
                                                            columnNumber: 45
                                                        }, this)
                                                    ]
                                                }, void 0, true, {
                                                    fileName: "[project]/Downloads/web Application/luxemart/src/app/account/page.tsx",
                                                    lineNumber: 119,
                                                    columnNumber: 41
                                                }, this),
                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$web__Application$2f$luxemart$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                    children: [
                                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$web__Application$2f$luxemart$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("label", {
                                                            className: "text-sm font-medium mb-1 block",
                                                            style: {
                                                                color: "var(--text-secondary)"
                                                            },
                                                            children: "Phone"
                                                        }, void 0, false, {
                                                            fileName: "[project]/Downloads/web Application/luxemart/src/app/account/page.tsx",
                                                            lineNumber: 124,
                                                            columnNumber: 45
                                                        }, this),
                                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$web__Application$2f$luxemart$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("input", {
                                                            type: "tel",
                                                            placeholder: "+1 (555) 000-0000",
                                                            className: "w-full px-4 py-3 rounded-xl outline-none text-sm",
                                                            style: {
                                                                background: "var(--bg-tertiary)",
                                                                color: "var(--text-primary)",
                                                                border: "1px solid var(--border-color)"
                                                            }
                                                        }, void 0, false, {
                                                            fileName: "[project]/Downloads/web Application/luxemart/src/app/account/page.tsx",
                                                            lineNumber: 125,
                                                            columnNumber: 45
                                                        }, this)
                                                    ]
                                                }, void 0, true, {
                                                    fileName: "[project]/Downloads/web Application/luxemart/src/app/account/page.tsx",
                                                    lineNumber: 123,
                                                    columnNumber: 41
                                                }, this)
                                            ]
                                        }, void 0, true, {
                                            fileName: "[project]/Downloads/web Application/luxemart/src/app/account/page.tsx",
                                            lineNumber: 114,
                                            columnNumber: 37
                                        }, this),
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$web__Application$2f$luxemart$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                                            className: "btn-primary mt-6",
                                            children: "Save Changes"
                                        }, void 0, false, {
                                            fileName: "[project]/Downloads/web Application/luxemart/src/app/account/page.tsx",
                                            lineNumber: 128,
                                            columnNumber: 37
                                        }, this)
                                    ]
                                }, void 0, true, {
                                    fileName: "[project]/Downloads/web Application/luxemart/src/app/account/page.tsx",
                                    lineNumber: 112,
                                    columnNumber: 33
                                }, this),
                                activeTab === "orders" && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$web__Application$2f$luxemart$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                    className: "space-y-4",
                                    children: [
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$web__Application$2f$luxemart$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("h2", {
                                            className: "text-xl font-bold",
                                            style: {
                                                fontFamily: "var(--font-display)",
                                                color: "var(--text-primary)"
                                            },
                                            children: "Order History"
                                        }, void 0, false, {
                                            fileName: "[project]/Downloads/web Application/luxemart/src/app/account/page.tsx",
                                            lineNumber: 135,
                                            columnNumber: 37
                                        }, this),
                                        mockOrders.map((order)=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$web__Application$2f$luxemart$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                className: "premium-card p-6 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4",
                                                children: [
                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$web__Application$2f$luxemart$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                        children: [
                                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$web__Application$2f$luxemart$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                                                className: "font-semibold",
                                                                style: {
                                                                    color: "var(--text-primary)"
                                                                },
                                                                children: [
                                                                    "#",
                                                                    order.id
                                                                ]
                                                            }, void 0, true, {
                                                                fileName: "[project]/Downloads/web Application/luxemart/src/app/account/page.tsx",
                                                                lineNumber: 139,
                                                                columnNumber: 49
                                                            }, this),
                                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$web__Application$2f$luxemart$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                                                className: "text-sm",
                                                                style: {
                                                                    color: "var(--text-tertiary)"
                                                                },
                                                                children: [
                                                                    order.date,
                                                                    " • ",
                                                                    order.items,
                                                                    " item",
                                                                    order.items > 1 ? "s" : ""
                                                                ]
                                                            }, void 0, true, {
                                                                fileName: "[project]/Downloads/web Application/luxemart/src/app/account/page.tsx",
                                                                lineNumber: 140,
                                                                columnNumber: 49
                                                            }, this)
                                                        ]
                                                    }, void 0, true, {
                                                        fileName: "[project]/Downloads/web Application/luxemart/src/app/account/page.tsx",
                                                        lineNumber: 138,
                                                        columnNumber: 45
                                                    }, this),
                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$web__Application$2f$luxemart$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                        className: "flex items-center gap-4",
                                                        children: [
                                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$web__Application$2f$luxemart$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                                className: "px-3 py-1 rounded-full text-xs font-medium",
                                                                style: {
                                                                    background: order.status === "Delivered" ? "rgba(16,185,129,0.1)" : order.status === "Shipped" ? "rgba(99,102,241,0.1)" : "rgba(245,158,11,0.1)",
                                                                    color: order.status === "Delivered" ? "var(--color-success)" : order.status === "Shipped" ? "var(--color-primary)" : "var(--color-warning)"
                                                                },
                                                                children: order.status
                                                            }, void 0, false, {
                                                                fileName: "[project]/Downloads/web Application/luxemart/src/app/account/page.tsx",
                                                                lineNumber: 143,
                                                                columnNumber: 49
                                                            }, this),
                                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$web__Application$2f$luxemart$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                                className: "font-bold",
                                                                style: {
                                                                    color: "var(--text-primary)"
                                                                },
                                                                children: (0, __TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$web__Application$2f$luxemart$2f$src$2f$lib$2f$utils$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["formatPrice"])(order.total)
                                                            }, void 0, false, {
                                                                fileName: "[project]/Downloads/web Application/luxemart/src/app/account/page.tsx",
                                                                lineNumber: 152,
                                                                columnNumber: 49
                                                            }, this),
                                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$web__Application$2f$luxemart$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$web__Application$2f$luxemart$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$chevron$2d$right$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__ChevronRight$3e$__["ChevronRight"], {
                                                                size: 16,
                                                                style: {
                                                                    color: "var(--text-tertiary)"
                                                                }
                                                            }, void 0, false, {
                                                                fileName: "[project]/Downloads/web Application/luxemart/src/app/account/page.tsx",
                                                                lineNumber: 153,
                                                                columnNumber: 49
                                                            }, this)
                                                        ]
                                                    }, void 0, true, {
                                                        fileName: "[project]/Downloads/web Application/luxemart/src/app/account/page.tsx",
                                                        lineNumber: 142,
                                                        columnNumber: 45
                                                    }, this)
                                                ]
                                            }, order.id, true, {
                                                fileName: "[project]/Downloads/web Application/luxemart/src/app/account/page.tsx",
                                                lineNumber: 137,
                                                columnNumber: 41
                                            }, this))
                                    ]
                                }, void 0, true, {
                                    fileName: "[project]/Downloads/web Application/luxemart/src/app/account/page.tsx",
                                    lineNumber: 134,
                                    columnNumber: 33
                                }, this),
                                activeTab === "wishlist" && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$web__Application$2f$luxemart$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                    children: [
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$web__Application$2f$luxemart$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("h2", {
                                            className: "text-xl font-bold mb-6",
                                            style: {
                                                fontFamily: "var(--font-display)",
                                                color: "var(--text-primary)"
                                            },
                                            children: [
                                                "My Wishlist (",
                                                wishlistProducts.length,
                                                ")"
                                            ]
                                        }, void 0, true, {
                                            fileName: "[project]/Downloads/web Application/luxemart/src/app/account/page.tsx",
                                            lineNumber: 163,
                                            columnNumber: 37
                                        }, this),
                                        wishlistProducts.length === 0 ? /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$web__Application$2f$luxemart$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                            className: "premium-card p-8 text-center",
                                            children: [
                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$web__Application$2f$luxemart$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$web__Application$2f$luxemart$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$heart$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__Heart$3e$__["Heart"], {
                                                    size: 48,
                                                    className: "mx-auto mb-4",
                                                    style: {
                                                        color: "var(--text-tertiary)"
                                                    }
                                                }, void 0, false, {
                                                    fileName: "[project]/Downloads/web Application/luxemart/src/app/account/page.tsx",
                                                    lineNumber: 168,
                                                    columnNumber: 45
                                                }, this),
                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$web__Application$2f$luxemart$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                                    style: {
                                                        color: "var(--text-secondary)"
                                                    },
                                                    children: "Your wishlist is empty"
                                                }, void 0, false, {
                                                    fileName: "[project]/Downloads/web Application/luxemart/src/app/account/page.tsx",
                                                    lineNumber: 169,
                                                    columnNumber: 45
                                                }, this),
                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$web__Application$2f$luxemart$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$web__Application$2f$luxemart$2f$node_modules$2f$next$2f$dist$2f$client$2f$app$2d$dir$2f$link$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["default"], {
                                                    href: "/products",
                                                    className: "btn-primary inline-block mt-4",
                                                    children: "Browse Products"
                                                }, void 0, false, {
                                                    fileName: "[project]/Downloads/web Application/luxemart/src/app/account/page.tsx",
                                                    lineNumber: 170,
                                                    columnNumber: 45
                                                }, this)
                                            ]
                                        }, void 0, true, {
                                            fileName: "[project]/Downloads/web Application/luxemart/src/app/account/page.tsx",
                                            lineNumber: 167,
                                            columnNumber: 41
                                        }, this) : /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$web__Application$2f$luxemart$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                            className: "grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4",
                                            children: wishlistProducts.map((product)=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$web__Application$2f$luxemart$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                    className: "premium-card overflow-hidden group",
                                                    children: [
                                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$web__Application$2f$luxemart$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                            className: "relative aspect-square overflow-hidden",
                                                            children: [
                                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$web__Application$2f$luxemart$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$web__Application$2f$luxemart$2f$node_modules$2f$next$2f$image$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["default"], {
                                                                    src: product.thumbnail,
                                                                    alt: product.name,
                                                                    fill: true,
                                                                    className: "object-cover transition-transform duration-500 group-hover:scale-110",
                                                                    sizes: "33vw"
                                                                }, void 0, false, {
                                                                    fileName: "[project]/Downloads/web Application/luxemart/src/app/account/page.tsx",
                                                                    lineNumber: 177,
                                                                    columnNumber: 57
                                                                }, this),
                                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$web__Application$2f$luxemart$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                                                                    onClick: ()=>toggleWishlist(product._id),
                                                                    className: "absolute top-3 right-3 w-9 h-9 rounded-full bg-white flex items-center justify-center shadow-md",
                                                                    children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$web__Application$2f$luxemart$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$web__Application$2f$luxemart$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$heart$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__Heart$3e$__["Heart"], {
                                                                        size: 16,
                                                                        fill: "#ef4444",
                                                                        stroke: "#ef4444"
                                                                    }, void 0, false, {
                                                                        fileName: "[project]/Downloads/web Application/luxemart/src/app/account/page.tsx",
                                                                        lineNumber: 182,
                                                                        columnNumber: 61
                                                                    }, this)
                                                                }, void 0, false, {
                                                                    fileName: "[project]/Downloads/web Application/luxemart/src/app/account/page.tsx",
                                                                    lineNumber: 178,
                                                                    columnNumber: 57
                                                                }, this)
                                                            ]
                                                        }, void 0, true, {
                                                            fileName: "[project]/Downloads/web Application/luxemart/src/app/account/page.tsx",
                                                            lineNumber: 176,
                                                            columnNumber: 53
                                                        }, this),
                                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$web__Application$2f$luxemart$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                            className: "p-4",
                                                            children: [
                                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$web__Application$2f$luxemart$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$web__Application$2f$luxemart$2f$node_modules$2f$next$2f$dist$2f$client$2f$app$2d$dir$2f$link$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["default"], {
                                                                    href: `/products/${product.slug}`,
                                                                    children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$web__Application$2f$luxemart$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("h3", {
                                                                        className: "font-semibold text-sm mb-1 hover:underline",
                                                                        style: {
                                                                            color: "var(--text-primary)"
                                                                        },
                                                                        children: product.name
                                                                    }, void 0, false, {
                                                                        fileName: "[project]/Downloads/web Application/luxemart/src/app/account/page.tsx",
                                                                        lineNumber: 187,
                                                                        columnNumber: 61
                                                                    }, this)
                                                                }, void 0, false, {
                                                                    fileName: "[project]/Downloads/web Application/luxemart/src/app/account/page.tsx",
                                                                    lineNumber: 186,
                                                                    columnNumber: 57
                                                                }, this),
                                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$web__Application$2f$luxemart$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                                    className: "flex items-center gap-1 mb-2",
                                                                    children: Array.from({
                                                                        length: 5
                                                                    }).map((_, j)=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$web__Application$2f$luxemart$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$web__Application$2f$luxemart$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$star$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__Star$3e$__["Star"], {
                                                                            size: 12,
                                                                            fill: j < Math.round(product.rating) ? "#f59e0b" : "none",
                                                                            stroke: j < Math.round(product.rating) ? "#f59e0b" : "var(--text-tertiary)"
                                                                        }, j, false, {
                                                                            fileName: "[project]/Downloads/web Application/luxemart/src/app/account/page.tsx",
                                                                            lineNumber: 191,
                                                                            columnNumber: 65
                                                                        }, this))
                                                                }, void 0, false, {
                                                                    fileName: "[project]/Downloads/web Application/luxemart/src/app/account/page.tsx",
                                                                    lineNumber: 189,
                                                                    columnNumber: 57
                                                                }, this),
                                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$web__Application$2f$luxemart$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                                    className: "font-bold",
                                                                    style: {
                                                                        color: "var(--text-primary)"
                                                                    },
                                                                    children: (0, __TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$web__Application$2f$luxemart$2f$src$2f$lib$2f$utils$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["formatPrice"])(product.price)
                                                                }, void 0, false, {
                                                                    fileName: "[project]/Downloads/web Application/luxemart/src/app/account/page.tsx",
                                                                    lineNumber: 194,
                                                                    columnNumber: 57
                                                                }, this)
                                                            ]
                                                        }, void 0, true, {
                                                            fileName: "[project]/Downloads/web Application/luxemart/src/app/account/page.tsx",
                                                            lineNumber: 185,
                                                            columnNumber: 53
                                                        }, this)
                                                    ]
                                                }, product._id, true, {
                                                    fileName: "[project]/Downloads/web Application/luxemart/src/app/account/page.tsx",
                                                    lineNumber: 175,
                                                    columnNumber: 49
                                                }, this))
                                        }, void 0, false, {
                                            fileName: "[project]/Downloads/web Application/luxemart/src/app/account/page.tsx",
                                            lineNumber: 173,
                                            columnNumber: 41
                                        }, this)
                                    ]
                                }, void 0, true, {
                                    fileName: "[project]/Downloads/web Application/luxemart/src/app/account/page.tsx",
                                    lineNumber: 162,
                                    columnNumber: 33
                                }, this),
                                activeTab === "addresses" && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$web__Application$2f$luxemart$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                    className: "premium-card p-6 md:p-8",
                                    children: [
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$web__Application$2f$luxemart$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("h2", {
                                            className: "text-xl font-bold mb-6",
                                            style: {
                                                fontFamily: "var(--font-display)",
                                                color: "var(--text-primary)"
                                            },
                                            children: "Saved Addresses"
                                        }, void 0, false, {
                                            fileName: "[project]/Downloads/web Application/luxemart/src/app/account/page.tsx",
                                            lineNumber: 206,
                                            columnNumber: 37
                                        }, this),
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$web__Application$2f$luxemart$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                            style: {
                                                color: "var(--text-secondary)"
                                            },
                                            children: "No saved addresses yet. Add one during checkout."
                                        }, void 0, false, {
                                            fileName: "[project]/Downloads/web Application/luxemart/src/app/account/page.tsx",
                                            lineNumber: 207,
                                            columnNumber: 37
                                        }, this),
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$web__Application$2f$luxemart$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                                            className: "btn-primary mt-4",
                                            children: "Add New Address"
                                        }, void 0, false, {
                                            fileName: "[project]/Downloads/web Application/luxemart/src/app/account/page.tsx",
                                            lineNumber: 208,
                                            columnNumber: 37
                                        }, this)
                                    ]
                                }, void 0, true, {
                                    fileName: "[project]/Downloads/web Application/luxemart/src/app/account/page.tsx",
                                    lineNumber: 205,
                                    columnNumber: 33
                                }, this),
                                activeTab === "settings" && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$web__Application$2f$luxemart$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                    className: "premium-card p-6 md:p-8",
                                    children: [
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$web__Application$2f$luxemart$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("h2", {
                                            className: "text-xl font-bold mb-6",
                                            style: {
                                                fontFamily: "var(--font-display)",
                                                color: "var(--text-primary)"
                                            },
                                            children: "Account Settings"
                                        }, void 0, false, {
                                            fileName: "[project]/Downloads/web Application/luxemart/src/app/account/page.tsx",
                                            lineNumber: 215,
                                            columnNumber: 37
                                        }, this),
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$web__Application$2f$luxemart$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                            className: "space-y-6",
                                            children: [
                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$web__Application$2f$luxemart$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                    children: [
                                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$web__Application$2f$luxemart$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("h3", {
                                                            className: "text-sm font-semibold mb-3",
                                                            style: {
                                                                color: "var(--text-primary)"
                                                            },
                                                            children: "Email Notifications"
                                                        }, void 0, false, {
                                                            fileName: "[project]/Downloads/web Application/luxemart/src/app/account/page.tsx",
                                                            lineNumber: 218,
                                                            columnNumber: 45
                                                        }, this),
                                                        [
                                                            "Order updates",
                                                            "Promotional emails",
                                                            "Product recommendations",
                                                            "Newsletter"
                                                        ].map((item)=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$web__Application$2f$luxemart$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("label", {
                                                                className: "flex items-center justify-between py-3",
                                                                style: {
                                                                    borderBottom: "1px solid var(--border-color)"
                                                                },
                                                                children: [
                                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$web__Application$2f$luxemart$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                                        className: "text-sm",
                                                                        style: {
                                                                            color: "var(--text-secondary)"
                                                                        },
                                                                        children: item
                                                                    }, void 0, false, {
                                                                        fileName: "[project]/Downloads/web Application/luxemart/src/app/account/page.tsx",
                                                                        lineNumber: 221,
                                                                        columnNumber: 53
                                                                    }, this),
                                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$web__Application$2f$luxemart$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("input", {
                                                                        type: "checkbox",
                                                                        defaultChecked: true,
                                                                        className: "accent-[var(--color-primary)]"
                                                                    }, void 0, false, {
                                                                        fileName: "[project]/Downloads/web Application/luxemart/src/app/account/page.tsx",
                                                                        lineNumber: 222,
                                                                        columnNumber: 53
                                                                    }, this)
                                                                ]
                                                            }, item, true, {
                                                                fileName: "[project]/Downloads/web Application/luxemart/src/app/account/page.tsx",
                                                                lineNumber: 220,
                                                                columnNumber: 49
                                                            }, this))
                                                    ]
                                                }, void 0, true, {
                                                    fileName: "[project]/Downloads/web Application/luxemart/src/app/account/page.tsx",
                                                    lineNumber: 217,
                                                    columnNumber: 41
                                                }, this),
                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$web__Application$2f$luxemart$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                    children: [
                                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$web__Application$2f$luxemart$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("h3", {
                                                            className: "text-sm font-semibold mb-3",
                                                            style: {
                                                                color: "var(--text-primary)"
                                                            },
                                                            children: "Change Password"
                                                        }, void 0, false, {
                                                            fileName: "[project]/Downloads/web Application/luxemart/src/app/account/page.tsx",
                                                            lineNumber: 227,
                                                            columnNumber: 45
                                                        }, this),
                                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$web__Application$2f$luxemart$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("input", {
                                                            type: "password",
                                                            placeholder: "Current password",
                                                            className: "w-full px-4 py-3 rounded-xl outline-none text-sm mb-3",
                                                            style: {
                                                                background: "var(--bg-tertiary)",
                                                                color: "var(--text-primary)",
                                                                border: "1px solid var(--border-color)"
                                                            }
                                                        }, void 0, false, {
                                                            fileName: "[project]/Downloads/web Application/luxemart/src/app/account/page.tsx",
                                                            lineNumber: 228,
                                                            columnNumber: 45
                                                        }, this),
                                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$web__Application$2f$luxemart$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("input", {
                                                            type: "password",
                                                            placeholder: "New password",
                                                            className: "w-full px-4 py-3 rounded-xl outline-none text-sm mb-3",
                                                            style: {
                                                                background: "var(--bg-tertiary)",
                                                                color: "var(--text-primary)",
                                                                border: "1px solid var(--border-color)"
                                                            }
                                                        }, void 0, false, {
                                                            fileName: "[project]/Downloads/web Application/luxemart/src/app/account/page.tsx",
                                                            lineNumber: 229,
                                                            columnNumber: 45
                                                        }, this),
                                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$web__Application$2f$luxemart$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                                                            className: "btn-primary",
                                                            children: "Update Password"
                                                        }, void 0, false, {
                                                            fileName: "[project]/Downloads/web Application/luxemart/src/app/account/page.tsx",
                                                            lineNumber: 230,
                                                            columnNumber: 45
                                                        }, this)
                                                    ]
                                                }, void 0, true, {
                                                    fileName: "[project]/Downloads/web Application/luxemart/src/app/account/page.tsx",
                                                    lineNumber: 226,
                                                    columnNumber: 41
                                                }, this),
                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$web__Application$2f$luxemart$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                    children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$web__Application$2f$luxemart$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                                                        className: "text-sm font-medium",
                                                        style: {
                                                            color: "var(--color-error)"
                                                        },
                                                        children: "Delete Account"
                                                    }, void 0, false, {
                                                        fileName: "[project]/Downloads/web Application/luxemart/src/app/account/page.tsx",
                                                        lineNumber: 233,
                                                        columnNumber: 45
                                                    }, this)
                                                }, void 0, false, {
                                                    fileName: "[project]/Downloads/web Application/luxemart/src/app/account/page.tsx",
                                                    lineNumber: 232,
                                                    columnNumber: 41
                                                }, this)
                                            ]
                                        }, void 0, true, {
                                            fileName: "[project]/Downloads/web Application/luxemart/src/app/account/page.tsx",
                                            lineNumber: 216,
                                            columnNumber: 37
                                        }, this)
                                    ]
                                }, void 0, true, {
                                    fileName: "[project]/Downloads/web Application/luxemart/src/app/account/page.tsx",
                                    lineNumber: 214,
                                    columnNumber: 33
                                }, this)
                            ]
                        }, activeTab, true, {
                            fileName: "[project]/Downloads/web Application/luxemart/src/app/account/page.tsx",
                            lineNumber: 109,
                            columnNumber: 25
                        }, this)
                    }, void 0, false, {
                        fileName: "[project]/Downloads/web Application/luxemart/src/app/account/page.tsx",
                        lineNumber: 108,
                        columnNumber: 21
                    }, this)
                ]
            }, void 0, true, {
                fileName: "[project]/Downloads/web Application/luxemart/src/app/account/page.tsx",
                lineNumber: 63,
                columnNumber: 17
            }, this)
        }, void 0, false, {
            fileName: "[project]/Downloads/web Application/luxemart/src/app/account/page.tsx",
            lineNumber: 62,
            columnNumber: 13
        }, this)
    }, void 0, false, {
        fileName: "[project]/Downloads/web Application/luxemart/src/app/account/page.tsx",
        lineNumber: 61,
        columnNumber: 9
    }, this);
}
}),
];

//# sourceMappingURL=Downloads_web%20Application_luxemart_src_8311248f._.js.map