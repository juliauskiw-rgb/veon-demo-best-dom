// Facts for the homepage. Source: veon/client.json (ids in comments). Nothing here is invented.
import h120 from "../assets/img/horenychi-120.jpg";
import h130 from "../assets/img/horenychi-130.jpg";
import h170 from "../assets/img/horenychi-170.jpg";
import h175 from "../assets/img/horenychi-175.jpg";
import h260 from "../assets/img/horenychi-260.jpg";
import t005 from "../assets/img/project-t-005.jpg";
import t030 from "../assets/img/project-t-030.jpg";
import t032 from "../assets/img/project-t-032.jpg";

export const contacts = {
  // company.contacts.phones[0]
  phone: "+380738203093",
  phoneText: "+38 073 820 30 93",
  // company.contacts.phones[1] — supply department, footer only
  supplyPhone: "+380632818398",
  supplyPhoneText: "+38 063 281 83 98",
  // company.contacts.emails[0]
  email: "bestdom.kiev@gmail.com",
  // company.contacts.messengers[0]
  telegram: "https://t.me/BestDim_Alla",
  telegramHandle: "@BestDim_Alla",
  // company.contacts.hours[0]
  hoursShort: "Пн–Сб 10:00–20:00",
  hoursLong: "Понеділок–субота 10:00–20:00, неділя — вихідний",
  // company.contacts.addresses[0]
  address: "Київська обл., с. Ходосівка, вул. Грушева, 43, КМ «Крістал Форест»",
  map: "https://www.google.com/maps/search/?api=1&query=" + encodeURIComponent("вул. Грушева, 43, Ходосівка, Київська область"),
  legalName: "ТОВ «БЕСТ-ДІМ»", // company.legal_name
};

// socials (status: confirmed)
export const socials = [
  { name: "Instagram", url: "https://www.instagram.com/bestdom.com.ua/" },
  { name: "Facebook", url: "https://www.facebook.com/bestdom.official/" },
  { name: "TikTok", url: "https://www.tiktok.com/@bestdom.com.ua" },
  { name: "YouTube", url: "https://www.youtube.com/channel/UCNZHHw3Co8b_wu6U2bjEWfg" },
];

// C-011: completed houses in Horenychi. Photos from the client's own /works pages.
export const works = [
  { area: 120, village: "с. Гореничі", img: h120, alt: "Одноповерховий цегляний будинок 120 м² з двосхилим дахом і газоном, с. Гореничі" },
  { area: 130, village: "с. Гореничі", img: h130, alt: "Одноповерховий будинок 130 м² з панорамними вікнами серед дерев, с. Гореничі" },
  { area: 170, village: "с. Гореничі", img: h170, alt: "Двоповерховий білий будинок 170 м² з балконом і терасою, с. Гореничі" },
  { area: 175, village: "с. Гореничі", img: h175, alt: "Двоповерховий будинок 175 м² з цегляним першим поверхом і балконом, с. Гореничі" },
  { area: 260, village: "с. Гореничі", img: h260, alt: "Сучасний будинок 260 м² з пласким дахом і навісом, с. Гореничі" },
];
export const maxArea = 260;

// C-040, C-041: catalogue projects (visualisations from the client's catalogue cards).
export const projects = [
  { code: "T-005", area: "148,8", areaNum: 148.8, floors: "2", bedrooms: "5", baths: "2", extra: "Скатна покрівля", img: t005, alt: "Візуалізація проєкту T-005: двоповерховий будинок зі скатним дахом" },
  { code: "T-030", area: "173,91", areaNum: 173.91, floors: "1", bedrooms: "3", baths: "2", extra: "Гараж на 2 машини", img: t030, alt: "Візуалізація проєкту T-030: одноповерховий будинок з пласким дахом" },
  { code: "T-032", area: "179,26", areaNum: 179.26, floors: "1", bedrooms: "3", baths: "2", extra: "Пласка покрівля", img: t032, alt: "Візуалізація проєкту T-032: одноповерховий будинок з пласким дахом" },
];
