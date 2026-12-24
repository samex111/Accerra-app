/* Every picture on the page, in one place. Rule: each image appears
   once on the page. Menu thumbnails mostly reuse the section's own
   image, so a tile previews where its link goes. */
import student from "@/assets/student-field.png";
import lavender from "@/assets/lavender-field.png";
import sunflower from "@/assets/sunflower-field.png";
import filmPoster from "@/assets/film-poster.jpg";
import lotus from "@/assets/illustrations/lotus.svg";
import marigold from "@/assets/illustrations/marigold.svg";
import deskNight from "@/assets/illustrations/desk-night.svg";
import prism from "@/assets/illustrations/prism.svg";
import paperPlane from "@/assets/illustrations/paper-plane.svg";
import constellation from "@/assets/illustrations/constellation.svg";
import banyan from "@/assets/illustrations/banyan.svg";
import kiteRooftops from "@/assets/illustrations/kite-rooftops.svg";
import sunriseHills from "@/assets/illustrations/sunrise-hills.svg";

export const img = {
  hero: student,
  problem: sunflower,
  product: lavender,
  film: filmPoster,
  steps: [deskNight, prism, lotus, paperPlane],
  research: constellation,
  syllabus: marigold,
  principles: banyan,
  faq: kiteRooftops,
  join: sunriseHills,
};

/* Menu thumbnails, keyed by the menu item's href. */
export const menuThumb: Record<string, typeof student> = {
  "#compare": paperPlane,
  "#features": prism,
  "#problem": sunflower,
  "#how": deskNight,
  "#product": lavender,
  "#mvp": lotus,
  "#research": constellation,
  "#film": filmPoster,
  "#syllabus": marigold,
  "#faq": kiteRooftops,
  "/research": banyan,
};
