const products = [
    {
        id: "waffle-hoodie",
        name: "Waffle Hoodie",
        price: 60,
        description: "Black unisex waffle hoodie with a loose fit, oversized drop shoulder silhouette, and a comfortable hooded finish.",
        images: [
            "images/wafflehoodiejeansbluefront.png?v=20261022",
            "images/wafflehoodiejeansblueback.png?v=20261022"
        ],
        colorways: [
            {
                name: "Blue",
                hex: "#6F8190",
                images: [
                    "images/wafflehoodiejeansbluefront.png?v=20261022",
                    "images/wafflehoodiejeansblueback.png?v=20261022"
                ]
            },
            {
                name: "Black",
                hex: "#2a2724",
                images: [
                    "images/wafflehoodieblackfront.png?v=20261022",
                    "images/wafflehoodieblackback.png?v=20261022"
                ]
            },
            {
                name: "Light Grey",
                hex: "#C5C1BB",
                images: [
                    "images/wafflehoodielightgreyfront.png?v=20261022",
                    "images/wafflehoodielightgreyback.png?v=20261022"
                ]
            },
            {
                name: "Dark Grey",
                hex: "#4B4F54",
                images: [
                    "images/wafflehoodiedarkgreyfront.png?v=20261022",
                    "images/wafflehoodiedarkgreyback.png?v=20261022"
                ]
            },
            {
                name: "Brown",
                hex: "#5D4B3F",
                images: [
                    "images/wafflehoodiecoffeefront.png?v=20261022",
                    "images/wafflehoodiecoffeeback.png?v=20261022"
                ]
            }
        ],
        stock: { S: 10, M: 10, L: 10, XL: 10, "2XL": 10 },
        sizes: ["S", "M", "L", "XL", "2XL"],
        sizeGuide: {
            inches: {
                sizes: ["S", "M", "L", "XL", "2XL"],
                length: [27.56, 28.35, 29.13, 29.92, 30.71],
                shoulder: [25.20, 25.98, 26.77, 27.56, 28.35],
                chest: [25.59, 26.38, 27.17, 27.95, 28.74],
                sleeveLength: [20.87, 21.26, 21.65, 22.05, 22.44]
            },
            centimeters: {
                sizes: ["S", "M", "L", "XL", "2XL"],
                length: [70, 72, 74, 76, 78],
                shoulder: [64, 66, 68, 70, 72],
                chest: [65, 67, 69, 71, 73],
                sleeveLength: [53, 54, 55, 56, 57]
            },
            howToMeasure: [
                {
                    title: "Length",
                    description: "Measure from where the shoulder seam meets the collar to the hem."
                },
                {
                    title: "Shoulder",
                    description: "Measure from where the shoulder seam meets the sleeve on one side to another side."
                },
                {
                    title: "Chest",
                    description: "Measure from the stitches below the armpits on one side to another."
                },
                {
                    title: "Sleeve length",
                    description: "Measure from where the shoulder seam meets armhole to the cuff."
                }
            ]
        },
        freeShipping: true,
        details: "Elevate your daily rotation with this premium knit pullover. Designed with a loose fit and drop shoulder silhouette, this Unisex hoodie features an intricate jacquard pattern that adds sophisticated texture to a classic streetwear staple. Crafted from a midweight dyed polyester blend, it offers exceptional comfort and durability for everyday casual wear, skateboarding, or street dance. Functional details include a cozy hooded neckline, set-in long sleeves, a convenient patch pocket, and classic ribbed trim at the collar, cuffs, and hem to complete the clean H-line shape.\n\nMinor batch differences can occur during blank garment production due to variations in fabric, dye and processing. This is common in apparel manufacturing, and we work hard to keep every item consistent.\n\nProduct Code\nWAF-HOODIE-BLK\n\nGender\nUnisex\n\nFit\nOversized\n\nFeatures\nWaffle\nPocket\nDrop shoulder\nHooded\n\nNeckline\nHooded\n\nSleeve Style\nDrop Shoulder\n\nSleeve Length\nLong Sleeve\n\nSeason\nSpring\n\nStyle\nBasics / Casual / Preppy / Sporty / Street\n\nMaterial\n63% polyester, 33% cotton, 4% spandex\n\nFabric Weight\n360 gsm (10.6 oz)\n\nThickness\nThick\n\nBreathability\nModerate\n\nCare Instructions\nMachine wash at 30°C (gentle cycle)\nDo not bleach\nTumble dry low\nIron at low temperature, avoid ironing on print\nDo not dry clean",
        shippingReturns: "Free shipping from U.S. fulfillment. International shipping available. Returns accepted within 30 days if unworn with tags.",
        careInstructions: "Machine wash at 30°C (gentle cycle)\nDo not bleach\nTumble dry low\nIron at low temperature, avoid ironing on print\nDo not dry clean"
    },
    {
        id: "waffle-beanie",
        name: "Waffle Beanie",
        price: 30,
        description: "Black one-size waffle longtop beanie with an embroidered stitched diamond Safire logo on the front.",
        images: [
            "images/blackwafflebeanie.png",
            "images/blackwafflebeanie.png"
        ],
        colorways: [
            {
                name: "Black",
                hex: "#2a2724",
                images: [
                    "images/blackwafflebeanie.png",
                    "images/blackwafflebeanie.png"
                ]
            }
        ],
        stock: { "One Size": 18 },
        sizes: ["One Size"],
        soldOut: false,
        freeShipping: true,
        details: "Long top beanie waffle with white diamond logo stitch on. Richardson 146R one-size-fits-all knit beanie in black, designed for warmth, structure, and easy everyday wear.\n\nProduct Code\nR146R-BLK\n\nGender\nUnisex\n\nFit\nOne Size Fits All\n\nStyle\nLong top / Waffle knit / Streetwear essential\n\nMaterial\n100% Acrylic\n\nFabric Weight\nMedium weight knit\n\nThickness\nMidweight\n\nBreathability\nModerate\n\nFeatures\nWaffle\nEmbroidery\nLong top\nRichardson 146R\n\nCare Instructions\nHand wash cold\nDo not bleach\nLay flat to dry",
        shippingReturns: "Free shipping from U.S. fulfillment. International shipping available. Returns accepted within 30 days if unworn with tags.",
        careInstructions: "Hand wash cold\nDo not bleach\nLay flat to dry"
    },
    {
        id: "waffle-barrel",
        name: "Waffle Barrel",
        price: 50,
        description: "Black unisex waffle barrel-leg sweatpants with an oversized, very relaxed fit that runs very big and a drawstring waist.",
        images: [
            "images/wafflebarreljeansbluefront.png",
            "images/wafflebarreljeansblueback.png"
        ],
        colorways: [
            {
                name: "Jeans Blue",
                hex: "#7A8B9A",
                images: [
                    "images/wafflebarreljeansbluefront.png",
                    "images/wafflebarreljeansblueback.png"
                ]
            },
            {
                name: "Black",
                hex: "#2a2724",
                images: [
                    "images/wafflebarrelsweatssetblackfront.png",
                    "images/wafflebarrelsweatssetblackback.png"
                ]
            },
            {
                name: "Light Grey",
                hex: "#B9B8B2",
                images: [
                    "images/wafflebarrellightgreyfront.png",
                    "images/wafflebarrellightgreyback.png"
                ]
            },
            {
                name: "Dark Grey",
                hex: "#4B4F54",
                images: [
                    "images/wafflebarreldarkgreyfront.png",
                    "images/wafflebarreldarkgreyback.png"
                ]
            },
            {
                name: "Coffee",
                hex: "#4F3E35",
                images: [
                    "images/wafflebarrelcoffeefront.png",
                    "images/wafflebarrelcoffeeback.png"
                ]
            }
        ],
        stock: { S: 10, M: 10, L: 10, XL: 10, "2XL": 10 },
        sizes: ["S", "M", "L", "XL", "2XL"],
        sizeGuide: {
            inches: {
                sizes: ["S", "M", "L", "XL", "2XL"],
                length: [39.76, 40.55, 41.34, 42.13, 42.91],
                waist: [13.39, 14.17, 14.96, 15.75, 16.54],
                hip: [21.26, 22.05, 22.83, 23.62, 24.41]
            },
            centimeters: {
                sizes: ["S", "M", "L", "XL", "2XL"],
                length: [101, 103, 105, 107, 109],
                waist: [34, 36, 38, 40, 42],
                hip: [54, 56, 58, 60, 62]
            },
            howToMeasure: [
                {
                    title: "Waist",
                    description: "Measure straight across the narrowest waist line from edge to edge."
                },
                {
                    title: "Hip",
                    description: "Measure straight across the widest hip line from edge to edge."
                },
                {
                    title: "Length",
                    description: "Measure from the waistband to the leg opening or hem."
                }
            ]
        },
        freeShipping: true,
        details: "Elevate your daily rotation with these Unisex sweatpants, designed in a directional barrel leg silhouette that curves out through the leg and tapers slightly at the ankle. Crafted from a high-weight knit polyester blend, this piece features a comfortable mid rise drawstring waist and practical side pockets. The fit is intentionally oversized and runs very big, with a loose, drapey shape that gives a strong streetwear presence. The jacquard pattern effect adds subtle texture. Perfect for everyday casual wear or transitioning to yoga and pilates, these pants offer a modern, comfortable custom base.\n\nMinor batch differences can occur during blank garment production due to variations in fabric, dye and processing. This is common in apparel manufacturing, and we work hard to keep every item consistent.\n\nProduct Code\nWAFBARREL-BLK\n\nGender\nUnisex\n\nFit\nOversized / Runs very big\n\nFeatures\nWaffle\nBarrel leg\nDrawstring / Pocket\nOversized fit\nRuns very big\n\nSeason\nSpring / Autumn\n\nStyle\nBasics / Casual / Preppy / Sporty / Street\n\nMaterial\n63% polyester, 33% cotton, 4% spandex\n\nFabric Weight\n360 gsm (10.6 oz)\n\nThickness\nModerate\n\nBreathability\nModerate\n\nCare Instructions\nMachine wash at 30°C (gentle cycle)\nDo not bleach\nTumble dry low\nIron at low temperature, avoid ironing on print\nDo not dry clean",
        shippingReturns: "Free shipping from U.S. fulfillment. International shipping available. Returns accepted within 30 days if unworn with tags.",
        careInstructions: "Machine wash at 30°C (gentle cycle)\nDo not bleach\nTumble dry low\nIron at low temperature, avoid ironing on print\nDo not dry clean"
    },
    {
        id: "safire-horizon-zip-hoodie",
        name: "Safire Horizon",
        price: 60,
        description: "Heavyweight dual-zip hoodie with utility patch pockets and DTG-ready clean surface.",
        images: [
            "images/safirehorizonziphoodiegreyfront.png",
            "images/safirehorizonziphoodiegreyback.png"
        ],
        colorways: [
            {
                name: "Grey",
                hex: "#B5B5B5",
                images: [
                    "images/safirehorizonziphoodiegreyfront.png",
                    "images/safirehorizonziphoodiegreyback.png"
                ]
            }
        ],
        stock: { S: 10, M: 10, L: 10, XL: 10, "2XL": 10 },
        sizes: ["S", "M", "L", "XL", "2XL"],
        sizeGuide: {
            inches: {
                sizes: ["S", "M", "L", "XL", "2XL"],
                length: [26.77, 27.56, 28.35, 29.13, 29.92],
                shoulder: [24.02, 24.80, 25.59, 26.38, 27.17],
                chest: [24.02, 24.80, 25.59, 26.38, 27.17],
                sleeveLength: [21.46, 21.85, 22.24, 22.64, 23.03]
            },
            centimeters: {
                sizes: ["S", "M", "L", "XL", "2XL"],
                length: [68, 70, 72, 74, 76],
                shoulder: [61, 63, 65, 67, 69],
                chest: [61, 63, 65, 67, 69],
                sleeveLength: [54.5, 55.5, 56.5, 57.5, 58.5]
            },
            howToMeasure: [
                {
                    title: "Length",
                    description: "Measure from where the shoulder seam meets the collar to the hem."
                },
                {
                    title: "Shoulder",
                    description: "Measure from where the shoulder seam meets the sleeve on one side to another side."
                },
                {
                    title: "Chest",
                    description: "Measure from the stitches below the armpits on one side to another."
                },
                {
                    title: "Sleeve length",
                    description: "Measure from where the shoulder seam meets armhole to the cuff."
                }
            ]
        },
        freeShipping: true,
        details: "This functional hoodie features a unique dual-zip design and practical patch pockets for utility-inspired style. The heavyweight fabric composition ensures warmth and durability. A versatile essential piece that bridges the gap between casual wear and technical outerwear, perfect for brands seeking functional basics. Optimized for DTG print applications.\n\nMinor batch differences can occur during blank garment production due to variations in fabric, dye and processing. This is common in apparel manufacturing, and we work hard to keep every item consistent.\n\nProduct Code\nRQ0020-C001-V2\n\nGender\nUnisex\n\nFeatures\nEffects\nZipper / Pocket\n\nFit\nOversized\n\nNeckline\nHooded\n\nSleeve Style\nDrop Shoulder\n\nSleeve Length\nLong Sleeve\n\nSeason\nAutumn / Winter\n\nStyle\nBasics / Casual / Sporty / Street\n\nMaterial\nMain Fabric: 61% cotton, 39% polyester; Contrast Fabric: 100% polyester\n\nFabric Weight\n420 gsm (12.4 oz)\n\nThickness\nThick\n\nBreathability\nModerate",
        shippingReturns: "Free shipping from U.S. fulfillment. International shipping available. Returns accepted within 30 days if unworn with tags.",
        careInstructions: "Machine wash at 30°C (gentle cycle)\nDo not bleach\nTumble dry low\nIron at low temperature, avoid ironing on print\nDo not dry clean"
    },
    {
        id: "signature-stitch-hoodie",
        name: "Signature Stitch",
        price: 60,
        description: "Slightly cropped unisex hoodie with a rugged frayed edge and enzyme-wash finish for a vintage worn-in look.",
        images: [
            "images/signaturestitchlightgrayfront.png",
            "images/signaturestitchlightgrayback.png"
        ],
        colorways: [
            {
                name: "Light Gray",
                hex: "#B7C0C8",
                images: [
                    "images/signaturestitchlightgrayfront.png",
                    "images/signaturestitchlightgrayback.png"
                ]
            },
            {
                name: "Blue",
                hex: "#A9B9C7",
                images: [
                    "images/signaturestitchbluefront.png",
                    "images/signaturestitchblueback.png"
                ]
            },
            {
                name: "Black",
                hex: "#2a2724",
                images: [
                    "images/signaturestitchblackfront.png",
                    "images/signaturestitchblackback.png"
                ]
            }
        ],
        stock: { S: 10, M: 10, L: 10, XL: 10, "2XL": 10 },
        sizes: ["S", "M", "L", "XL", "2XL"],
        sizeGuide: {
            inches: {
                sizes: ["S", "M", "L", "XL", "2XL"],
                length: [24.80, 25.59, 26.38, 27.17, 27.95],
                shoulder: [26.18, 26.77, 27.36, 27.95, 28.54],
                chest: [27.95, 28.74, 29.53, 30.31, 31.10],
                sleeveLength: [23.23, 23.62, 24.02, 24.41, 24.80]
            },
            centimeters: {
                sizes: ["S", "M", "L", "XL", "2XL"],
                length: [63, 65, 67, 69, 71],
                shoulder: [66.5, 68, 69.5, 71, 72.5],
                chest: [71, 73, 75, 77, 79],
                sleeveLength: [59, 60, 61, 62, 63]
            },
            howToMeasure: [
                {
                    title: "Length",
                    description: "Measure from where the shoulder seam meets the collar to the hem."
                },
                {
                    title: "Shoulder",
                    description: "Measure from where the shoulder seam meets the sleeve on one side to another side."
                },
                {
                    title: "Chest",
                    description: "Measure from the stitches below the armpits on one side to another."
                },
                {
                    title: "Sleeve length",
                    description: "Measure from where the shoulder seam meets armhole to the cuff."
                }
            ]
        },
        freeShipping: true,
        details: "This unisex hoodie boasts a slightly cropped silhouette with a rugged frayed edge and enzyme wash, giving it a vintage, worn-in appeal. Crafted from soft 350G fleece, it provides warmth and comfort. Complete the look with matching sweatpants #RK0004 for a stylish set. Ideal for casual wear, this hoodie is versatile, customizable with prints, and available in multiple colors. Perfect for all genders.\n\nMinor batch differences can occur during blank garment production due to variations in fabric, dye and processing. This is common in apparel manufacturing, and we work hard to keep every item consistent.\n\nDetails\nModel\nFeatures\nEffects\nWashed / Frayed / Slightly Cropped\n\nFit\nOversized\n\nNeckline\nHooded\n\nSleeve Style\nDrop Shoulder\n\nSleeve Length\nLong Sleeve\n\nSeason\nSpring / Autumn / Winter\n\nStyle\nBasics / Casual / Street\n\nCare Instructions\nCare set icon\nMachine wash at 30°C (gentle cycle)\nDo not bleach\nTumble dry low\nIron at low temperature, avoid ironing on print\nDo not dry clean\n\nFabric\nMaterial\n57.4% polyester, 36.8% cotton, 5.8% other fibers\n\nFabric Weight\n350 gsm (10.3 oz)\n\nThickness\nExtra Thick\n\nBreathability\nModerate for size guide here is inches Size Guide\n\n1-3 cm sizing differences may occur.",
        shippingReturns: "Free shipping from U.S. fulfillment. International shipping available. Returns accepted within 30 days if unworn with tags.",
        careInstructions: "Machine wash at 30°C (gentle cycle)\nDo not bleach\nTumble dry low\nIron at low temperature, avoid ironing on print\nDo not dry clean"
    },
    {
        id: "oversized-wavy-grid-tshirt",
        name: "Oversized Wavy-grid Safire T-Shirt",
        price: 40,
        description: "100% cotton oversized t shirt",
        images: [
            "images/skyblueoverwavyfront.png",
            "images/skyblueoverwavyback.png",
            "images/modelpage1wavygrid.png",
            "images/wavygridmodelpage2.png",
            "images/modelai-1.png"
        ],
        colorways: [
            {
                name: "Black",
                hex: "#2a2724",
                images: [
                    "images/blackoverwavyfront.png",
                    "images/blackoverwavyback.png",
                    "images/modelpage1wavygrid.png",
                    "images/wavygridmodelpage2.png",
                    "images/modelai-1.png"
                ]
            },
            {
                name: "White",
                hex: "#F5F5F5",
                images: [
                    "images/whiteoverwavyfront.png",
                    "images/whiteoverwavyback.png",
                    "images/modelpage1wavygrid.png",
                    "images/wavygridmodelpage2.png",
                    "images/modelai-1.png"
                ]
            },
            {
                name: "Coffee",
                hex: "#6F4E37",
                images: [
                    "images/coffeeoverwavyfront.png",
                    "images/coffeeoverwavyback.png",
                    "images/modelpage1wavygrid.png",
                    "images/wavygridmodelpage2.png",
                    "images/modelai-1.png"
                ]
            },
            {
                name: "Navy Blue",
                hex: "#1F3864",
                images: [
                    "images/navyblueoverwavyfront.png",
                    "images/navyblueoverwavyback.png",
                    "images/modelpage1wavygrid.png",
                    "images/wavygridmodelpage2.png",
                    "images/modelai-1.png"
                ]
            },
            {
                name: "Sky Blue",
                hex: "#87CEEB",
                images: [
                    "images/skyblueoverwavyfront.png",
                    "images/skyblueoverwavyback.png",
                    "images/modelpage1wavygrid.png",
                    "images/wavygridmodelpage2.png",
                    "images/modelai-1.png"
                ]
            }
        ],
        stock: { S: 10, M: 10, L: 10, XL: 10, "2XL": 10 },
        sizes: ["S", "M", "L", "XL", "2XL"],
        sizeGuide: {
            inches: {
                sizes: ["S", "M", "L", "XL", "2XL"],
                length: [27.95, 28.74, 29.53, 30.31, 31.10],
                shoulder: [19.68, 20.87, 22.05, 23.23, 24.41],
                chest: [20.87, 22.05, 23.23, 24.41, 25.59],
                sleeveLength: [8.66, 8.86, 9.06, 9.25, 9.45]
            },
            centimeters: {
                sizes: ["S", "M", "L", "XL", "2XL"],
                length: [71, 73, 75, 77, 79],
                shoulder: [50, 53, 56, 59, 62],
                chest: [53, 56, 59, 62, 65],
                sleeveLength: [22, 22.5, 23, 23.5, 24]
            },
            howToMeasure: [
                {
                    title: "Length",
                    description: "Measure from where the shoulder seam meets the collar to the hem."
                },
                {
                    title: "Shoulder",
                    description: "Measure from where the shoulder seam meets the sleeve on one side to another side."
                },
                {
                    title: "Chest",
                    description: "Measure from the stitches below the armpits on one side to another."
                },
                {
                    title: "Sleeve length",
                    description: "Measure from where the shoulder seam meets armhole to the cuff."
                }
            ]
        },
        freeShipping: true,
        details: "Channeling a modern streetwear aesthetic, this Unisex Oversized T-Shirt redefines the standard blank. The silhouette features dropped shoulders and a generous width, creating that sought-after structured drape that defines current trends. Constructed from dense, heavyweight cotton, it provides a substantial canvas that holds its shape through daily wear. The smooth surface is engineered for superior DTG and DTF results, ensuring your graphics pop with retail-quality sharpness. A true essential for brands demanding impact and durability.\n\nMinor batch differences can occur during blank garment production due to variations in fabric, dye and processing. This is common in apparel manufacturing, and we work hard to keep every item consistent.\n\nProduct Code\nRT0086-C001-V2\n\nGender\nUnisex\n\nFit\nOversized\n\nNeckline\nRound Neck / O-Neck\n\nSleeve Style\nDrop Shoulder\n\nSleeve Length\nShort Sleeve\n\nSeason\nSummer\n\nStyle\nBasics / Casual / Sporty\n\nMaterial\n100% cotton\n\nFabric Weight\n300 gsm (8.8 oz)\n\nThickness\nModerate\n\nBreathability\nModerate",
        shippingReturns: "Free shipping from U.S. fulfillment. International shipping available. Returns accepted within 30 days if unworn with tags.",
        careInstructions: "Machine wash at 30°C (gentle cycle)\nDo not bleach\nTumble dry low\nIron at low temperature, avoid ironing on print\nDo not dry clean"
    },
    {
        id: "safire-orbit-jersey",
        name: "Safire Orbit",
        price: 40,
        description: "Contrast collar striped soccer jersey with a clean athletic silhouette and a relaxed street-ready feel.",
        images: [
            "images/soccerkitfront.png",
            "images/soccerkitback.png"
        ],
        colorways: [
            {
                name: "Black",
                hex: "#2a2724",
                images: [
                    "images/soccerkitfront.png",
                    "images/soccerkitback.png"
                ]
            }
        ],
        stock: { S: 10, M: 10, L: 10, XL: 10 },
        sizes: ["S", "M", "L", "XL"],
        sizeGuide: {
            inches: {
                sizes: ["S", "M", "L", "XL"],
                length: [27.95, 28.74, 29.53, 30.31],
                shoulder: [19.68, 20.28, 20.87, 21.46],
                chest: [23.23, 24.02, 24.80, 25.59],
                sleeveLength: [10.75, 10.98, 11.22, 11.46]
            },
            centimeters: {
                sizes: ["S", "M", "L", "XL"],
                length: [71, 73, 75, 77],
                shoulder: [50, 51.5, 53, 54.5],
                chest: [59, 61, 63, 65],
                sleeveLength: [27.3, 27.9, 28.5, 29.1]
            },
            howToMeasure: [
                {
                    title: "Length",
                    description: "Measure from where the shoulder seam meets the collar to the hem."
                },
                {
                    title: "Shoulder",
                    description: "Measure from where the shoulder seam meets the sleeve on one side to another side."
                },
                {
                    title: "Chest",
                    description: "Measure from the stitches below the armpits on one side to another."
                },
                {
                    title: "Sleeve length",
                    description: "Measure from where the shoulder seam meets armhole to the cuff."
                }
            ]
        },
        freeShipping: true,
        details: "Safire's Contrast Collar Striped Soccer Jersey brings a classic athletic aesthetic to your catalog. Featuring a subtle vertical jacquard pattern and a sharp contrast collar, this top is accentuated by sporty dual stripes on the sleeves. Designed for versatility, it offers a comfortable fit suitable for both activewear and trendy 'blokecore' fashion. This item is an excellent canvas for Custom Sportswear, optimized for vibrant Custom DTF printing results to support your Dropshipping business.\n\nMinor batch differences can occur during blank garment production due to variations in fabric, dye and processing. This is common in apparel manufacturing, and we work hard to keep every item consistent.\n\nDetails\nModel\nFeatures\nFit\nLoose\nNeckline\nV-Neck\nSleeve Style\nDrop Shoulder\nSleeve Length\nShort Sleeve\nSeason\nSummer\nStyle\nBasics / Casual / Preppy / Sporty / Street\nCare Instructions\nMachine wash at 30°C (gentle cycle)\nDo not bleach\nTumble dry low\nIron at low temperature, avoid ironing on print\nDo not dry clean\nFabric\nMaterial\n100% polyester\nFabric Weight\n165 gsm (4.9 oz)\nThickness\nThin\nBreathability\nModerate",
        shippingReturns: "Free shipping from U.S. fulfillment. International shipping available. Returns accepted within 30 days if unworn with tags.",
        careInstructions: "Machine wash at 30°C (gentle cycle)\nDo not bleach\nTumble dry low\nIron at low temperature, avoid ironing on print\nDo not dry clean"
    },
    {
        id: "black-socrates-hoodie",
        name: "Socrates Hoodie",
        price: 60,
        description: "A heavyweight essential with a distressed finish and streetwear essentials fit.",
        images: [
            "images/blacksocratesfront.png",
            "images/blackbacksocrates.png",
            "images/D903B3FF-3B93-4F56-B874-256C9ED6DD71.PNG",
            "images/herosection2movement.png"
        ],
        colorways: [
            {
                name: "Black",
                hex: "#2a2724",
                images: [
                    "images/blacksocratesfront.png",
                    "images/blackbacksocrates.png",
                    "images/D903B3FF-3B93-4F56-B874-256C9ED6DD71.PNG",
                    "images/herosection2movement.png"
                ]
            },
            {
                name: "Sage",
                hex: "#4F6E66",
                images: [
                    "images/greensocratesfront.png",
                    "images/greensocratesback.png",
                    "images/D903B3FF-3B93-4F56-B874-256C9ED6DD71.PNG",
                    "images/herosection2movement.png"
                ]
            },
            {
                name: "Ash",
                hex: "#8B8C82",
                images: [
                    "images/greysocratesfront.png",
                    "images/greysocratesback.png",
                    "images/D903B3FF-3B93-4F56-B874-256C9ED6DD71.PNG",
                    "images/herosection2movement.png"
                ]
            },
            {
                name: "Indigo",
                hex: "#5E6480",
                images: [
                    "images/navysocratesfront.png",
                    "images/navysocratesback.png",
                    "images/D903B3FF-3B93-4F56-B874-256C9ED6DD71.PNG",
                    "images/herosection2movement.png"
                ]
            },
            {
                name: "Sand",
                hex: "#B68E68",
                images: [
                    "images/brownsocratesfront.png",
                    "images/brownsocratesback.png",
                    "images/D903B3FF-3B93-4F56-B874-256C9ED6DD71.PNG",
                    "images/herosection2movement.png"
                ]
            }
        ],
        sizes: ["S", "M", "L", "XL"],
        sizeGuide: {
            inches: {
                sizes: ["S", "M", "L", "XL"],
                length: [24.80, 25.39, 25.98, 26.57],
                shoulder: [22.44, 23.23, 24.02, 24.80],
                chest: [24.41, 25.20, 25.98, 26.77],
                sleeveLength: [22.44, 22.83, 23.23, 23.62]
            },
            centimeters: {
                sizes: ["S", "M", "L", "XL"],
                length: [63, 64.5, 66, 67.5],
                shoulder: [57, 59, 61, 63],
                chest: [62, 64, 66, 68],
                sleeveLength: [57, 58, 59, 60]
            },
            howToMeasure: [
                {
                    title: "Length",
                    description: "Measure from where the shoulder seam meets the collar to the hem."
                },
                {
                    title: "Shoulder",
                    description: "Measure from where the shoulder seam meets the sleeve on one side to another side."
                },
                {
                    title: "Chest",
                    description: "Measure from the stitches below the armpits on one side to another."
                },
                {
                    title: "Sleeve length",
                    description: "Measure from where the shoulder seam meets armhole to the cuff."
                }
            ]
        },
        details: "This hoodie combines a vintage wash with frayed details for a look that’s both edgy and comfortable. Crafted from 360 GSM fleece, it offers warmth without sacrificing style, making it ideal for layering or wearing solo. The relaxed fit and soft texture create the perfect canvas for your custom designs, adding a personal touch to this streetwear essential.\n\nEach piece is handcrafted, ensuring its uniqueness. Minor variations from website images are natural and highlight its artisanal quality.\n\nGender\nUnisex\n\nEffects\nWashed / Frayed\n\nFit\nLoose\n\nNeckline\nHooded\n\nSleeve Length\nLong Sleeve\n\nSeason\nAutumn / Winter\n\nStyle\nCasual / Street\n\nMaterial\n42% cotton, 53% polyester, 5% other fibers\n\nFabric Weight\n360 gsm (10.6 oz)\n\nThickness\nThicken\n\nElasticity\nSlight Stretch\n\nBreathability\nHigh",
        freeShipping: true,
        shippingReturns: "Free shipping from U.S. fulfillment. International shipping available. Returns accepted within 30 days if unworn with tags.",
        careInstructions: "Machine wash at 30°C (gentle cycle)\nDo not bleach\nTumble dry low\nIron at low temperature, avoid ironing on print\nDo not dry clean"
    },
    {
        id: "mesh-drawstring-shorts",
        name: "Mesh Drawstring Shorts",
        price: 40,
        description: "Performance mesh shorts with dual-layer breathability and an adjustable drawstring waist.",
        images: [
            "images/meshshortsblackfront.png",
            "images/meshshortsblackback.png",
            "images/meshshorts-1.png",
            "images/meshshort-2.png",
            "images/meshshorts-3.png",
            "images/meshshorts-4.png",
            "images/meshshort-5.png",
            "images/meshshorts-6.png",
            "images/meshshorts-7.png",
            "images/meshshorts-8.png",
            "images/Mesh%20Drawstring%20Shorts-mockups-21.png",
            "images/Mesh%20Drawstring%20Shorts-mockups-22.png"
        ],
        colorways: [
            {
                name: "Black",
                hex: "#2a2724",
                images: [
                    "images/meshshortsblackfront.png",
                    "images/meshshortsblackback.png",
                    "images/meshshorts-1.png",
                    "images/meshshort-2.png",
                    "images/meshshorts-3.png",
                    "images/meshshorts-4.png",
                    "images/meshshort-5.png",
                    "images/meshshorts-6.png",
                    "images/meshshorts-7.png",
                    "images/meshshorts-8.png",
                    "images/Mesh%20Drawstring%20Shorts-mockups-21.png",
                    "images/Mesh%20Drawstring%20Shorts-mockups-22.png"
                ]
            },
            {
                name: "Brown",
                hex: "#6E4A3B",
                images: [
                    "images/meshshortsbrownfront.png",
                    "images/meshshortsbrownback.png"
                ]
            },
            {
                name: "Colorful Blue",
                hex: "#3E6FB2",
                images: [
                    "images/meshshortscolorfulbluefront.png",
                    "images/meshshortscolorfulblueback.png"
                ]
            },
            {
                name: "Grey",
                hex: "#8E8E8E",
                images: [
                    "images/meshshortsgreyfront.png",
                    "images/meshshortsgreyback.png"
                ]
            },
            {
                name: "Purple",
                hex: "#6B4A9E",
                images: [
                    "images/meshshortspurplefront.png",
                    "images/meshshortspurpleback.png"
                ]
            },
            {
                name: "Sky Blue",
                hex: "#6EBBEA",
                images: [
                    "images/meshshortsskybluefront.png",
                    "images/meshshortsskyblueback.png"
                ]
            },
            {
                name: "Army Green",
                hex: "#5F6B46",
                images: [
                    "images/meshshortsarmygreenfront.png",
                    "images/messhortsarmygreenback.png"
                ]
            }
        ],
        sizes: ["S", "M", "L", "XL", "2XL", "3XL"],
        sizeGuide: {
            inches: {
                sizes: ["S", "M", "L", "XL", "2XL", "3XL"],
                length: [17.32, 17.72, 18.11, 18.50, 18.90, 19.29],
                waist: [13.78, 14.17, 14.57, 14.96, 15.35, 15.75],
                hip: [21.26, 22.05, 22.83, 23.62, 24.41, 25.20]
            },
            centimeters: {
                sizes: ["S", "M", "L", "XL", "2XL", "3XL"],
                length: [44, 45, 46, 47, 48, 49],
                waist: [35, 36, 37, 38, 39, 40],
                hip: [54, 56, 58, 60, 62, 64]
            },
            howToMeasure: [
                {
                    title: "Waist",
                    description: "Measure straight across the top of the waistband from edge to edge."
                },
                {
                    title: "Hip",
                    description: "Measure straight across the widest hip line from edge to edge."
                },
                {
                    title: "Length",
                    description: "Measure from the waistband to the leg opening or hem."
                }
            ]
        },
        freeShipping: true,
        details: "These performance shorts feature a functional dual-layer mesh construction and a drawstring waist for optimal breathability and comfort during activity. Made from 100% polyester for moisture-wicking. An essential piece for athleisure and sportswear collections, ideal for warm-weather training or casual wear.\n\nMinor batch differences can occur during blank garment production due to variations in fabric, dye and processing. This is common in apparel manufacturing, and we work hard to keep every item consistent.\n\nProduct Code\nRK0044-P001-V3\n\nGender\nUnisex\n\nEffects\nDrawstring / Pocket\n\nFit\nLoose\n\nSeason\nSummer\n\nStyle\nBasics / Casual / Sporty\n\nMaterial\n100% polyester\n\nFabric Weight\n145 gsm (4.3 oz)\n\nBreathability\nHigh",
        shippingReturns: "Free shipping from U.S. fulfillment. International shipping available. Returns accepted within 30 days if unworn with tags.",
        careInstructions: "Machine wash at 30°C (gentle cycle)\nDo not bleach\nTumble dry low\nIron at low temperature, avoid ironing on print\nDo not dry clean"
    },
    {
        id: "borough-oversized-tshirt",
        name: "Borough Tee",
        price: 40,
        description: "Streetwear oversized cotton t-shirt with a loose fit and clean custom-ready print areas.",
        images: [
            "images/updatedoversizebouroughblackfront.png",
            "images/updatedoversizedboroughblackback.png"
        ],
        colorways: [
            {
                name: "Black",
                hex: "#0A0A0A",
                images: [
                    "images/updatedoversizebouroughblackfront.png",
                    "images/updatedoversizedboroughblackback.png"
                ]
            },
            {
                name: "White",
                hex: "#F4F4F4",
                images: [
                    "images/updatedboroughfrontwhite.png",
                    "images/updatedboroughbackwhite.png"
                ]
            }
        ],
        sizes: ["S", "M", "L", "XL", "XXL"],
        sizeGuide: {
            inches: {
                sizes: ["S", "M", "L", "XL", "2XL"],
                length: [27.95, 28.74, 29.53, 30.31, 31.10],
                shoulder: [19.68, 20.87, 22.05, 23.23, 24.41],
                chest: [20.87, 22.05, 23.23, 24.41, 25.59],
                sleeveLength: [8.66, 8.86, 9.06, 9.25, 9.45]
            },
            centimeters: {
                sizes: ["S", "M", "L", "XL", "2XL"],
                length: [71, 73, 75, 77, 79],
                shoulder: [50, 53, 56, 59, 62],
                chest: [53, 56, 59, 62, 65],
                sleeveLength: [22, 22.5, 23, 23.5, 24]
            },
            howToMeasure: [
                {
                    title: "Length",
                    description: "Measure from where the shoulder seam meets the collar to the hem."
                },
                {
                    title: "Shoulder",
                    description: "Measure from where the shoulder seam meets the sleeve on one side to another side."
                },
                {
                    title: "Chest",
                    description: "Measure from the stitches below the armpits on one side to another."
                },
                {
                    title: "Sleeve length",
                    description: "Measure from where the shoulder seam meets armhole to the cuff."
                }
            ]
        },
        freeShipping: true,
        details: "Channeling a modern streetwear aesthetic, this Unisex Oversized T-Shirt redefines the standard blank. The silhouette features dropped shoulders and a generous width, creating that sought-after structured drape that defines current trends. Constructed from dense, heavyweight cotton, it provides a substantial canvas that holds its shape through daily wear. The smooth surface is engineered for superior DTG and DTF results, ensuring your graphics pop with retail-quality sharpness. A true essential for brands demanding impact and durability.\n\nMinor batch differences can occur during blank garment production due to variations in fabric, dye and processing. This is common in apparel manufacturing, and we work hard to keep every item consistent.\n\nDetails\nFeatures\nFit\nOversized\nNeckline\nRound Neck / O-Neck\nSleeve Style\nDrop Shoulder\nSleeve Length\nShort Sleeve\nSeason\nSummer\nStyle\nBasics / Casual / Sporty\nCare Instructions\nCare set icon\nMachine wash at 30°C (gentle cycle)\nDo not bleach\nTumble dry low\nIron at low temperature, avoid ironing on print\nDo not dry clean\nFabric\nMaterial\n100% cotton\nFabric Weight\n300 gsm (8.8 oz)\nThickness\nModerate\nBreathability\nModerate",
        shippingReturns: "Free shipping from U.S. fulfillment. International shipping available. Returns accepted within 30 days if unworn with tags.",
        careInstructions: "Machine wash at 30°C (gentle cycle)\nDo not bleach\nTumble dry low\nIron at low temperature, avoid ironing on print\nDo not dry clean"
    },
    {
        id: "vintage-crewneck",
        name: "Vintage",
        price: 60,
        description: "Classic heavyweight crewneck designed for layering or standalone wear in coordinated essential outfits.",
        images: [
            "images/vintagecrewneckapricotfront.png",
            "images/vintagecrewneckapricotback.png"
        ],
        colorways: [
            {
                name: "Apricot",
                hex: "#E6C5A8",
                images: [
                    "images/vintagecrewneckapricotfront.png",
                    "images/vintagecrewneckapricotback.png"
                ]
            },
            {
                name: "Black",
                hex: "#2a2724",
                images: [
                    "images/vintagecrewneckblackfront.png",
                    "images/vintagecrewneckblackback.png"
                ]
            },
            {
                name: "Coffee",
                hex: "#6F4E37",
                images: [
                    "images/vintagecrewneckcoffeefront.png",
                    "images/vintagecrewneckcoffee.png"
                ]
            },
            {
                name: "Dark Grey",
                hex: "#4B4B4B",
                images: [
                    "images/vintagecrewneckdarkgreyfront.png",
                    "images/vintagecrewneckdarkgreyback.png"
                ]
            },
            {
                name: "Retro Green",
                hex: "#5E6F58",
                images: [
                    "images/vintagecrewneckretrogreenfront.png",
                    "images/vintagecrewneckretrogreenback.png"
                ]
            }
        ],
        stock: { "2XS": 10, XS: 10, S: 10, M: 10, L: 10 },
        sizes: ["2XS", "XS", "S", "M", "L"],
        sizeGuide: {
            inches: {
                sizes: ["2XS", "XS", "S", "M", "L"],
                length: [25.59, 26.38, 27.17, 27.95, 28.74],
                chest: [22.83, 23.62, 24.41, 25.20, 25.98],
                shoulder: [22.44, 23.03, 23.62, 24.21, 24.80],
                sleeveLength: [20.47, 20.87, 21.26, 21.65, 22.05]
            },
            centimeters: {
                sizes: ["2XS", "XS", "S", "M", "L"],
                length: [65, 67, 69, 71, 73],
                chest: [58, 60, 62, 64, 66],
                shoulder: [57, 58.5, 60, 61.5, 63],
                sleeveLength: [52, 53, 54, 55, 56]
            },
            howToMeasure: [
                {
                    title: "Length",
                    description: "Measure from where the shoulder seam meets the collar to the hem."
                },
                {
                    title: "Shoulder",
                    description: "Measure from where the shoulder seam meets the sleeve on one side to another side."
                },
                {
                    title: "Chest",
                    description: "Measure from the stitches below the armpits on one side to another."
                },
                {
                    title: "Sleeve length",
                    description: "Measure from where the shoulder seam meets armhole to the cuff."
                }
            ]
        },
        freeShipping: true,
        details: "This classic crewneck sweatshirt features the same heavyweight 100% cotton construction as the rest of the collection, designed to pair seamlessly with the RK0035 pants. The versatile design serves as an ideal layering piece or standalone top. A foundational item for brands building coordinated essential outfits.\n\nMinor batch differences can occur during blank garment production due to variations in fabric, dye and processing. This is common in apparel manufacturing, and we work hard to keep every item consistent.\n\nProduct Code\nRW0045-C001-V2\n\nGender\nUnisex\n\nFit\nOversized\n\nNeckline\nRound Neck / O-Neck\n\nSleeve Style\nRegular Sleeve\n\nSleeve Length\nLong Sleeve\n\nSeason\nSpring / Autumn\n\nStyle\nBasics / Casual / Preppy / Sporty / Street\n\nMaterial\n100% cotton\n\nFabric Weight\n530 gsm (15.6 oz)\n\nBreathability\nModerate",
        shippingReturns: "Free shipping from U.S. fulfillment. International shipping available. Returns accepted within 30 days if unworn with tags.",
        careInstructions: "Machine wash at 30°C (gentle cycle)\nDo not bleach\nTumble dry low\nIron at low temperature, avoid ironing on print\nDo not dry clean"
    },
    {
        id: "not-for-everyone-hoodie",
        name: "Not For Everyone Hoodie",
        price: 60,
        description: "Snow-washed zip-through hoodie with a soft textured feel and relaxed streetwear fit.",
        images: [
            "images/updatednotforeveryonefront.png",
            "images/updatednotforeveryoneback.png"
        ],
        colorways: [
            {
                name: "Black",
                hex: "#2a2724",
                images: [
                    "images/updatednotforeveryonefront.png",
                    "images/updatednotforeveryoneback.png"
                ]
            }
        ],
        stock: { S: 10, M: 10, L: 10, XL: 10, "2XL": 10 },
        sizes: ["S", "M", "L", "XL", "2XL"],
        sizeGuide: {
            inches: {
                sizes: ["S", "M", "L", "XL", "2XL"],
                length: [24.80, 25.39, 25.98, 26.57, 27.17],
                shoulder: [22.44, 23.23, 24.02, 24.80, 25.59],
                chest: [24.41, 25.20, 25.98, 26.77, 27.56],
                sleeveLength: [22.44, 22.83, 23.23, 23.62, 24.02]
            },
            centimeters: {
                sizes: ["S", "M", "L", "XL", "2XL"],
                length: [63, 64.5, 66, 67.5, 69],
                shoulder: [57, 59, 61, 63, 65],
                chest: [62, 64, 66, 68, 70],
                sleeveLength: [57, 58, 59, 60, 61]
            },
            howToMeasure: [
                {
                    title: "Length",
                    description: "Measure from where the shoulder seam meets the collar to the hem."
                },
                {
                    title: "Shoulder",
                    description: "Measure from where the shoulder seam meets the sleeve on one side to another side."
                },
                {
                    title: "Chest",
                    description: "Measure from the stitches below the armpits on one side to another."
                },
                {
                    title: "Sleeve length",
                    description: "Measure from where the shoulder seam meets armhole to the cuff."
                }
            ]
        },
        freeShipping: true,
        details: "Presenting the Snow Washed Zip-Through Hoodie, perfect for custom branding. This hoodie features a unique snow-washed finish, offering a soft, textured feel. The zip-through design adds versatility, making it ideal for brands looking to add a stylish, comfortable piece to their casualwear collections.\n\nBatch variations are normal due to factors like temperature and materials, and we strive to minimize these differences as much as possible. We appreciate your understanding.\n\nProduct Code\nRU0074-P001-V3\n\nGender\nUnisex\n\nModel\nGender\nMale\n\nHeight\n186 cm / 6'1\"\n\nWeight\n70 kg / 154 lbs\n\nSize\nXL\n\nEffects\nWashed / Zipper\n\nFit\nLoose\n\nNeckline\nHooded\n\nSleeve Style\nDrop Shoulder\n\nSleeve Length\nLong Sleeve\n\nSeason\nSpring / Autumn / Winter\n\nStyle\nBasics / Casual / Street / Vintage\n\nMaterial\n42% cotton, 53% polyester, 5% other fibers\n\nFabric Weight\n355 gsm (10.5 oz)\n\nThickness\nThick\n\nBreathability\nModerate",
        shippingReturns: "Free shipping from U.S. fulfillment. International shipping available. Returns accepted within 30 days if unworn with tags.",
        careInstructions: "Machine wash at 30°C (gentle cycle)\nDo not bleach\nTumble dry low\nIron at low temperature, avoid ironing on print\nDo not dry clean"
    },
    {
        id: "classic-quarter-zip",
        name: "Classic Quarter Zip",
        price: 60,
        description: "Minimal quarter zip built with clean structure and an everyday luxury finish.",
        images: [
            "images/grayqzipfront.png",
            "images/grayqzipback.png",
            "images/modelimage1qzip.png",
            "images/modelimage2qzip.png"
        ],
        colorways: [
            {
                name: "Gray",
                hex: "#808080",
                images: [
                    "images/grayqzipfront.png",
                    "images/grayqzipback.png",
                    "images/modelimage1qzip.png",
                    "images/modelimage2qzip.png"
                ]
            },
            {
                name: "Black",
                hex: "#2a2724",
                images: [
                    "images/blackqzipfront.png",
                    "images/blackqzipback.png",
                    "images/modelimage1qzip.png",
                    "images/modelimage2qzip.png"
                ]
            },
            {
                name: "Cream",
                hex: "#F5F5DC",
                images: [
                    "images/creamqzipfront.png",
                    "images/creamqzipback.png",
                    "images/modelimage1qzip.png",
                    "images/modelimage2qzip.png"
                ]
            }
        ],
        stock: { S: 10, M: 10, L: 10, XL: 10, "2XL": 10, "3XL": 10 },
        sizes: ["S", "M", "L", "XL", "2XL", "3XL"],
        sizeGuide: {
            inches: {
                sizes: ["S", "M", "L", "XL", "2XL", "3XL"],
                length: [26.38, 27.17, 27.95, 28.74, 29.53, 30.31],
                shoulder: [22.83, 23.43, 24.02, 24.61, 25.20, 25.79],
                chest: [23.62, 24.41, 25.20, 25.98, 26.77, 27.56],
                sleeveLength: [21.65, 22.05, 22.44, 22.83, 23.23, 23.62]
            },
            centimeters: {
                sizes: ["S", "M", "L", "XL", "2XL", "3XL"],
                length: [67, 69, 71, 73, 75, 77],
                shoulder: [58, 59.5, 61, 62.5, 64, 65.5],
                chest: [60, 62, 64, 66, 68, 70],
                sleeveLength: [55, 56, 57, 58, 59, 60]
            },
            howToMeasure: [
                {
                    title: "Length",
                    description: "Measure from where the shoulder seam meets the collar to the hem."
                },
                {
                    title: "Shoulder",
                    description: "Measure from where the shoulder seam meets the sleeve on one side to another side."
                },
                {
                    title: "Chest",
                    description: "Measure from the stitches below the armpits on one side to another."
                },
                {
                    title: "Sleeve length",
                    description: "Measure from where the shoulder seam meets armhole to the cuff."
                }
            ]
        },
        freeShipping: true,
        details: "Safire's Quarter-Zip Drop Shoulder Sweatshirt elevates your casual lineup with a streamlined athletic feel. Featuring a high stand collar and a sleek metal zipper, this piece delivers a modern, relaxed silhouette. Detailed with practical side welt pockets and structured ribbed trims, it combines everyday utility with style. Perfectly suited for Custom Printing, this sweatshirt ensures high-quality results for Custom DTG and DTF projects. A reliable choice for Print-on-Demand businesses, it supports seamless global Dropshipping.\n\nMinor batch differences can occur during blank garment production due to variations in fabric, dye and processing. This is common in apparel manufacturing, and we work hard to keep every item consistent.\n\nGender\nUnisex\n\nEffects\nZipper / Pocket\n\nFit\nLoose\n\nNeckline\nLapel Collar\n\nSleeve Style\nDrop Shoulder\n\nSleeve Length\nLong Sleeve\n\nSeason\nSpring / Autumn\n\nStyle\nBasics / Casual / Sporty\n\nMaterial\n85% cotton, 15% polyester\n\nFabric Weight\n320 gsm (9.4 oz)\n\nThickness\nModerate\n\nBreathability\nModerate",
        shippingReturns: "Free shipping from U.S. fulfillment. International shipping available. Returns accepted within 30 days if unworn with tags.",
        careInstructions: "Machine wash at 30°C (gentle cycle)\nDo not bleach\nTumble dry low\nIron at low temperature, avoid ironing on print\nDo not dry clean"
    },
    {
        id: "varsity-jacket",
        name: "Varsity Jacket",
        price: 60,
        description: "SAFIRE's Contrast Piping Zip Bomber Jacket redefines athleisure with a polished edge and everyday comfort.",
        images: [
            "images/frontgreenwhitejacket.png",
            "images/backgreenwhitejacket.png"
        ],
        colorways: [
            {
                name: "Green / Cream",
                hex: "#0E6B4D",
                images: [
                    "images/frontgreenwhitejacket.png",
                    "images/backgreenwhitejacket.png"
                ]
            },
            {
                name: "Black / Cream",
        stock: { XS: 10, S: 10, M: 10, L: 10, XL: 10, "2XL": 10 },
        sizes: ["XS", "S", "M", "L", "XL", "2XL"],
        sizeGuide: {
            inches: {
                sizes: ["XS", "S", "M", "L", "XL", "2XL"],
                length: [26.18, 26.97, 27.76, 28.54, 29.33, 30.12],
                chest: [21.26, 22.05, 22.83, 23.62, 24.41, 25.20],
                sleeveLength: [29.72, 30.31, 30.91, 31.50, 32.09, 32.68]
            },
            centimeters: {
                sizes: ["XS", "S", "M", "L", "XL", "2XL"],
                length: [66.5, 68.5, 70.5, 72.5, 74.5, 76.5],
                chest: [54, 56, 58, 60, 62, 64],
                sleeveLength: [75.5, 77, 78.5, 80, 81.5, 83]
            },
            howToMeasure: [
                {
                    title: "Length",
                    description: "Measure from where the shoulder seam meets the collar to the hem."
                },
                {
                    title: "Shoulder",
                    description: "Measure from where the shoulder seam meets the sleeve on one side to another side."
                },
                {
                    title: "Chest",
                    description: "Measure from the stitches below the armpits on one side to another."
                },
                {
                    title: "Sleeve length",
                    description: "Measure from where the shoulder seam meets armhole to the cuff."
                }
            ]
        },
                images: [
                    "images/frontblackcreamjacket.png",
                    "images/backblackcreamjacket.png"
                ]
            },
            {
                name: "Cream / Navy",
                hex: "#F5F5DC",
                images: [
                    "images/frontcreamnavyjacket.png",
                    "images/backcreamnavyjacket.png"
                ]
            },
            {
                name: "Navy / Cream",
                hex: "#1F315D",
                images: [
                    "images/frontnavycreamjacket.png",
                    "images/backnavycreamjacket.webp"
                ]
            },
            {
                name: "Purple / Navy",
                hex: "#7E5A9B",
                images: [
                    "images/frontpurplejacket.png",
                    "images/backpurplejacket.png"
                ]
            },
            {
                name: "Red / Cream",
                hex: "#B32134",
                images: [
                    "images/frontredwhitejacket.png",
                    "images/backredwhitejacket.png"
                ]
            }
        ],
        stock: { XS: 10, S: 10, M: 10, L: 10, XL: 10, "2XL": 10 },
        sizes: ["XS", "S", "M", "L", "XL", "2XL"],
        sizeGuide: {
            inches: {
                sizes: ["XS", "S", "M", "L", "XL", "2XL"],
                length: [26.18, 26.97, 27.76, 28.54, 29.33, 30.12],
                chest: [21.26, 22.05, 22.83, 23.62, 24.41, 25.20],
                sleeveLength: [29.72, 30.31, 30.91, 31.50, 32.09, 32.68]
            },
            centimeters: {
                sizes: ["XS", "S", "M", "L", "XL", "2XL"],
                length: [66.5, 68.5, 70.5, 72.5, 74.5, 76.5],
                chest: [54, 56, 58, 60, 62, 64],
                sleeveLength: [75.5, 77, 78.5, 80, 81.5, 83]
            },
            howToMeasure: [
                {
                    title: "Length",
                    description: "Measure from where the shoulder seam meets the collar to the hem."
                },
                {
                    title: "Shoulder",
                    description: "Measure from where the shoulder seam meets the sleeve on one side to another side."
                },
                {
                    title: "Chest",
                    description: "Measure from the stitches below the armpits on one side to another."
                },
                {
                    title: "Sleeve length",
                    description: "Measure from where the shoulder seam meets armhole to the cuff."
                }
            ]
        },
        freeShipping: true,
        details: "Material\nMain Fabric: 48.9% polyester, 43.4% cotton, 7.7% spandex; Contrast Fabric: 95.6% polyester, 4.4% spandex\n\nFabric Weight\n400 gsm (11.8 oz)\n\nThickness\nModerate\n\nBreathability\nModerate\n\nEffects\nZipper / Pocket\n\nFit\nLoose\n\nNeckline\nStand Collar\n\nSleeve Style\nDrop Shoulder\n\nSleeve Length\nLong Sleeve\n\nSeason\nWinter\n\nStyle\nBasics / Casual / Preppy / Sporty / Street\n\nGender\nUnisex\n\nSafire's Contrast Piping Zip Bomber Jacket redefines athleisure with a polished edge. Featuring distinct contrast piping along the shoulders and sporty striped ribbed trims at the collar, cuffs, and hem, this outerwear piece offers a retro-inspired look. The design includes a full-zip closure, practical side pockets, and a relaxed drop-shoulder fit for everyday comfort. Ideal for creating high-quality Custom Jackets, it is specifically optimized for Custom DTF printing to ensure vibrant results. Expand your offering with this stylish essential, ready for seamless Print-on-Demand and Dropshipping fulfillment.\n\nMinor batch differences can occur during blank garment production due to variations in fabric, dye and processing. This is common in apparel manufacturing, and we work hard to keep every item consistent.",
        shippingReturns: "Free shipping from U.S. fulfillment. International shipping available. Returns accepted within 30 days if unworn with tags.",
        careInstructions: "Machine wash at 30°C (gentle cycle)\nDo not bleach\nTumble dry low\nIron at low temperature, avoid ironing on print\nDo not dry clean"
    },
    // Plain Hoodie (cropped-fleece-hoodie) removed per request
    {
        id: "safire-shores-crewneck",
        name: "Safire Shores",
        price: 50,
        description: "Essential drop-shoulder crewneck with technical comfort, shape retention, and clean all-season layering.",
        images: [
            "images/safireshoresbluefront.png",
            "images/safireshoresblueback.png"
        ],
        colorways: [
            {
                name: "Sky Blue",
                hex: "#C8F2F4",
                images: [
                    "images/safireshoresbluefront.png",
                    "images/safireshoresblueback.png"
                ]
            }
        ],
        stock: { S: 10, M: 10, L: 10, XL: 10, "2XL": 10, "3XL": 10 },
        sizes: ["S", "M", "L", "XL", "2XL", "3XL"],
        sizeGuide: {
            inches: {
                sizes: ["S", "M", "L", "XL", "2XL", "3XL"],
                length: [27.17, 27.95, 28.74, 29.53, 30.31, 30.71],
                chest: [21.26, 22.05, 22.83, 23.62, 24.41, 25.20],
                shoulder: [20.83, 21.54, 22.24, 22.95, 23.66, 24.37],
                sleeveLength: [21.81, 22.13, 22.44, 22.76, 23.07, 23.39]
            },
            centimeters: {
                sizes: ["S", "M", "L", "XL", "2XL", "3XL"],
                length: [69, 71, 73, 75, 77, 78],
                chest: [54, 56, 58, 60, 62, 64],
                shoulder: [52.9, 54.7, 56.5, 58.3, 60.1, 61.9],
                sleeveLength: [55.4, 56.2, 57, 57.8, 58.6, 59.4]
            },
            howToMeasure: [
                {
                    title: "Length",
                    description: "Measure from where the shoulder seam meets the collar to the hem."
                },
                {
                    title: "Shoulder",
                    description: "Measure from where the shoulder seam meets the sleeve on one side to another side."
                },
                {
                    title: "Chest",
                    description: "Measure from the stitches below the armpits on one side to another."
                },
                {
                    title: "Sleeve length",
                    description: "Measure from where the shoulder seam meets armhole to the cuff."
                }
            ]
        },
        freeShipping: true,
        details: "This crewneck sweatshirt showcases a contemporary drop shoulder design in an essential silhouette. The technical fabric blend provides excellent comfort and shape retention. A versatile layering piece recommended for core collections, easily branded to create cohesive outfit options.\n\nMinor batch differences can occur during blank garment production due to variations in fabric, dye and processing. This is common in apparel manufacturing, and we work hard to keep every item consistent.\n\nProduct Code\nRW0029-P001-V2\n\nGender\nUnisex\n\nFit\nLoose\n\nNeckline\nRound Neck / O-Neck\n\nSleeve Style\nDrop Shoulder\n\nSleeve Length\nLong Sleeve\n\nSeason\nAutumn / Winter\n\nStyle\nBasics / Casual / Preppy / Sporty / Street\n\nMaterial\nMain Fabric: 48.9% polyester, 43.4% cotton, 7.7% spandex; Contrast Fabric: 95.6% polyester, 4.4% spandex\n\nFabric Weight\n400 gsm (11.8 oz)\n\nThickness\nModerate\n\nBreathability\nModerate",
        shippingReturns: "Free shipping from U.S. fulfillment. International shipping available. Returns accepted within 30 days if unworn with tags.",
        careInstructions: "Machine wash at 30°C (gentle cycle)\nDo not bleach\nTumble dry low\nIron at low temperature, avoid ironing on print\nDo not dry clean"
    },
    {
        id: "safire-sweatpants",
        name: "Script Sweatpants",
        price: 50,
        description: "Elevate your streetwear lineup with these heavyweight cotton sweatpants. Designed with a distinct balloon silhouette and a loose fit, this pair features a striking mineral wash effect that adds vintage character.",
        selectedColor: 3,
        images: [
            "images/lightgreysetpantsfront.png",
            "images/lightgreypantssetback.png"
        ],
        colorways: [
            {
                name: "Pink",
                hex: "#F7C2CF",
                isNew: true,
                images: [
                    "images/pinkpantssetfront.png?v=20261102-pink-source",
                    "images/pinkpantssetback.png?v=20261102-pink-source"
                ]
            },
            {
                name: "Black",
                hex: "#2a2724",
                images: [
                    "images/blackpoantssetfront.png",
                    "images/blackpantsbackset.png"
                ]
            },
            {
                name: "Haze Blue",
                hex: "#B9C9D8",
                images: [
                    "images/hazebluepantssetfront.png",
                    "images/hazebluesetpantsback.png"
                ]
            },
            {
                name: "Light Grey",
                hex: "#C8CFCF",
                images: [
                    "images/lightgreysetpantsfront.png",
                    "images/lightgreypantssetback.png"
                ]
            }
        ],
        stock: { S: 10, M: 10, L: 10, XL: 10, "2XL": 10 },
        sizes: ["S", "M", "L", "XL", "2XL"],
        sizeGuide: {
            inches: {
                sizes: ["S", "M", "L", "XL", "2XL"],
                length: [40.94, 41.73, 42.52, 43.31, 44.09],
                waist: [12.60, 13.39, 14.17, 14.96, 15.75],
                hip: [22.83, 23.62, 24.41, 25.20, 25.98]
            },
            centimeters: {
                sizes: ["S", "M", "L", "XL", "2XL"],
                length: [104, 106, 108, 110, 112],
                waist: [32, 34, 36, 38, 40],
                hip: [58, 60, 62, 64, 66]
            },
            howToMeasure: [
                {
                    title: "Waist",
                    description: "Measure straight across the narrowest waist line from edge to edge."
                },
                {
                    title: "Hip",
                    description: "Measure straight across the widest hip line from edge to edge."
                },
                {
                    title: "Length",
                    description: "Measure from the waistband to the leg opening or hem."
                }
            ]
        },
        freeShipping: true,
        details: "Elevate your streetwear lineup with these heavyweight cotton sweatpants. Designed with a distinct balloon silhouette and a loose fit, this pair features a striking mineral wash effect that adds vintage character. Engineered for ultimate comfort, they come equipped with an elastic waist, practical slash pockets, and a clean straight hem. Perfect for everyday casual wear, skateboarding, or street dance, these pants offer a solid custom canvas for DTG and DTF printing. This Unisex essential combines a bold grunge aesthetic with modern athleisure comfort.\n\nMinor batch differences can occur during blank garment production due to variations in fabric, dye and processing. This is common in apparel manufacturing, and we work hard to keep every item consistent.\n\nDetails\nModel\nFeatures\nEffects\nWashed / Elastic Waist / Pocket\nFit\nLoose\nSeason\nSpring / Autumn\nStyle\nBasics / Casual / Street / Vintage\nCare Instructions\nMachine wash at 30°C (gentle cycle)\nDo not bleach\nTumble dry low\nIron at low temperature, avoid ironing on print\nDo not dry clean\nFabric\nMaterial\n85% cotton, 15% polyester\nFabric Weight\n350 gsm (10.3 oz)\nThickness\nThick\nBreathability\nModerate",
        shippingReturns: "Free shipping from U.S. fulfillment. International shipping available. Returns accepted within 30 days if unworn with tags.",
        careInstructions: "Machine wash at 30°C (gentle cycle)\nDo not bleach\nTumble dry low\nIron at low temperature, avoid ironing on print\nDo not dry clean"
    },
    {
        id: "script-zip-hoodie",
        name: "Script Zip",
        price: 60,
        description: "Unisex full-zip hoodie with a mineral wash finish, boxy loose fit, and easy print-ready construction.",
        selectedColor: 3,
        images: [
            "images/lightgreyzipsetfront.png",
            "images/lightgreyzipsetback.png"
        ],
        colorways: [
            {
                name: "Pink",
                hex: "#F7C2CF",
                isNew: true,
                images: [
                    "images/pinkzipsetfront.png?v=20261102-pink-source",
                    "images/pinkzipsetback.png?v=20261102-pink-source"
                ]
            },
            {
                name: "Black",
                hex: "#2a2724",
                images: [
                    "images/blackzipsetfront.png",
                    "images/blackzipsetback.png"
                ]
            },
            {
                name: "Haze Blue",
                hex: "#B9C9D8",
                images: [
                    "images/hazebluezipsetfront.png",
                    "images/hazebluezipsetback.png"
                ]
            },
            {
                name: "Light Grey",
                hex: "#C8CFCF",
                images: [
                    "images/lightgreyzipsetfront.png",
                    "images/lightgreyzipsetback.png"
                ]
            }
        ],
        stock: { S: 10, M: 10, L: 10, XL: 10, "2XL": 10 },
        sizes: ["S", "M", "L", "XL", "2XL"],
        sizeGuide: {
            inches: {
                sizes: ["S", "M", "L", "XL", "2XL"],
                length: [24.41, 25.20, 25.98, 26.77, 27.56],
                shoulder: [22.05, 22.83, 23.62, 24.41, 25.20],
                chest: [23.62, 24.41, 25.20, 25.98, 26.77],
                sleeveLength: [24.80, 25.20, 25.59, 25.98, 26.38]
            },
            centimeters: {
                sizes: ["S", "M", "L", "XL", "2XL"],
                length: [62, 64, 66, 68, 70],
                shoulder: [56, 58, 60, 62, 64],
                chest: [60, 62, 64, 66, 68],
                sleeveLength: [63, 64, 65, 66, 67]
            },
            howToMeasure: [
                {
                    title: "Length",
                    description: "Measure from where the shoulder seam meets the collar to the hem."
                },
                {
                    title: "Shoulder",
                    description: "Measure from where the shoulder seam meets the sleeve on one side to another side."
                },
                {
                    title: "Chest",
                    description: "Measure from the stitches below the armpits on one side to another."
                },
                {
                    title: "Sleeve length",
                    description: "Measure from where the shoulder seam meets armhole to the cuff."
                }
            ]
        },
        freeShipping: true,
        details: "Elevate your streetwear rotation with this Unisex full zip hoodie. Crafted from midweight knit cotton, it features a distinct mineral wash effect for a vintage grunge aesthetic. The boxy silhouette and loose fit are complemented by drop shoulders and a short length, creating a modern, relaxed drape. Functional details include a full-zip closure, patch pockets, and classic ribbed cuffs and hem. Engineered for DTG and DTF customization, this hoodie is the ultimate canvas for your brand's unique graphic designs.\n\nMinor batch differences can occur during blank garment production due to variations in fabric, dye and processing. This is common in apparel manufacturing, and we work hard to keep every item consistent.\n\nDetails\nProduct Code\nUT0291-C001-V2\nGender\nUnisex\nModel\nFeatures\nEffects\nWashed / Snow Wash / Zipper / Pocket\nFit\nLoose\nNeckline\nHooded\nSleeve Style\nRegular Sleeve\nSleeve Length\nLong Sleeve\nSeason\nAutumn / Winter\nStyle\nBasics / Casual / Street / Vintage\nCare Instructions\nMachine wash at 30°C (gentle cycle)\nDo not bleach\nTumble dry low\nIron at low temperature, avoid ironing on print\nDo not dry clean\nFabric\nMaterial\n85% cotton, 15% polyester\nFabric Weight\n350 gsm (10.3 oz)\nThickness\nModerate\nBreathability\nModerate",
        shippingReturns: "Free shipping from U.S. fulfillment. International shipping available. Returns accepted within 30 days if unworn with tags.",
        careInstructions: "Machine wash at 30°C (gentle cycle)\nDo not bleach\nTumble dry low\nIron at low temperature, avoid ironing on print\nDo not dry clean"
    },
    {
        id: "melt-sweatshirt",
        name: "Melt Sweatshirt",
        price: 45,
        description: "Durable 320 gsm cotton-poly crewneck designed for everyday comfort and clean chest/back print placement.",
        images: [
            "images/meltsweatshirtfront.png",
            "images/meltsweatshirtback.png"
        ],
        colorways: [
            {
                name: "Blue",
                hex: "#AFCDF8",
                images: [
                    "images/meltsweatshirtfront.png",
                    "images/meltsweatshirtback.png"
                ]
            }
        ],
        stock: { XS: 10, S: 10, M: 10, L: 10, XL: 10 },
        sizes: ["XS", "S", "M", "L", "XL"],
        sizeGuide: {
            inches: {
                sizes: ["XS", "S", "M", "L", "XL", "2XL"],
                length: [27.17, 27.95, 28.74, 29.53, 30.31, 31.10],
                chest: [20.47, 21.26, 22.05, 22.83, 23.62, 24.41],
                shoulder: [17.13, 17.72, 18.31, 18.90, 19.49, 20.08],
                sleeveLength: [24.02, 24.61, 25.20, 25.79, 26.38, 26.97]
            },
            centimeters: {
                sizes: ["XS", "S", "M", "L", "XL", "2XL"],
                length: [69, 71, 73, 75, 77, 79],
                chest: [52, 54, 56, 58, 60, 62],
                shoulder: [43.5, 45, 46.5, 48, 49.5, 51],
                sleeveLength: [61, 62.5, 64, 65.5, 67, 68.5]
            },
            howToMeasure: [
                {
                    title: "Length",
                    description: "Measure from where the shoulder seam meets the collar to the hem."
                },
                {
                    title: "Shoulder",
                    description: "Measure from where the shoulder seam meets the sleeve on one side to another side."
                },
                {
                    title: "Chest",
                    description: "Measure from the stitches below the armpits on one side to another."
                },
                {
                    title: "Sleeve length",
                    description: "Measure from where the shoulder seam meets armhole to the cuff."
                }
            ]
        },
        freeShipping: true,
        details: "Crafted from a robust 320g cotton-polyester blend, this classic crewneck offers reliable warmth and long-lasting durability for everyday wear. The medium-weight interior keeps comfort consistent across seasons, while the clean front and back panels make it ideal for chest or back artwork. A strong foundational sweatshirt for basics, team merchandise, and print collections.\n\nMinor batch differences can occur during blank garment production due to variations in fabric, dye and processing. This is common in apparel manufacturing, and we work hard to keep every item consistent.\n\nGender\nUnisex\n\nFit\nLoose\n\nNeckline\nRound Neck / O-Neck\n\nSleeve Style\nRegular Sleeve\n\nSleeve Length\nLong Sleeve\n\nSeason\nSpring / Autumn\n\nStyle\nBasics / Casual / Sporty\n\nMaterial\n85% cotton, 15% polyester\n\nFabric Weight\n320 gsm (9.4 oz)\n\nThickness\nThick\n\nBreathability\nModerate",
        shippingReturns: "Free shipping from U.S. fulfillment. International shipping available. Returns accepted within 30 days if unworn with tags.",
        careInstructions: "Machine wash at 30°C (gentle cycle)\nDo not bleach\nTumble dry low\nIron at low temperature, avoid ironing on print\nDo not dry clean"
    },
    {
        id: "melt-shirt",
        name: "Melt Shirt",
        price: 30,
        description: "100% cotton tee with breathable comfort and two large print areas for standout front and back designs.",
        images: [
            "images/meltshirtfront.png",
            "images/meltshirtback.png"
        ],
        colorways: [
            {
                name: "Brown",
                hex: "#6F4E37",
                images: [
                    "images/meltshirtfront.png",
                    "images/meltshirtback.png"
                ]
            }
        ],
        stock: { S: 10, M: 10, L: 10, XL: 10, XXL: 10 },
        sizes: ["S", "M", "L", "XL", "XXL"],
        sizeGuide: {
            inches: {
                sizes: ["S", "M", "L", "XL", "XXL"],
                length: [27.56, 28.35, 29.13, 29.92, 30.71],
                shoulder: [21.14, 21.73, 22.44, 23.15, 23.86],
                chest: [21.85, 22.64, 23.62, 24.61, 25.59],
                sleeveLength: [8.23, 8.43, 8.66, 8.90, 9.13]
            },
            centimeters: {
                sizes: ["S", "M", "L", "XL", "XXL"],
                length: [70, 72, 74, 76, 78],
                shoulder: [53.7, 55.2, 57, 58.8, 60.6],
                chest: [55.5, 57.5, 60, 62.5, 65],
                sleeveLength: [20.9, 21.4, 22, 22.6, 23.2]
            },
            howToMeasure: [
                {
                    title: "Length",
                    description: "Measure from where the shoulder seam meets the collar to the hem."
                },
                {
                    title: "Shoulder",
                    description: "Measure from where the shoulder seam meets the sleeve on one side to another side."
                },
                {
                    title: "Chest",
                    description: "Measure from the stitches below the armpits on one side to another."
                },
                {
                    title: "Sleeve length",
                    description: "Measure from where the shoulder seam meets armhole to the cuff."
                }
            ]
        },
        freeShipping: true,
        details: "Let your design take center stage with two large print areas on a solid color background. Made from 100% cotton, this tee offers breathability, durability, and long-lasting comfort. Whether you are showcasing bold graphics or subtle designs, this t-shirt is your canvas to make a lasting impression.\n\nBatch variations are normal due to factors like temperature and materials, and we strive to minimize these differences as much as possible. We appreciate your understanding.\n\nGender\nUnisex\n\nFit\nLoose\n\nNeckline\nRound Neck / O-Neck\n\nSleeve Style\nDrop Shoulder\n\nSleeve Length\nShort Sleeve\n\nSeason\nSpring / Summer\n\nStyle\nCasual / Street\n\nMaterial\n100% cotton\n\nFabric Weight\n230 gsm (6.8 oz)\n\nThickness\nThin\n\nElasticity\nNon-Stretch\n\nBreathability\nModerate",
        shippingReturns: "Free shipping from U.S. fulfillment. International shipping available. Returns accepted within 30 days if unworn with tags.",
        careInstructions: "Machine wash at 30°C (gentle cycle)\nDo not bleach\nTumble dry low\nIron at low temperature, avoid ironing on print\nDo not dry clean"
    },
];

const stripePrices = {
    "safire-horizon-zip-hoodie": "price_1Tn7mf9S93tBM5OXMTuyhDn8",
    "signature-stitch-hoodie": "price_1UKknS9S93tBM5OXx0XjRbaR",
    "black-socrates-hoodie": "price_1TWnb69S93tBM5OXzBZrBSKa",
    "classic-quarter-zip": "price_1TWnYV9S93tBM5OX0jOJ8u43",
    "varsity-jacket": "price_1TWnWp9S93tBM5OXTgymoZtv",
    // "cropped-fleece-hoodie": removed
    "borough-oversized-tshirt": "price_1TcWCr9S93tBM5OXIdgtpFMB",
    "borough-oversized-t-shirt": "price_1TMbOM9S93tBM5OXaKt24jzl",
    "vintage-crewneck": "price_1Tf2KR9S93tBM5OXSLZRESp5",
    "not-for-everyone-hoodie": "price_1TYzPh9S93tBM5OXiV6SZO7H",
    "mesh-drawstring-shorts": "price_1Tf2Hk9S93tBM5OXMbmC3MTt",
    "oversized-wavy-grid-tshirt": "price_1TcWB99S93tBM5OXzL2nuQu8v",
    "safire-shores-crewneck": "price_1Tf2Pl9S93tBM5OXRSWbhH2E",
    "melt-sweatshirt": "price_1U1GJR9S93tBM5OXwsrNfiYx",
    "melt-shirt": "price_1U1GSA9S93tBM5OXN3ORImmZ",
    "safire-orbit-jersey": "price_1U99IT9S93tBM5OXGmptSRPB",
    "orbit-jersey": "price_1U99IT9S93tBM5OXGmptSRPB",
    "safire-sweatpants": "price_1U9IQQ9S93tBM5OXwYLYL88B",
    "script-zip-hoodie": "price_1UAcxO9S93tBM5OXt0o1yT66",
    "waffle-hoodie": "price_1UTXjW9S93tBM5OXzfaI5odJ",
    "waffle-beanie": "price_1UTAX49S93tBM5OXgLXdOdRJ",
    "waffle-barrel": "price_1UTXFO9S93tBM5OXH3SzMFfm"
};

if (typeof module !== 'undefined' && module.exports) {
    module.exports = { products, stripePrices };
}
