
/**
 * ColorSense AI — Color Library
 * เก็บข้อมูลสีอ้างอิงสำหรับการเรียนรู้เรื่องการผสมสี
 * ค่า HEX/RGB เป็นสีดิจิทัลอ้างอิง ไม่ใช่สูตรสีโปสเตอร์ที่รับประกันผล
 */

const COLOR_LIBRARY = [
  { id: "red", nameTh: "แดง", nameEn: "Red", hex: "#FF0000", category: "primary" },
  { id: "yellow", nameTh: "เหลือง", nameEn: "Yellow", hex: "#FFFF00", category: "primary" },
  { id: "blue", nameTh: "น้ำเงิน", nameEn: "Blue", hex: "#0000FF", category: "primary" },

  { id: "orange", nameTh: "ส้ม", nameEn: "Orange", hex: "#FFA500", category: "secondary" },
  { id: "green", nameTh: "เขียว", nameEn: "Green", hex: "#008000", category: "secondary" },
  { id: "purple", nameTh: "ม่วง", nameEn: "Purple", hex: "#800080", category: "secondary" },

  { id: "pink", nameTh: "ชมพู", nameEn: "Pink", hex: "#FFC0CB", category: "light" },
  { id: "light-blue", nameTh: "ฟ้าอ่อน", nameEn: "Light Blue", hex: "#ADD8E6", category: "light" },
  { id: "light-green", nameTh: "เขียวอ่อน", nameEn: "Light Green", hex: "#90EE90", category: "light" },
  { id: "light-yellow", nameTh: "เหลืองอ่อน", nameEn: "Light Yellow", hex: "#FFFFE0", category: "light" },
  { id: "light-orange", nameTh: "ส้มอ่อน", nameEn: "Light Orange", hex: "#FFDAB9", category: "light" },
  { id: "light-purple", nameTh: "ม่วงอ่อน", nameEn: "Light Purple", hex: "#D8BFD8", category: "light" },

  { id: "forest-green", nameTh: "เขียวป่า", nameEn: "Forest Green", hex: "#228B22", category: "earth" },
  { id: "teal", nameTh: "เขียวน้ำทะเล", nameEn: "Teal", hex: "#008080", category: "earth" },
  { id: "coral-pink", nameTh: "ชมพูปะการัง", nameEn: "Coral Pink", hex: "#F88379", category: "earth" },
  { id: "burnt-sienna", nameTh: "น้ำตาลไหม้", nameEn: "Burnt Sienna", hex: "#E97451", category: "earth" }
];

/** แปลง HEX เป็นค่า RGB */
function hexToRgb(hex) {
  const value = String(hex).replace("#", "");

  if (!/^[0-9a-fA-F]{6}$/.test(value)) {
    return null;
  }

  return {
    r: parseInt(value.slice(0, 2), 16),
    g: parseInt(value.slice(2, 4), 16),
    b: parseInt(value.slice(4, 6), 16)
  };
}

/** ค้นหาสีด้วยชื่อไทย ชื่ออังกฤษ หรือรหัสสี */
function findColorInLibrary(query) {
  const keyword = String(query ?? "").trim().toLowerCase();

  if (!keyword) return null;

  return COLOR_LIBRARY.find(color =>
    color.nameTh.toLowerCase() === keyword ||
    color.nameEn.toLowerCase() === keyword ||
    color.id.toLowerCase() === keyword ||
    color.hex.toLowerCase() === keyword
  ) ?? null;
}

/** ดึงรายการสีตามหมวด */
function getColorsByCategory(category) {
  return COLOR_LIBRARY.filter(color => color.category === category);
}
