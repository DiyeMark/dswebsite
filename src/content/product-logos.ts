import type { StaticImageData } from "next/image";
import addisHiwot from "@/assets/images/products/logos/addis-hiwot-mark.png";
import gemenaye from "@/assets/images/products/logos/gemenaye-mark.png";
import globe from "@/assets/images/products/logos/globe-mark.png";
import hulentenawi from "@/assets/images/products/logos/hulentenawi-mark.png";
import melhik from "@/assets/images/products/logos/melhik-mark.png";
import myfellow from "@/assets/images/products/logos/myfellow-mark.png";
import tesfa from "@/assets/images/products/logos/tesfa-mark.png";
import tmm from "@/assets/images/products/logos/tmm-mark.png";
import turumba from "@/assets/images/products/logos/turumba-mark.png";
import yotor from "@/assets/images/products/logos/yotor-mark.png";

/**
 * Square logo marks (192px, transparent) for products that have one.
 * Full logos (colour and white versions) are in assets/images/products/logos/full.
 * Products not listed here fall back to an icon.
 */
export const productLogos: Record<string, StaticImageData> = {
  HabeshaStudent: globe,
  EveryBarataa: globe,
  EveryStudent: globe,
  Tesfa: tesfa,
  Gemenaye: gemenaye,
  "The Mentor Ministry (TMM)": tmm,
  "Melhik Podcast": melhik,
  "Addis Hiwot": addisHiwot,
  Yotor: yotor,
  MyFellow: myfellow,
  Hulentenawi: hulentenawi,
  Turumba: turumba,
};
