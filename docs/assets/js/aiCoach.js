
 // ==========================================
 // ColorSense AI Teacher
 // Version 5.1 - Color Analysis Coach
 // ==========================================

const aiCoachMessage =
    document.getElementById("aiCoachMessage");

function updateAICoach(rgb, reference, similarity, attempt, progressData = null) {

    if (!rgb || !reference) {
        if (aiCoachMessage) {
            aiCoachMessage.textContent =
                "รอการทดลองครั้งที่ 1...";
        }
        return;
    }

    const targetColorName =
        window.currentReferenceColorName || "";

    let message = "🤖 AI ครูสอนผสมสี\n\n";

    const decision =
        targetColorName &&
        typeof getMixingDecision === "function"
            ? getMixingDecision(targetColorName)
            : null;

    // --------------------------------------
    // แสดงสูตรผสมจากฐานความรู้
    // --------------------------------------

    message += "🎨 แนวทางผสมสีเป้าหมาย\n";

    if (targetColorName) {
        message += `สีเป้าหมาย: ${targetColorName}\n`;
    }

    if (decision && decision.found) {
        if (decision.ingredients?.length) {
            message +=
                `สีที่ใช้เป็นส่วนผสม: ${decision.ingredients.join(" + ")}\n`;
        }

        if (decision.purpose) {
            message += `จุดประสงค์: ${decision.purpose}\n`;
        }

        if (
            Array.isArray(decision.ratio) &&
            decision.ratio.length === decision.ingredients.length
        ) {
            message +=
                `สัดส่วนอ้างอิงเบื้องต้น: ${decision.ratio.join(" : ")}\n`;
        } else {
            message +=
                "สัดส่วน: ยังไม่มีข้อมูลที่กำหนดไว้ชัดเจน\n";
        }
    } else {
        message +=
            "ยังไม่มีสูตรผสมสีนี้ในฐานความรู้\n";
    }

    message +=
        "หมายเหตุ: สูตรเป็นจุดเริ่มต้น ควรปรับตามสีจริงที่ผสมได้\n\n";

    // --------------------------------------
    // ผลการทดลองและคะแนน
    // --------------------------------------

    message += `📋 ผลการทดลองครั้งที่ ${attempt}\n\n`;
    message += `🏆 คะแนนความเหมือน: ${Number(similarity).toFixed(2)}%\n\n`;


if (progressData && Array.isArray(progressData.scores)) {

    const validScores = progressData.scores.filter(
        score => Number.isFinite(score)
    );

    if (validScores.length >= 2) {

        const firstScore = validScores[0];
        const latestScore = validScores[validScores.length - 1];
        const improvement = latestScore - firstScore;

        message += "📈 วิเคราะห์ความก้าวหน้า\n";

        message +=
            `คะแนนครั้งแรก: ${firstScore.toFixed(2)}%\n`;

        message +=
            `คะแนนล่าสุด: ${latestScore.toFixed(2)}%\n`;

        message +=
            `พัฒนาการ: ${improvement > 0 ? "+" : ""}${improvement.toFixed(2)}%\n`;

        if (improvement >= 5) {
            message +=
                "🌟 คะแนนดีขึ้นอย่างชัดเจน แสดงว่าการปรับสีเริ่มได้ผล\n";
        } else if (improvement > 0) {
            message +=
                "👍 คะแนนดีขึ้นเล็กน้อย ควรทดลองปรับอย่างต่อเนื่อง\n";
        } else if (improvement === 0) {
            message +=
                "🔎 คะแนนคงที่ ลองเปลี่ยนสัดส่วนสีทีละน้อย\n";
        } else {
            message +=
                "💡 คะแนนลดลงจากครั้งแรก ลองทบทวนการปรับสีครั้งล่าสุด\n";
        }

        message += "\n";
    }
}

    message +=
        `🎯 RGB ต้นแบบ: ${reference.r} | ${reference.g} | ${reference.b}\n`;

    message +=
        `🎨 RGB นักเรียน: ${rgb.r} | ${rgb.g} | ${rgb.b}\n\n`;

    // --------------------------------------
    // วิเคราะห์ความแตกต่างของ RGB
    // --------------------------------------

    const dR = rgb.r - reference.r;
    const dG = rgb.g - reference.g;
    const dB = rgb.b - reference.b;

    const averageDifference =
        (Math.abs(dR) + Math.abs(dG) + Math.abs(dB)) / 3;

    // ความสว่างแบบถ่วงน้ำหนัก (Rec. 709)
    const studentBrightness =
        0.2126 * rgb.r +
        0.7152 * rgb.g +
        0.0722 * rgb.b;

    const referenceBrightness =
        0.2126 * reference.r +
        0.7152 * reference.g +
        0.0722 * reference.b;

    const brightnessDifference =
        studentBrightness - referenceBrightness;

    message += "🔬 วิเคราะห์สี\n";

    message +=
        `ความสว่างต้นแบบ: ${referenceBrightness.toFixed(1)} / 255\n`;

    message +=
        `ความสว่างสีทดลอง: ${studentBrightness.toFixed(1)} / 255\n`;

    message +=
        `ความต่างของความสว่าง: ${brightnessDifference > 0 ? "+" : ""}${brightnessDifference.toFixed(1)}\n`;

    // --------------------------------------
    // วิเคราะห์ผลและแนะนำการปรับสี
    // --------------------------------------



message += "\n🧑‍🏫 คำแนะนำจาก AI Coach\n";


const adjustments =
    decision && decision.found
        ? decision.adjustments
        : null;

// --------------------------------------
// ตรวจว่าสีใกล้เคียงต้นแบบแล้วหรือยัง
// --------------------------------------
if (averageDifference <= 3 && similarity >= 95) {
    message += "🎉 สีใกล้เคียงต้นแบบมากแล้ว\n";
    message += "✅ ควรรักษาสัดส่วนสีเดิมไว้ ยังไม่จำเป็นต้องปรับเพิ่ม\n";
} else {

    // --------------------------------------
    // 1. วิเคราะห์ความสว่าง V5.2
    // --------------------------------------

    const isBrown = targetColorName === "น้ำตาล";
    const isSkin = targetColorName === "สีเนื้อ";

    const isMuted =
        targetColorName &&
        typeof isMutedColor === "function" &&
        isMutedColor(targetColorName);

    if (brightnessDifference <= -8) {

        message += "🌑 สีทดลองมืดกว่าสีต้นแบบ\n";

        // สีหม่นให้ส่วนที่ 4 แนะนำการปรับสี
        if (!isMuted) {
    if (adjustments && adjustments.lighter) {

        const lighter = adjustments.lighter;

        if (
            Array.isArray(lighter.ingredients) &&
            Array.isArray(lighter.ratio) &&
            lighter.ingredients.length === lighter.ratio.length
        ) {
            message +=
                `👉 สูตรเพิ่มความสว่าง: ${lighter.ingredients[0]} ${lighter.ratio[0]} ส่วน + ${lighter.ingredients[1]} ${lighter.ratio[1]} ส่วน\n`;
        }

        message += `👉 ${lighter.instruction}\n`;

    } else {
        message += "👉 ทดลองเพิ่มสีขาวทีละน้อย หากสูตรสีรองรับ\n";
    }
}

    } else if (brightnessDifference >= 8) {

        message += "☀️ สีทดลองสว่างกว่าสีต้นแบบ\n";

        // สีหม่นให้ส่วนที่ 4 แนะนำการปรับสี
        if (!isMuted) {
            if (isBrown && adjustments && adjustments.darker) {
                message += "👉 ทดลองเพิ่มความเข้มของสีน้ำตาลทีละน้อย\n";
            } else if (isSkin) {
                message += "👉 หยุดเติมสีขาวก่อน แล้วทดลองปรับโทนด้วยสีแดงหรือเหลืองทีละสี\n";
            } else if (adjustments && adjustments.darker) {
                message += `👉 ${adjustments.darker.instruction}\n`;
            } else {
                message += "👉 หยุดเติมสีขาวก่อน แล้วปรับสีฐานตามสูตรทีละน้อย\n";
            }
        }

    } else {

        message += "💡 ความสว่างใกล้เคียงต้นแบบแล้ว\n";

        if (!isMuted) {
            message += "👉 คงปริมาณสีขาวไว้ก่อน แล้วตรวจสอบเฉดสี\n";
        }
    }

    // --------------------------------------
    // 2. คำแนะนำเฉพาะสีน้ำตาล
    // --------------------------------------
    if (targetColorName === "น้ำตาล") {
        message += "\n🤎 คำแนะนำสำหรับสีน้ำตาล\n";
        message += "สูตรตั้งต้น: ส้ม + น้ำเงิน อัตราส่วน 80:20\n";

        if (brightnessDifference >= 8) {
            message += "👉 ทดลองปรับสัดส่วนส้มและน้ำเงินทีละน้อย เพื่อควบคุมเฉดสีน้ำตาล\n";
            message += "👉 หากต้องการสีน้ำตาลเข้มมาก ทดลองสูตรส้ม 90 ส่วน + ดำ 10 ส่วน\n";
        } else if (brightnessDifference <= -8) {
            message += "👉 เมื่อปรับความสว่างแล้ว ให้ตรวจสอบเฉดสีน้ำตาลว่าใกล้เคียงต้นแบบหรือไม่\n";
        } else {
            message += "👉 ทดลองปรับสัดส่วนส้มและน้ำเงินทีละน้อย เพื่อให้ได้เฉดสีน้ำตาลที่ใกล้เคียงต้นแบบ\n";
        }

        message += "⚠️ สีดำมีอำนาจในการเปลี่ยนสีสูง ควรเติมทีละน้อยและสแกนใหม่\n";
    }

    // --------------------------------------
    // 3. คำแนะนำเฉพาะสีเนื้อ
    // --------------------------------------
    if (targetColorName === "สีเนื้อ") {
        message += "\n🧑🏻 คำแนะนำสำหรับสีเนื้อ\n";
        message += "สูตรตั้งต้น: ส้ม + ขาว อัตราส่วน 80:20\n";

        if (brightnessDifference >= 8) {
            message += "👉 ทดลองเติมแดงหรือเหลืองทีละสีในปริมาณน้อย เพื่อปรับโทนสีเนื้อ\n";
        } else if (brightnessDifference <= -8) {
            message += "👉 หลังปรับความสว่างแล้ว ทดลองตรวจสอบโทนสีเนื้ออีกครั้ง\n";
        } else {
            message += "👉 ทดลองปรับแดงหรือเหลืองทีละสี เพื่อหาโทนสีเนื้อที่ใกล้เคียงต้นแบบ\n";
        }
    }

    
    // --------------------------------------
    // 4. คำแนะนำเฉพาะสีหม่น V5.2
    // --------------------------------------

    if (isMuted) {
        message += "\n🎨 คำแนะนำสำหรับสีหม่น\n";

        if (decision && decision.found) {
            message += `สูตรเริ่มต้น: ${decision.base} + ${decision.modifier}\n`;

            if (decision.ratio) {
                message += `อัตราส่วน ${decision.ratio[0]}:${decision.ratio[1]}\n`;
            }
        }

        if (brightnessDifference <= -8) {
            message += "👉 ปรับความสว่างก่อน โดยใช้คำแนะนำต่อไปนี้\n";

            if (adjustments && adjustments.lighter) {
                message += `👉 ${adjustments.lighter.instruction}\n`;
            }

        } else if (brightnessDifference >= 8) {
            message += "👉 สีสว่างกว่าต้นแบบ ให้ปรับความเข้มก่อน\n";

            if (adjustments && adjustments.darker) {
                message += `👉 ${adjustments.darker.instruction}\n`;
            }

        } else {
            message += "👉 ความสว่างใกล้เคียงแล้ว ให้ปรับความหม่นของสี\n";

            if (adjustments && adjustments.saturation) {
                message += `👉 ${adjustments.saturation.instruction}\n`;
            } else {
                message += "👉 ปรับสีฐานและสีคู่ตรงข้ามทีละน้อย\n";
            }
        }
    }

    // --------------------------------------
    // 5. วิเคราะห์ค่า RGB ที่แตกต่างมากที่สุด
    // --------------------------------------
    const channelDifferences = [
        { name: "แดง", value: dR },
        { name: "เขียว", value: dG },
        { name: "น้ำเงิน", value: dB }
    ];

    channelDifferences.sort(
        (a, b) => Math.abs(b.value) - Math.abs(a.value)
    );

    const largestDifference = channelDifferences[0];

    if (Math.abs(largestDifference.value) >= 8) {
        message += "\n🎯 วิเคราะห์เฉดสีเพิ่มเติม\n";

        if (largestDifference.value < 0) {
            message += `ค่าช่องสี${largestDifference.name}ต่ำกว่าต้นแบบ\n`;
        } else {
            message += `ค่าช่องสี${largestDifference.name}สูงกว่าต้นแบบ\n`;
        }

        message += "👉 ใช้สูตรของสีเป้าหมายเป็นหลัก และปรับส่วนผสมทีละปัจจัย ไม่ควรตัดสินจาก RGB เพียงอย่างเดียว\n";
    }

   
    // --------------------------------------
    // 6. ขั้นตอนทดลองครั้งถัดไป
    // --------------------------------------
    message += "\n🧪 ขั้นตอนทดลองครั้งถัดไป\n";

    if (similarity < 70) {
        message += "สีต่างจากต้นแบบมาก ให้กลับไปตรวจสอบสูตรผสมและปรับทีละปัจจัย\n";
    } else if (similarity < 85) {
        message += "สีเริ่มใกล้เคียงแล้ว ทดลองปรับส่วนผสมเพียงเล็กน้อย แล้วสแกนใหม่\n";
    } else if (similarity < 95) {
        message += "สีใกล้เคียงต้นแบบมากแล้ว ให้ปรับเพียงเล็กน้อยและเปรียบเทียบผลอีกครั้ง\n";
    } else {
        message += "สีใกล้เคียงต้นแบบมาก ควรรักษาสัดส่วนสีเดิมไว้และพิจารณาผลการทดลอง\n";
    }


message +=
    "\n📷 สแกนสีอีกครั้งหลังปรับ เพื่อเปรียบเทียบคะแนนและความสว่าง";


    // --------------------------------------
    // แสดงผล
    // --------------------------------------

       if (aiCoachMessage) {
        aiCoachMessage.textContent = message;
    }
    } // ปิด else
} // ปิด function updateAICoach