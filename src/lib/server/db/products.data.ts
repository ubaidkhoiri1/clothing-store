import type { Product } from '$lib/types';

export const initialProducts: Product[] = [
	{
		id: 'prod-001',
		slug: 'heavyweight-oversized-tee',
		title: 'Heavyweight Oversized Tee',
		subtitle: '280 GSM Premium Combed Cotton',
		description:
			'Crafted from luxury 280 GSM combed organic cotton with a structured drop-shoulder drape. Designed for everyday versatility, featuring reinforced double-needle collar stitching and pre-shrunk finish to maintain its boxy silhouette through repeated washes.',
		details: [
			'100% Organic Combed Cotton (280 GSM)',
			'Relaxed, dropped shoulder silhouette',
			'Thick ribbed collar that holds shape',
			'Garment dyed and pre-shrunk',
			'Ethically milled in Portugal'
		],
		careInstructions: [
			'Machine wash cold with like colors',
			'Do not bleach or tumble dry',
			'Iron low temperature inside out',
			'Dry flat in shade'
		],
		category: 'men',
		basePrice: 42,
		compareAtPrice: 55,
		images: [
			'https://images.unsplash.com/photo-1521572267360-ee0c2909d518?q=80&w=1000&auto=format&fit=crop',
			'https://images.unsplash.com/photo-1583743814966-8936f5b7be1a?q=80&w=1000&auto=format&fit=crop',
			'https://images.unsplash.com/photo-1503342217505-b0a15ec3261c?q=80&w=1000&auto=format&fit=crop'
		],
		featured: true,
		isNewArrival: true,
		tags: ['oversized', 'basics', 'cotton', 'summer'],
		rating: 4.9,
		reviewsCount: 128,
		variants: [
			{ id: 'v-001-blk-s', sku: 'HOT-BLK-S', size: 'S', color: 'Onyx Black', colorHex: '#18181b', stock: 12 },
			{ id: 'v-001-blk-m', sku: 'HOT-BLK-M', size: 'M', color: 'Onyx Black', colorHex: '#18181b', stock: 18 },
			{ id: 'v-001-blk-l', sku: 'HOT-BLK-L', size: 'L', color: 'Onyx Black', colorHex: '#18181b', stock: 9 },
			{ id: 'v-001-blk-xl', sku: 'HOT-BLK-XL', size: 'XL', color: 'Onyx Black', colorHex: '#18181b', stock: 5 },
			{ id: 'v-001-wht-s', sku: 'HOT-WHT-S', size: 'S', color: 'Chalk White', colorHex: '#f4f4f5', stock: 15 },
			{ id: 'v-001-wht-m', sku: 'HOT-WHT-M', size: 'M', color: 'Chalk White', colorHex: '#f4f4f5', stock: 22 },
			{ id: 'v-001-wht-l', sku: 'HOT-WHT-L', size: 'L', color: 'Chalk White', colorHex: '#f4f4f5', stock: 14 },
			{ id: 'v-001-wht-xl', sku: 'HOT-WHT-XL', size: 'XL', color: 'Chalk White', colorHex: '#f4f4f5', stock: 6 },
			{ id: 'v-001-olv-s', sku: 'HOT-OLV-S', size: 'S', color: 'Washed Olive', colorHex: '#525244', stock: 8 },
			{ id: 'v-001-olv-m', sku: 'HOT-OLV-M', size: 'M', color: 'Washed Olive', colorHex: '#525244', stock: 11 },
			{ id: 'v-001-olv-l', sku: 'HOT-OLV-L', size: 'L', color: 'Washed Olive', colorHex: '#525244', stock: 7 }
		]
	},
	{
		id: 'prod-002',
		slug: 'wool-blend-minimalist-overcoat',
		title: 'Wool-Blend Minimalist Overcoat',
		subtitle: 'Italian Double-Faced Wool',
		description:
			'An elegant tailored overcoat cut from premium Italian wool-blend felt. Built with a streamlined notch lapel, horn-button closure, and clean inset welt pockets. Perfect for effortless layering over tailoring or casual knitwear.',
		details: [
			'75% Recycled Wool, 20% Polyamide, 5% Cashmere',
			'Single-breasted 3-button front stance',
			'Interior passport & phone pockets with flap',
			'Fully lined with breathable cupro blend',
			'Center back vent for ease of movement'
		],
		careInstructions: [
			'Dry clean only by eco-specialist',
			'Use cedar hanger to preserve shoulder form',
			'Do not wash or tumble dry',
			'Steam lightly if necessary'
		],
		category: 'outerwear',
		basePrice: 285,
		compareAtPrice: 340,
		images: [
			'https://images.unsplash.com/photo-1539571696357-5a69c17a67c6?q=80&w=1000&auto=format&fit=crop',
			'https://images.unsplash.com/photo-1544022613-e87ca75a784a?q=80&w=1000&auto=format&fit=crop',
			'https://images.unsplash.com/photo-1515886657613-9f3515b0c78f?q=80&w=1000&auto=format&fit=crop'
		],
		featured: true,
		isNewArrival: false,
		tags: ['wool', 'outerwear', 'tailored', 'winter', 'luxury'],
		rating: 4.95,
		reviewsCount: 84,
		variants: [
			{ id: 'v-002-cml-s', sku: 'WOC-CML-S', size: 'S', color: 'Camel Tan', colorHex: '#c19a6b', stock: 4 },
			{ id: 'v-002-cml-m', sku: 'WOC-CML-M', size: 'M', color: 'Camel Tan', colorHex: '#c19a6b', stock: 8 },
			{ id: 'v-002-cml-l', sku: 'WOC-CML-L', size: 'L', color: 'Camel Tan', colorHex: '#c19a6b', stock: 5 },
			{ id: 'v-002-blk-s', sku: 'WOC-BLK-S', size: 'S', color: 'Midnight Black', colorHex: '#09090b', stock: 6 },
			{ id: 'v-002-blk-m', sku: 'WOC-BLK-M', size: 'M', color: 'Midnight Black', colorHex: '#09090b', stock: 10 },
			{ id: 'v-002-blk-l', sku: 'WOC-BLK-L', size: 'L', color: 'Midnight Black', colorHex: '#09090b', stock: 7 },
			{ id: 'v-002-blk-xl', sku: 'WOC-BLK-XL', size: 'XL', color: 'Midnight Black', colorHex: '#09090b', stock: 3 }
		]
	},
	{
		id: 'prod-003',
		slug: 'relaxed-linen-resort-shirt',
		title: 'Relaxed Linen Resort Shirt',
		subtitle: '100% French Flax Linen',
		description:
			'Woven from airy French flax, this breathable camp-collar resort shirt is designed for warm weather sophistication. Features mother-of-pearl buttons and a straight split hem that looks equally sharp tucked or untucked.',
		details: [
			'100% Certified French Flax Linen',
			'Cuban / Camp collar design',
			'Genuine mother-of-pearl buttons',
			'Garment washed for ultra-soft hand feel',
			'Straight hem with side vents'
		],
		careInstructions: [
			'Machine wash gentle cycle cold',
			'Line dry in shade',
			'Embrace natural linen crinkles or warm iron damp'
		],
		category: 'unisex',
		basePrice: 78,
		compareAtPrice: 95,
		images: [
			'https://images.unsplash.com/photo-1596755094514-f87e34085b2c?q=80&w=1000&auto=format&fit=crop',
			'https://images.unsplash.com/photo-1602810318383-e386cc2a3ccf?q=80&w=1000&auto=format&fit=crop'
		],
		featured: true,
		isNewArrival: true,
		tags: ['linen', 'summer', 'resort', 'vacation', 'breathable'],
		rating: 4.8,
		reviewsCount: 96,
		variants: [
			{ id: 'v-003-snd-s', sku: 'RLS-SND-S', size: 'S', color: 'Natural Sand', colorHex: '#d8cfc4', stock: 9 },
			{ id: 'v-003-snd-m', sku: 'RLS-SND-M', size: 'M', color: 'Natural Sand', colorHex: '#d8cfc4', stock: 14 },
			{ id: 'v-003-snd-l', sku: 'RLS-SND-L', size: 'L', color: 'Natural Sand', colorHex: '#d8cfc4', stock: 10 },
			{ id: 'v-003-nvy-s', sku: 'RLS-NVY-S', size: 'S', color: 'Deep Navy', colorHex: '#1e293b', stock: 7 },
			{ id: 'v-003-nvy-m', sku: 'RLS-NVY-M', size: 'M', color: 'Deep Navy', colorHex: '#1e293b', stock: 12 },
			{ id: 'v-003-nvy-l', sku: 'RLS-NVY-L', size: 'L', color: 'Deep Navy', colorHex: '#1e293b', stock: 6 },
			{ id: 'v-003-ter-m', sku: 'RLS-TER-M', size: 'M', color: 'Terracotta', colorHex: '#b45309', stock: 8 },
			{ id: 'v-003-ter-l', sku: 'RLS-TER-L', size: 'L', color: 'Terracotta', colorHex: '#b45309', stock: 4 }
		]
	},
	{
		id: 'prod-004',
		slug: 'pleated-wide-leg-trousers',
		title: 'Pleated Wide-Leg Trousers',
		subtitle: 'Structured Lyocell & Cotton Twill',
		description:
			'Contemporary tailored trousers with double front pleats and an effortless wide-leg silhouette. Tailored with an adjustable interior waistband tab, clean slash pockets, and rear welt pockets for modern elegance.',
		details: [
			'60% TENCEL™ Lyocell, 40% Cotton Twill',
			'High-rise waist with double inward pleats',
			'YKK metal zip fly with concealed hook closure',
			'Deep front side slant pockets',
			'Blind hem allowing easy tailor alteration'
		],
		careInstructions: [
			'Machine wash cold gentle cycle',
			'Hang dry immediately after wash',
			'Medium iron with press cloth'
		],
		category: 'women',
		basePrice: 110,
		compareAtPrice: 135,
		images: [
			'https://images.unsplash.com/photo-1509631179647-0177331693ae?q=80&w=1000&auto=format&fit=crop',
			'https://images.unsplash.com/photo-1551803091-e20673f15770?q=80&w=1000&auto=format&fit=crop'
		],
		featured: false,
		isNewArrival: true,
		tags: ['trousers', 'pleats', 'wide-leg', 'smart-casual', 'tailoring'],
		rating: 4.88,
		reviewsCount: 62,
		variants: [
			{ id: 'v-004-chr-xs', sku: 'PWT-CHR-XS', size: 'XS', color: 'Charcoal Grey', colorHex: '#374151', stock: 5 },
			{ id: 'v-004-chr-s', sku: 'PWT-CHR-S', size: 'S', color: 'Charcoal Grey', colorHex: '#374151', stock: 11 },
			{ id: 'v-004-chr-m', sku: 'PWT-CHR-M', size: 'M', color: 'Charcoal Grey', colorHex: '#374151', stock: 16 },
			{ id: 'v-004-chr-l', sku: 'PWT-CHR-L', size: 'L', color: 'Charcoal Grey', colorHex: '#374151', stock: 8 },
			{ id: 'v-004-ecr-s', sku: 'PWT-ECR-S', size: 'S', color: 'Ecru Cream', colorHex: '#f5f5f0', stock: 7 },
			{ id: 'v-004-ecr-m', sku: 'PWT-ECR-M', size: 'M', color: 'Ecru Cream', colorHex: '#f5f5f0', stock: 12 },
			{ id: 'v-004-ecr-l', sku: 'PWT-ECR-L', size: 'L', color: 'Ecru Cream', colorHex: '#f5f5f0', stock: 6 }
		]
	},
	{
		id: 'prod-005',
		slug: 'japanese-selvedge-denim-jacket',
		title: 'Japanese Selvedge Denim Jacket',
		subtitle: '13.5 oz Raw Kuroki Mill Indigo',
		description:
			'A modern homage to classic Type III workwear jacket. Cut from 13.5 oz Japanese red-line selvedge denim woven in Okayama. Finished with custom matte black shank buttons and clean internal pocket selvedge detailing.',
		details: [
			'100% Okayama Selvedge Raw Cotton Denim (13.5 oz)',
			'Red-line selvedge ID visible along interior placket',
			'Dual chest flap pockets with button closure',
			'Side welt handwarmer pockets',
			'Custom engraved matte hardware'
		],
		careInstructions: [
			'Wear hard for 6 months before first soak',
			'Hand wash inside out with cold water and denim soap',
			'Hang dry only out of direct sunlight'
		],
		category: 'outerwear',
		basePrice: 195,
		images: [
			'https://images.unsplash.com/photo-1576995853123-5a10305d93c0?q=80&w=1000&auto=format&fit=crop',
			'https://images.unsplash.com/photo-1548883354-7622d03aca27?q=80&w=1000&auto=format&fit=crop'
		],
		featured: true,
		isNewArrival: false,
		tags: ['denim', 'selvedge', 'japan', 'jacket', 'heritage'],
		rating: 4.92,
		reviewsCount: 45,
		variants: [
			{ id: 'v-005-raw-s', sku: 'SDJ-RAW-S', size: 'S', color: 'Raw Indigo', colorHex: '#1e3a8a', stock: 3 },
			{ id: 'v-005-raw-m', sku: 'SDJ-RAW-M', size: 'M', color: 'Raw Indigo', colorHex: '#1e3a8a', stock: 6 },
			{ id: 'v-005-raw-l', sku: 'SDJ-RAW-L', size: 'L', color: 'Raw Indigo', colorHex: '#1e3a8a', stock: 7 },
			{ id: 'v-005-raw-xl', sku: 'SDJ-RAW-XL', size: 'XL', color: 'Raw Indigo', colorHex: '#1e3a8a', stock: 2 },
			{ id: 'v-005-wsh-m', sku: 'SDJ-WSH-M', size: 'M', color: 'Vintage Wash', colorHex: '#60a5fa', stock: 5 },
			{ id: 'v-005-wsh-l', sku: 'SDJ-WSH-L', size: 'L', color: 'Vintage Wash', colorHex: '#60a5fa', stock: 4 }
		]
	},
	{
		id: 'prod-006',
		slug: 'silk-cashmere-knit-sweater',
		title: 'Silk-Cashmere Knit Sweater',
		subtitle: '70% Mongolian Cashmere, 30% Mulberry Silk',
		description:
			'The ultimate lightweight layer offering featherweight warmth and sublime softness against the skin. Knitted with fine 18-gauge yarn, ribbed crew neck, cuffs, and hem. Pairs seamlessly under blazers or casually on its own.',
		details: [
			'70% Grade-A Mongolian Cashmere, 30% Mulberry Silk',
			'Ultra-fine 18-gauge luxury knit',
			'Slightly tapered modern fit',
			'Reinforced seams to prevent pilling',
			'Hypoallergenic and temperature-regulating'
		],
		careInstructions: [
			'Hand wash in tepid water with wool detergent',
			'Do not wring or twist; roll in towel to remove excess water',
			'Reshape and dry flat'
		],
		category: 'women',
		basePrice: 165,
		compareAtPrice: 210,
		images: [
			'https://images.unsplash.com/photo-1576871337632-b9aef4c17ab9?q=80&w=1000&auto=format&fit=crop',
			'https://images.unsplash.com/photo-1434389677669-e08b4cac3105?q=80&w=1000&auto=format&fit=crop'
		],
		featured: false,
		isNewArrival: true,
		tags: ['cashmere', 'silk', 'knitwear', 'luxury', 'layering'],
		rating: 4.97,
		reviewsCount: 78,
		variants: [
			{ id: 'v-006-oat-xs', sku: 'SCS-OAT-XS', size: 'XS', color: 'Oatmeal Heather', colorHex: '#e5e0d8', stock: 6 },
			{ id: 'v-006-oat-s', sku: 'SCS-OAT-S', size: 'S', color: 'Oatmeal Heather', colorHex: '#e5e0d8', stock: 9 },
			{ id: 'v-006-oat-m', sku: 'SCS-OAT-M', size: 'M', color: 'Oatmeal Heather', colorHex: '#e5e0d8', stock: 12 },
			{ id: 'v-006-sage-s', sku: 'SCS-SGE-S', size: 'S', color: 'Dusty Sage', colorHex: '#9ca3af', stock: 8 },
			{ id: 'v-006-sage-m', sku: 'SCS-SGE-M', size: 'M', color: 'Dusty Sage', colorHex: '#9ca3af', stock: 10 }
		]
	},
	{
		id: 'prod-007',
		slug: 'structured-canvas-tote-bag',
		title: 'Structured Canvas Weekender Tote',
		subtitle: '20 oz Water-Resistant Duck Canvas & Bridle Leather',
		description:
			'An indestructible utility tote designed for weekend getaways and daily commutes. Features full-grain vegetable-tanned leather handles, brass hardware, a padded 16" laptop sleeve, and water-repellent wax coating.',
		details: [
			'Heavy-duty 20 oz Waxed Cotton Canvas',
			'Full-grain Tuscan Bridle Leather straps (9" drop)',
			'Solid brass rivets and YKK Excella zippers',
			'Padded internal compartment fits up to 16" laptop',
			'Reinforced waterproof base panel'
		],
		careInstructions: [
			'Spot clean with damp cloth and cold water',
			'Re-wax as needed with fabric paraffin wax',
			'Condition leather straps annually'
		],
		category: 'accessories',
		basePrice: 95,
		images: [
			'https://images.unsplash.com/photo-1544816155-12df9643f363?q=80&w=1000&auto=format&fit=crop',
			'https://images.unsplash.com/photo-1590874103328-eac38a683ce7?q=80&w=1000&auto=format&fit=crop'
		],
		featured: false,
		isNewArrival: false,
		tags: ['bag', 'canvas', 'leather', 'tote', 'travel'],
		rating: 4.86,
		reviewsCount: 51,
		variants: [
			{ id: 'v-007-tan-os', sku: 'SCT-TAN-OS', size: 'ONE_SIZE', color: 'Field Khaki', colorHex: '#a3907c', stock: 15 },
			{ id: 'v-007-blk-os', sku: 'SCT-BLK-OS', size: 'ONE_SIZE', color: 'Pitch Black', colorHex: '#18181b', stock: 20 }
		]
	},
	{
		id: 'prod-008',
		slug: 'relaxed-french-terry-hoodie',
		title: 'Relaxed French Terry Hoodie',
		subtitle: '450 GSM Heavy Loopback Cotton',
		description:
			'Engineered for maximum comfort and lasting structure. Cut from dense 450 GSM loopback cotton fleece, featuring a double-layered hood without drawstrings for a clean architectural aesthetic, deep kangaroo pocket, and ribbed side gussets.',
		details: [
			'100% Combed Cotton Loopback French Terry (450 GSM)',
			'Double-layered hood with seamless neckline',
			'Ribbed side stretch panels for unrestricted movement',
			'Reinforced bar-tacked kangaroo pocket',
			'Heavyweight 2x2 ribbed hem and cuffs'
		],
		careInstructions: [
			'Machine wash cold with mild detergent',
			'Do not tumble dry to prevent shrinkage',
			'Warm iron if desired'
		],
		category: 'unisex',
		basePrice: 98,
		compareAtPrice: 120,
		images: [
			'https://images.unsplash.com/photo-1556905055-8f358a7a47b2?q=80&w=1000&auto=format&fit=crop',
			'https://images.unsplash.com/photo-1509967419530-da38b4704bc6?q=80&w=1000&auto=format&fit=crop'
		],
		featured: true,
		isNewArrival: false,
		tags: ['hoodie', 'sweatshirt', 'terry', 'streetwear', 'cozy'],
		rating: 4.91,
		reviewsCount: 114,
		variants: [
			{ id: 'v-008-hgr-s', sku: 'RTH-HGR-S', size: 'S', color: 'Heather Grey', colorHex: '#9ca3af', stock: 8 },
			{ id: 'v-008-hgr-m', sku: 'RTH-HGR-M', size: 'M', color: 'Heather Grey', colorHex: '#9ca3af', stock: 14 },
			{ id: 'v-008-hgr-l', sku: 'RTH-HGR-L', size: 'L', color: 'Heather Grey', colorHex: '#9ca3af', stock: 9 },
			{ id: 'v-008-blk-s', sku: 'RTH-BLK-S', size: 'S', color: 'Washed Charcoal', colorHex: '#27272a', stock: 10 },
			{ id: 'v-008-blk-m', sku: 'RTH-BLK-M', size: 'M', color: 'Washed Charcoal', colorHex: '#27272a', stock: 15 },
			{ id: 'v-008-blk-l', sku: 'RTH-BLK-L', size: 'L', color: 'Washed Charcoal', colorHex: '#27272a', stock: 11 },
			{ id: 'v-008-blk-xl', sku: 'RTH-BLK-XL', size: 'XL', color: 'Washed Charcoal', colorHex: '#27272a', stock: 6 }
		]
	}
];
