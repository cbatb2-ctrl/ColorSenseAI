// =============================================
// ColorSense AI Classroom
// Version 4.0 Professional (Clean)
// Part 1
// =============================================

console.log("ColorSense AI V4.0 Clean");

// =============================================
// DOM
// =============================================

// ---------- Camera ----------

const video =
document.getElementById("video");

const canvas =
document.getElementById("canvas");

const ctx =
canvas.getContext("2d",{
    willReadFrequently:true
});

// ---------- Preview ----------

const previewColor =
document.getElementById("previewColor");

const rValue =
document.getElementById("rValue");

const gValue =
document.getElementById("gValue");

const bValue =
document.getElementById("bValue");

// ---------- Reference ----------

const referenceBox =
document.getElementById("referenceColor");

const referenceText =
document.getElementById("referenceRGB");

const saveBtn =
document.getElementById("saveReference");

// ---------- Attempt ----------

const recordBtn =
document.getElementById("recordAttempt");

const attemptNo =
document.getElementById("attemptNo");

const attemptStatus =
document.getElementById("attemptStatus");

// ---------- Result ----------

const similarityValue =
document.getElementById("similarityValue");

const resultText =
document.getElementById("resultText");

// ---------- Submit ----------

const submitBtn =
document.getElementById("submitScore");

// ==========================================
// Google Apps Script URL
// ==========================================

const API_URL =
"https://script.google.com/macros/s/AKfycbzElmsd4rp9XGlBlAb1Fw3QxprvHzuP34dmObKe5Dz_8TjjWO2w3RoSRQgzmVILDpb2/exec";

// =============================================
// Runtime Variables
// =============================================

let stream = null;

let scanInterval = null;

let scanStopped = false;

// RGB ปัจจุบัน

let currentR = 0;
let currentG = 0;
let currentB = 0;

// สีต้นแบบ

let referenceColor = null;
let referenceLocked = false;
let referenceColorName = null;

// Attempt

let attempt = 0;

// คะแนน

let score1 = null;
let score2 = null;
let score3 = null;

let bestScore = 0;

let bestRGB = null;
// ==========================================
// RGB ของแต่ละรอบ
// ==========================================

let rgbAttempt1 = null;
let rgbAttempt2 = null;
let rgbAttempt3 = null;

// ส่งคะแนนแล้ว

let submitted = false;
// =============================================
// Camera Module
// =============================================

async function startCamera(){

    console.log("📷 กำลังเปิดกล้อง...");

    try{

        // ตรวจสอบว่า Browser รองรับกล้องหรือไม่
        if(!navigator.mediaDevices){

            throw new Error(
                "Browser ไม่รองรับกล้อง หรือหน้าเว็บไม่ได้อยู่ใน HTTPS"
            );

        }

        if(!navigator.mediaDevices.getUserMedia){

            throw new Error(
                "ไม่พบระบบ getUserMedia"
            );

        }

        console.log("🔐 ขอสิทธิ์ใช้กล้อง...");

        // ขอเปิดกล้องหลัง
        stream = await navigator.mediaDevices.getUserMedia({

            video:{
                facingMode:{
                    ideal:"environment"
                },

                width:{
                    ideal:1280
                },

                height:{
                    ideal:720
                }
            },

            audio:false

        });

        console.log("✅ ได้สิทธิ์กล้องแล้ว");

        video.srcObject = stream;

        video.setAttribute("autoplay","");
        video.setAttribute("playsinline","");
        video.muted = true;

        await video.play();

        console.log("✅ Camera Ready");

        submitBtn.disabled = true;
        recordBtn.disabled = true;

        scanStopped = false;

        startColorReader();

        updateAttemptUI();

    }

    catch(error){

        console.error(
            "❌ CAMERA ERROR:",
            error.name,
            error.message,
            error
        );

        let message =
            "❌ ไม่สามารถเปิดกล้องได้\n\n";

        if(error.name === "NotAllowedError"){

            message +=
                "📵 เบราว์เซอร์ไม่ได้รับอนุญาตให้ใช้กล้อง\n" +
                "กรุณาอนุญาต Camera แล้วลองใหม่";

        }

        else if(error.name === "NotFoundError"){

            message +=
                "📷 ไม่พบกล้องของอุปกรณ์";

        }

        else if(error.name === "NotReadableError"){

            message +=
                "📷 กล้องกำลังถูกใช้งานโดยแอปอื่น";

        }

        else if(error.name === "SecurityError"){

            message +=
                "🔒 เว็บไม่ได้รับอนุญาตให้เข้าถึงกล้อง";

        }

        else if(error.name === "OverconstrainedError"){

            message +=
                "📷 ไม่สามารถใช้กล้องหลังตามค่าที่กำหนดได้";

        }

        else{

            message +=
                error.name + "\n" +
                error.message;

        }

        console.error(message);

        alert(message);

    }

}

// =============================================

function stopCamera(){

    if(scanInterval){

        clearInterval(scanInterval);

        scanInterval = null;

    }

    if(stream){

        stream.getTracks().forEach(track=>{

            track.stop();

        });

        stream = null;

    }

}

// =============================================

function startColorReader(){

    scanInterval = setInterval(()=>{

        if(scanStopped){

            return;

        }

        readCenterPixel();

    },100);

}
// =============================================
// Temporary Functions
// (จะเขียนจริงใน Part ถัดไป)
// =============================================

function updateAttemptUI(){

    attemptNo.textContent = attempt;

    attemptStatus.textContent =
    `เหลืออีก ${3-attempt} ครั้ง`;

}
// =============================================
// RGB Engine
// =============================================

function readCenterPixel(){

    if(scanStopped) return;

    ctx.drawImage(

        video,
        0,
        0,
        canvas.width,
        canvas.height

    );

    const centerX = Math.floor(canvas.width / 2);
    const centerY = Math.floor(canvas.height / 2);

    const sampleSize = 41;
    const half = Math.floor(sampleSize / 2);

    let totalR = 0;
    let totalG = 0;
    let totalB = 0;
    let count = 0;
        for(let y=centerY-half; y<=centerY+half; y++){

        for(let x=centerX-half; x<=centerX+half; x++){

            const pixel =

            ctx.getImageData(x,y,1,1).data;

            totalR += pixel[0];
            totalG += pixel[1];
            totalB += pixel[2];

            count++;

        }

    }

    currentR = Math.round(totalR / count);
    currentG = Math.round(totalG / count);
    currentB = Math.round(totalB / count);
        rValue.textContent = currentR;
    gValue.textContent = currentG;
    bValue.textContent = currentB;

    previewColor.style.background =

        `rgb(${currentR},${currentG},${currentB})`;
        calculateSimilarity();

}
// =============================================
// Reference Color
// =============================================

// =============================================
// Reference Color
// V4.0.3G — Lock Reference After First Save
// =============================================

// =============================================
// Reference Color
// V4.0.3G — Lock Reference After First Save
// =============================================

saveBtn.addEventListener("click", () => {

    // -----------------------------------------
    // ป้องกันการตั้งสีต้นแบบซ้ำ
    // -----------------------------------------

    if (referenceLocked) {

        console.log("🔒 Reference Color ถูกล็อกแล้ว");

        return;

    }


    // -----------------------------------------
    // บันทึกสีต้นแบบ
    // -----------------------------------------

    referenceColor = {

        r: currentR,
        g: currentG,
        b: currentB

    };
    // ==========================================
// วิเคราะห์ชื่อสีต้นแบบ
// ==========================================

referenceColorName =
    getColorNameFromRGB(
        currentR,
        currentG,
        currentB
    );

console.log(
    "🎯 Reference Color Name:",
    referenceColorName
);


    // -----------------------------------------
    // แสดงสีต้นแบบ
    // -----------------------------------------

    referenceBox.style.background =
        `rgb(${currentR},${currentG},${currentB})`;


    referenceText.innerHTML =
        `R : ${currentR}<br>
         G : ${currentG}<br>
         B : ${currentB}`;


    // -----------------------------------------
    // เปิดปุ่มบันทึกผลการทดลอง
    // -----------------------------------------

    recordBtn.disabled = false;


    // -----------------------------------------
    // 🔒 ล็อกสีต้นแบบ
    // -----------------------------------------

    referenceLocked = true;


    // -----------------------------------------
    // ล็อกปุ่มตั้งสีต้นแบบ
    // -----------------------------------------

    saveBtn.disabled = true;

    saveBtn.textContent =
        "🔒 สีต้นแบบถูกตั้งแล้ว";


    // -----------------------------------------
    // Console
    // -----------------------------------------

    console.log(
        "🎯 Reference Saved",
        referenceColor
    );

    console.log(
        "🔓 Record Button Enabled:",
        !recordBtn.disabled
    );

    console.log(
        "🔒 Reference Locked"
    );

});
// =============================================
// Similarity Engine
// =============================================

function calculateSimilarity(){

    if(referenceColor==null){

        similarityValue.textContent="0.00%";

        resultText.textContent=
        "ยังไม่ได้ตั้งสีต้นแบบ";

        return;

    }

    const distance=Math.sqrt(

        Math.pow(currentR-referenceColor.r,2)+
        Math.pow(currentG-referenceColor.g,2)+
        Math.pow(currentB-referenceColor.b,2)

    );

    const maxDistance=Math.sqrt(

        255*255+
        255*255+
        255*255

    );

    let similarity=

    100-((distance/maxDistance)*100);

    if(similarity<0){

        similarity=0;

    }

    similarityValue.textContent=

        similarity.toFixed(2)+"%";
            if(similarity>=95){

        resultText.textContent="🟢 ดีมาก";

    }

    else if(similarity>=85){

        resultText.textContent="🟡 ดี";

    }

    else if(similarity>=70){

        resultText.textContent="🟠 พอใช้";

    }

    else{

        resultText.textContent="🔴 ควรปรับปรุง";

    }

}
// =============================================
// Attempt Engine
// Part 5 STEP 1
// =============================================

function saveAttempt(){

    const score = parseFloat(
        similarityValue.textContent
    );

    switch(attempt){

    case 0:

        score1 = score;

        rgbAttempt1 = {

            r: currentR,
            g: currentG,
            b: currentB

        };

        break;

    case 1:

        score2 = score;

        rgbAttempt2 = {

            r: currentR,
            g: currentG,
            b: currentB

        };

        break;

    case 2:

        score3 = score;

        rgbAttempt3 = {

            r: currentR,
            g: currentG,
            b: currentB

        };

        break;

}

    if(score > bestScore){

        bestScore = score;

        bestRGB = {

            r: currentR,
            g: currentG,
            b: currentB

        };

    }

    console.log("Best Score :",bestScore);

}
// =============================================

function updateAttemptUI(){

    attemptNo.textContent = attempt;

    const remain = 3 - attempt;

    if(remain > 0){

        attemptStatus.textContent =

        `เหลืออีก ${remain} ครั้ง`;

    }

    else{

        attemptStatus.textContent =

        "ทดลองครบแล้ว";

    }

}
// =============================================
// Record Attempt
// Part 5 STEP 2
// =============================================

recordBtn.addEventListener("click",()=>{

    // ป้องกันการกดเกิน
    if(attempt >= 3){

        return;

    }

    // บันทึกคะแนนรอบปัจจุบัน
    saveAttempt();
   // ==========================================
// AI Coach
// ==========================================

if (attempt === 0) {

    updateAICoach(
        rgbAttempt1,
        referenceColor,
        score1,
        1,
        referenceColorName
    );

}
else if (attempt === 1) {

    updateAICoach(
        rgbAttempt2,
        referenceColor,
        score2,
        2,
        referenceColorName
    );

}
else if (attempt === 2) {

    updateAICoach(
        rgbAttempt3,
        referenceColor,
        score3,
        3,
        referenceColorName
    );

}
    // เพิ่มจำนวนครั้ง
    attempt++;

    // อัปเดตหน้าจอ
    updateAttemptUI();

    // แสดงคะแนนที่ดีที่สุดปัจจุบัน
    alert(

        `✅ บันทึกผลการทดลองครั้งที่ ${attempt}\n\n` +

        `คะแนนดีที่สุด : ${bestScore.toFixed(2)}%`

    );

    // ถ้าครบ 3 ครั้ง
    if(attempt >= 3){

        scanStopped = true;

        stopCamera();

        recordBtn.disabled = true;

        submitBtn.disabled = false;

        similarityValue.classList.add("locked");

        resultText.textContent =

        "🏁 สิ้นสุดการทดลอง";

        alert(

            `🎉 ทดลองครบ 3 ครั้งแล้ว\n\n` +

            `Best Score : ${bestScore.toFixed(2)}%\n\n` +

            `สามารถกดส่งคะแนนได้`

        );

    }

});
// =============================================
// Submit Engine
// Part 6 STEP 1
// =============================================

submitBtn.addEventListener("click", async ()=>{

    // ต้องทดลองครบก่อน
    if(attempt < 3){

        alert("กรุณาทดลองให้ครบ 3 ครั้งก่อน");

        return;

    }

    // ต้องตั้งสีต้นแบบก่อน
    if(referenceColor == null){

        alert("กรุณาตั้งสีต้นแบบก่อน");

        return;

    }

       // ตรวจสอบคะแนนทั้ง 3 ครั้งก่อนส่ง
const attemptScores = [score1, score2, score3];

if (!attemptScores.every(
    score => Number.isFinite(score) && score >= 0 && score <= 100
)) {
    alert("ไม่พบคะแนนครบทั้ง 3 ครั้ง กรุณาตรวจสอบผลการทดลองก่อนส่ง");
    return;
}
    // ===============================
// เตรียมข้อมูลสำหรับส่ง
// ===============================

const formData = new URLSearchParams();

formData.append(
    "name",
    document.getElementById("studentName").value
);

formData.append(
    "number",
    document.getElementById("studentNo").value
);

formData.append(
    "classroom",
    document.getElementById("studentRoom").value
);

formData.append("r", bestRGB.r);
formData.append("g", bestRGB.g);
formData.append("b", bestRGB.b);
formData.append(
    "similarity",
    bestScore.toFixed(2)
);
// คะแนนการทดลองทั้ง 3 ครั้ง
formData.append(
    "score1",
    Number(score1).toFixed(2)
);

formData.append(
    "score2",
    Number(score2).toFixed(2)
);

formData.append(
    "score3",
    Number(score3).toFixed(2)
);

formData.append(
    "result",
    resultText.textContent
);

formData.append(
    "referenceR",
    referenceColor.r
);

formData.append(
    "referenceG",
    referenceColor.g
);

formData.append(
    "referenceB",
    referenceColor.b
);

try{

    await fetch(API_URL,{

        method:"POST",
        mode:"no-cors",
        body:formData

    });

    alert(

`🎉 ส่งคะแนนเรียบร้อย

👤 ${document.getElementById("studentName").value}

🎯 Best Score : ${bestScore.toFixed(2)}%

📊 Attempt

1 : ${score1}
2 : ${score2}
3 : ${score3}

บันทึกลง Google Sheets แล้ว`

    );

    submitBtn.disabled = true;
    submitBtn.textContent = "✔ ส่งแล้ว";
    submitBtn.style.background = "#28a745";

}
catch(error){

    console.error(error);

    alert(error);

}

});
