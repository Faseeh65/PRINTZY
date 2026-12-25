import { images } from "./images";
const { bags, food, cups, boxes, napkins, press } = images;
export const previews = [boxes, press, food, bags, napkins, cups];
export const industryPhotos = [
  food,
  cups,
  "/images/custom-paper-cups/6oz_Paper_Cup_with_Handle_3.webp",
  "/images/custom-takeaway-packaging/paper-boxes/Kraft_Takeaway_Box_own-takeaway_2.webp",
  cups,
  bags,
  napkins,
  boxes,
  bags,
  boxes,
  food,
  press,
];
export const alternatePhotos: Record<string, string> = {
  "custom-food-boxes":
    "/images/custom-food-boxes/1000ml_Kraft_Paper_Bowl_with_Lid_Eco-Friendly_eco-friendly_3.webp",
  "custom-takeaway-packaging": bags,
  "cup-sleeves-stickers": "/images/cup-sleeves-stickers/custom-printed-cup-sleeves.webp",
};
