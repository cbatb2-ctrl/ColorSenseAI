// ==========================================
// ColorSense AI
// Mixing Knowledge Base
// Version 4.0.4A
// ==========================================
//
// ฐานความรู้การผสมสีโปสเตอร์
//
// หลักการสำคัญ
// 1. แม่สี = แดง เหลือง น้ำเงิน
// 2. สีขั้นที่ 2 = แม่สี + แม่สี 50:50
// 3. สีขั้นที่ 3 = สีขั้นที่ 2 + แม่สี 50:50
// 4. สีอ่อน = สีฐาน + สีขาว
// 5. สีหม่น = สีฐาน + สีคู่ตรงข้ามเล็กน้อย
//
// หมายเหตุ:
// อัตราส่วน 50:50 เป็นหลักการสำหรับการเรียนการสอน
// ไม่ใช่การบังคับค่า RGB ให้เป็นค่าเฉลี่ย
// ==========================================


const MIXING_KNOWLEDGE = {

    // ======================================
    // สีขั้นที่ 1
    // ======================================

    primary: {

        "แดง": {
            ingredients: ["แดง"],
            type: "primary"
        },

        "เหลือง": {
            ingredients: ["เหลือง"],
            type: "primary"
        },

        "น้ำเงิน": {
            ingredients: ["น้ำเงิน"],
            type: "primary"
        }
        
    },


    // ======================================
    // สีขั้นที่ 2
    // ======================================

    secondary: {

        "ส้ม": {
            ingredients: ["แดง", "เหลือง"],
            ratio: [50, 50],
            type: "secondary"
        },

        "เขียว": {
            ingredients: ["เหลือง", "น้ำเงิน"],
            ratio: [50, 50],
            type: "secondary"
        },

        "ม่วง": {
            ingredients: ["แดง", "น้ำเงิน"],
            ratio: [50, 50],
            type: "secondary"
        }

    },


    // ======================================
    // สีขั้นที่ 3
    // ======================================

    tertiary: {

        "ส้มแดง": {
            ingredients: ["แดง", "ส้ม"],
            ratio: [50, 50],
            type: "tertiary"
        },

        "ส้มเหลือง": {
            ingredients: ["ส้ม", "เหลือง"],
            ratio: [50, 50],
            type: "tertiary"
        },

        "เขียวเหลือง": {
            ingredients: ["เหลือง", "เขียว"],
            ratio: [50, 50],
            type: "tertiary"
        },

        "เขียวน้ำเงิน": {
            ingredients: ["เขียว", "น้ำเงิน"],
            ratio: [50, 50],
            type: "tertiary"
        },

        "ม่วงน้ำเงิน": {
            ingredients: ["น้ำเงิน", "ม่วง"],
            ratio: [50, 50],
            type: "tertiary"
        },

        "ม่วงแดง": {
            ingredients: ["ม่วง", "แดง"],
            ratio: [50, 50],
            type: "tertiary"
        }

    },


    // ======================================
    // สีอ่อน
    // ======================================

    lightColors: {

        "ชมพู": {
            base: "แดง",
            modifier: "ขาว",
            purpose: "เพิ่มความสว่าง",
            type: "light"
        },

        "ฟ้าอ่อน": {
            base: "น้ำเงิน",
            modifier: "ขาว",
            purpose: "เพิ่มความสว่าง",
            type: "light"
        },

        "เขียวอ่อน": {
            base: "เขียว",
            modifier: "ขาว",
            purpose: "เพิ่มความสว่าง",
            type: "light"
        },

        "เหลืองอ่อน": {
            base: "เหลือง",
            modifier: "ขาว",
            purpose: "เพิ่มความสว่าง",
            type: "light"
        },

        "ส้มอ่อน": {
            base: "ส้ม",
            modifier: "ขาว",
            purpose: "เพิ่มความสว่าง",
            type: "light"
        },

        "ม่วงอ่อน": {
            base: "ม่วง",
            modifier: "ขาว",
            purpose: "เพิ่มความสว่าง",
            type: "light"
        }

    },


    // ======================================
    // การทำสีหม่น
    // ======================================

muted: {

    "แดงหม่น": {
        base: "แดง",
        modifier: "เขียว",
        ratio: [80, 20],
        purpose: "ลดความสด",
        type: "muted",
        adjustments: {
            lighter: {
                ingredients: ["แดง", "ขาว"],
                ratio: [80, 20],
                instruction: "เริ่มจากสีแดง 80 ส่วน + สีขาว 20 ส่วน หากยังไม่สว่างพอ ให้เพิ่มสีขาวทีละน้อย"
            },
            darker: {
                ingredients: ["แดง"],
                instruction: "เพิ่มสีแดงทีละน้อยเพื่อปรับความเข้ม"
            },
            saturation: {
                ingredients: ["เขียว"],
                instruction: "เพิ่มสีเขียวทีละน้อยเพื่อลดความสด หรือเพิ่มสีแดงหากสีหม่นเกินไป"
            }
        }
    },

    "ส้มหม่น": {
        base: "ส้ม",
        modifier: "น้ำเงิน",
        ratio: [80, 20],
        purpose: "ลดความสด",
        type: "muted",
        adjustments: {
           lighter: {
                ingredients: ["ส้ม", "ขาว"],
                ratio: [80, 20],
                instruction: "เริ่มจากสีส้ม 80 ส่วน + สีขาว 20 ส่วน หากยังไม่สว่างพอ ให้เพิ่มสีขาวทีละน้อย"
            },
            darker: {
                ingredients: ["ส้ม"],
                instruction: "เพิ่มสีส้มทีละน้อยเพื่อปรับความเข้ม"
            },
            saturation: {
                ingredients: ["น้ำเงิน"],
                instruction: "เพิ่มสีน้ำเงินทีละน้อยเพื่อลดความสด หรือเพิ่มสีส้มหากสีหม่นเกินไป"
            }
        }
    },

    "เหลืองหม่น": {
        base: "เหลือง",
        modifier: "ม่วง",
        ratio: [80, 20],
        purpose: "ลดความสด",
        type: "muted",
        adjustments: {
            lighter: {
                ingredients: ["เหลือง", "ขาว"],
                ratio: [80, 20],
                instruction: "เริ่มจากสีเหลือง 80 ส่วน + สีขาว 20 ส่วน หากยังไม่สว่างพอ ให้เพิ่มสีขาวทีละน้อย"
            },
            darker: {
                ingredients: ["เหลือง"],
                instruction: "เพิ่มสีเหลืองทีละน้อยเพื่อปรับความเข้ม"
            },
            saturation: {
                ingredients: ["ม่วง"],
                instruction: "เพิ่มสีม่วงทีละน้อยเพื่อลดความสด หรือเพิ่มสีเหลืองหากสีหม่นเกินไป"
            }
        }
    },

    "เขียวหม่น": {
        base: "เขียว",
        modifier: "แดง",
        ratio: [80, 20],
        purpose: "ลดความสด",
        type: "muted",
        adjustments: {
            lighter: {
                ingredients: ["เขียว", "ขาว"],
                ratio: [80, 20],
                instruction: "เริ่มจากสีเขียว 80 ส่วน + สีขาว 20 ส่วน หากยังไม่สว่างพอ ให้เพิ่มสีขาวทีละน้อย"
            },
            darker: {
                ingredients: ["น้ำเงิน"],
                instruction: "เติมสีน้ำเงินทีละน้อยเพื่อปรับเขียวให้เข้มขึ้น"
            },
            saturation: {
                ingredients: ["แดง"],
                instruction: "เพิ่มสีแดงทีละน้อยเพื่อลดความสด หรือเพิ่มสีเขียวหากสีหม่นเกินไป"
            }
        }
    },

    "น้ำเงินหม่น": {
        base: "น้ำเงิน",
        modifier: "ส้ม",
        ratio: [80, 20],
        purpose: "ลดความสด",
        type: "muted",
        adjustments: {
            lighter: {
                ingredients: ["น้ำเงิน", "ขาว"],
                ratio: [80, 20],
                instruction: "เริ่มจากสีน้ำเงิน 80 ส่วน + สีขาว 20 ส่วน หากยังไม่สว่างพอ ให้เพิ่มสีขาวทีละน้อย"
            },
            darker: {
                ingredients: ["น้ำเงิน"],
                instruction: "เพิ่มสีน้ำเงินทีละน้อยเพื่อปรับความเข้ม"
            },
            saturation: {
                ingredients: ["ส้ม"],
                instruction: "เพิ่มสีส้มทีละน้อยเพื่อลดความสด หรือเพิ่มสีน้ำเงินหากสีหม่นเกินไป"
            }
        }
    },

    "ม่วงหม่น": {
        base: "ม่วง",
        modifier: "เหลือง",
        ratio: [80, 20],
        purpose: "ลดความสด",
        type: "muted",
        adjustments: {
            lighter: {
                ingredients: ["ม่วง", "ขาว"],
                ratio: [80, 20],
                instruction: "เริ่มจากสีม่วง 80 ส่วน + สีขาว 20 ส่วน หากยังไม่สว่างพอ ให้เพิ่มสีขาวทีละน้อย"
            },
            darker: {
                ingredients: ["ม่วง"],
                instruction: "เพิ่มสีม่วงทีละน้อยเพื่อปรับความเข้ม"
            },
            saturation: {
                ingredients: ["เหลือง"],
                instruction: "เพิ่มสีเหลืองทีละน้อยเพื่อลดความสด หรือเพิ่มสีม่วงหากสีหม่นเกินไป"
            }
        }
    }

},

    
    // ======================================
    // สีน้ำตาล
    // ======================================

    brownColors: {

        "น้ำตาล": {
            base: "ส้ม",
            modifier: "น้ำเงิน",
            ratio: [80, 20],
            purpose: "สร้างสีน้ำตาลโทนกลาง",
            type: "brown",
            alternatives: [
                {
                    ingredients: ["ส้ม", "เขียว"],
                    ratio: [80, 20],
                    purpose: "สูตรทางเลือกสำหรับสีน้ำตาล"
                }
            ],
            adjustments: {
                lighter: {
                    ingredients: ["ขาว"],
                    instruction: "เติมสีขาวทีละน้อยเพื่อเพิ่มความสว่าง"
                },
                darker: {
                    ingredients: ["น้ำเงิน", "เขียว"],
                    instruction: "เลือกเติมน้ำเงินหรือเขียวทีละน้อยเพื่อเพิ่มความเข้ม"
                },
                veryDark: {
    ingredients: ["ส้ม", "ดำ"],
    ratio: [90, 10],
    instruction:
        "ใช้สีส้ม 90 ส่วนและสีดำ 10 ส่วนเป็นค่ากลางเริ่มต้น หากต้องการให้เข้มขึ้น ให้เติมสีดำทีละน้อย"
                }
            }
        }

    },

    // ======================================
    // สีเนื้อ
    // ======================================

    skinColors: {

        "สีเนื้อ": {
            base: "ส้ม",
            modifier: "ขาว",
            ratio: [80, 20],
            purpose: "สร้างสีเนื้อโทนกลาง",
            type: "skin",
            adjustments: {
                lighter: {
                    ingredients: ["ขาว"],
                    instruction: "เติมสีขาวทีละน้อยเพื่อให้สีสว่างขึ้น"
                },
                darker: {
                    ingredients: ["แดง", "เหลือง"],
                    instruction: "ทดลองเติมแดงหรือเหลืองทีละน้อยเพื่อปรับความเข้มและโทนสี โดยทดลองทีละสี"
                }
            }
        }

    }

};


// ==========================================
// ค้นหาสูตรการผสมสี
// ==========================================

function findMixingKnowledge(colorName) {

    if (!colorName) {
        return null;
    }

    if (MIXING_KNOWLEDGE.primary[colorName]) {
        return MIXING_KNOWLEDGE.primary[colorName];
    }

    if (MIXING_KNOWLEDGE.secondary[colorName]) {
        return MIXING_KNOWLEDGE.secondary[colorName];
    }

    if (MIXING_KNOWLEDGE.tertiary[colorName]) {
        return MIXING_KNOWLEDGE.tertiary[colorName];
    }

    if (MIXING_KNOWLEDGE.lightColors[colorName]) {
        return MIXING_KNOWLEDGE.lightColors[colorName];
    }

    if (MIXING_KNOWLEDGE.muted[colorName]) {
        return MIXING_KNOWLEDGE.muted[colorName];
    }
   if (MIXING_KNOWLEDGE.brownColors[colorName]) {
    return MIXING_KNOWLEDGE.brownColors[colorName];
    }

   if (MIXING_KNOWLEDGE.skinColors[colorName]) {
    return MIXING_KNOWLEDGE.skinColors[colorName];
   }
    return null;
    
}


// ==========================================
// ตรวจสอบว่าเป็นสีอ่อนหรือไม่
// ==========================================

function isLightColor(colorName) {

    return Boolean(
        colorName &&
        MIXING_KNOWLEDGE.lightColors[colorName]
    );

}


// ==========================================
// ตรวจสอบว่าเป็นสีหม่นหรือไม่
// ==========================================

function isMutedColor(colorName) {

    return Boolean(
        colorName &&
        MIXING_KNOWLEDGE.muted[colorName]
    );

}


// ==========================================
// ดึงส่วนผสมหลัก
// ==========================================

function getMixingIngredients(colorName) {

    const knowledge =
        findMixingKnowledge(colorName);

    if (!knowledge) {
            if (MIXING_KNOWLEDGE.brownColors[colorName]) {
        return MIXING_KNOWLEDGE.brownColors[colorName];
    }

    if (MIXING_KNOWLEDGE.skinColors[colorName]) {
        return MIXING_KNOWLEDGE.skinColors[colorName];
    }
        return [];
    }

    if (knowledge.ingredients) {
        return knowledge.ingredients;
    }

    if (knowledge.base) {
        return [
            knowledge.base,
            knowledge.modifier
        ];
    }

    return [];

}


// ==========================================
// ดึงอัตราส่วน
// ==========================================


function getMixingRatio(colorName) {

    const knowledge = findMixingKnowledge(colorName);

    if (!knowledge) {
        return null;
    }

    // สูตรที่ระบุอัตราส่วนไว้โดยตรง
    if (Array.isArray(knowledge.ratio)) {
        return knowledge.ratio;
    }

    // สีที่มีส่วนผสม base + modifier
    // แต่ยังไม่มีอัตราส่วน ให้แจ้งว่ายังไม่กำหนด
    if (knowledge.base && knowledge.modifier) {
        return null;
    }

    // สีแม่สีหรือสีที่ไม่มีการผสม
    return null;
}

// ==========================================
// ColorSense AI
// Mixing Knowledge Helper
// Version 4.0.4B
// ==========================================


// ==========================================
// ตรวจสอบว่าสีมีสูตรการผสมหรือไม่
// ==========================================

function hasMixingKnowledge(colorName) {

    return !!findMixingKnowledge(colorName);

}


// ==========================================
// สร้างข้อความสูตรการผสม
// ==========================================
// ==========================================
// สร้างคำอธิบายสูตรการผสมสี
// ==========================================

function getMixingDescription(colorName) {

    const knowledge =
        findMixingKnowledge(colorName);

    if (!knowledge) {
        return null;
    }


    // ======================================
    // รูปแบบที่ 1
    // ingredients
    // เช่น แดง + เหลือง
    // ======================================

    if (
        Array.isArray(knowledge.ingredients) &&
        knowledge.ingredients.length > 0
    ) {

        return knowledge.ingredients.join(" + ");

    }


    // ======================================
    // รูปแบบที่ 2
    // base + modifier
    // เช่น แดง + ขาว
    // ======================================

    if (
        knowledge.base &&
        knowledge.modifier
    ) {

        return (
            `${knowledge.base} + ` +
            `${knowledge.modifier}`
        );

    }


    // ======================================
    // ไม่พบสูตร
    // ======================================

    return null;

}