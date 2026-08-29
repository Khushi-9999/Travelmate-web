import { useState, useEffect } from "react";
import fallback from "@/assets/image-fallback.jpg";
import { getFoodImage } from "@/data/famousFoods";

type Props = Omit<React.ImgHTMLAttributes<HTMLImageElement>, "src"> & {
  src?: string | null | undefined;
  alt: string;
  /**
   * When true, the famous-food image fallback is disabled. Used for attraction
   * imagery so a tourist attraction NEVER renders a food photo.
   */
  noFoodFallback?: boolean;
};

const ATTRACTION_IMAGE_FALLBACKS: Record<string, string> = {
  "taj mahal": "https://upload.wikimedia.org/wikipedia/commons/1/1d/Taj_Mahal_%28Edited%29.jpeg",
  "jag mandir": "https://upload.wikimedia.org/wikipedia/commons/thumb/e/e0/Jag_Mandir_Palace%2C_Udaipur%2C_Rajasthan.jpg/1280px-Jag_Mandir_Palace%2C_Udaipur%2C_Rajasthan.jpg",
  "lake pichola": "https://upload.wikimedia.org/wikipedia/commons/thumb/6/67/Lake_Pichola%2C_Udaipur.jpg/1280px-Lake_Pichola%2C_Udaipur.jpg",
  "city palace": "https://upload.wikimedia.org/wikipedia/commons/6/6f/Evening_view%2C_City_Palace%2C_Udaipur.jpg",
  "saheliyon ki bari": "https://upload.wikimedia.org/wikipedia/commons/thumb/9/93/Saheliyon_ki_bari.jpg/1280px-Saheliyon_ki_bari.jpg",
  "monsoon palace": "https://upload.wikimedia.org/wikipedia/commons/thumb/c/c5/Sajjangarh_Fort_Udaipur.jpg/1280px-Sajjangarh_Fort_Udaipur.jpg",
  "amber fort": "https://upload.wikimedia.org/wikipedia/commons/thumb/a/a2/Amber_Fort_Jaipur.jpg/1280px-Amber_Fort_Jaipur.jpg",
  "hawa mahal": "https://upload.wikimedia.org/wikipedia/commons/thumb/4/41/East_facade_Hawa_Mahal_Jaipur_from_ground_level_%28July_2022%29_-_img_01.jpg/1280px-East_facade_Hawa_Mahal_Jaipur_from_ground_level_%28July_2022%29_-_img_01.jpg",
  "kashi vishwanath": "https://upload.wikimedia.org/wikipedia/commons/thumb/7/75/Kashi_Vishwanath_Temple_Corridor.jpg/1280px-Kashi_Vishwanath_Temple_Corridor.jpg",
  "dashashwamedh ghat": "https://upload.wikimedia.org/wikipedia/commons/thumb/0/04/Ahilya_Ghat_by_the_Ganges%2C_Varanasi.jpg/1280px-Ahilya_Ghat_by_the_Ganges%2C_Varanasi.jpg",
  "assi ghat": "https://upload.wikimedia.org/wikipedia/commons/thumb/f/f3/Assi_Ghat_Varanasi.jpg/1280px-Assi_Ghat_Varanasi.jpg",
  "sarnath": "https://upload.wikimedia.org/wikipedia/commons/thumb/d/d7/Dhamekh_Stupa_Sarnath.jpg/1280px-Dhamekh_Stupa_Sarnath.jpg",
  "golden temple": "https://upload.wikimedia.org/wikipedia/commons/thumb/9/94/The_Golden_Temple_of_Amrithsar_7.jpg/1280px-The_Golden_Temple_of_Amrithsar_7.jpg",
  "red fort": "https://upload.wikimedia.org/wikipedia/commons/thumb/f/f3/Red_Fort_in_Delhi.jpg/1280px-Red_Fort_in_Delhi.jpg",
  "qutub minar": "https://upload.wikimedia.org/wikipedia/commons/thumb/a/a2/Qutb_Minar_2022.jpg/1280px-Qutb_Minar_2022.jpg",
  "india gate": "https://upload.wikimedia.org/wikipedia/commons/7/75/India_Gate_%28All_India_War_Memorial%29.jpg",
  "gateway of india": "https://upload.wikimedia.org/wikipedia/commons/thumb/3/3a/Mumbai_03-2016_30_Gateway_of_India.jpg/1280px-Mumbai_03-2016_30_Gateway_of_India.jpg",
  "charminar": "https://upload.wikimedia.org/wikipedia/commons/thumb/7/71/Charminar_Hyderabad_1.jpg/1280px-Charminar_Hyderabad_1.jpg",
  "victoria memorial": "https://upload.wikimedia.org/wikipedia/commons/thumb/c/ce/Victoria_Memorial_situated_in_Kolkata.jpg/1280px-Victoria_Memorial_situated_in_Kolkata.jpg",
};

function getContextualFallback(alt: string, allowFoodFallback: boolean): string {
  const norm = alt.toLowerCase().trim();

  // 1. Check attraction matches
  for (const [name, url] of Object.entries(ATTRACTION_IMAGE_FALLBACKS)) {
    if (norm.includes(name) || name.includes(norm)) {
      return url;
    }
  }

  // 2. Check food matches (opt-out: attraction imagery must never show food photos)
  if (allowFoodFallback) {
    const foodUrl = getFoodImage(alt);
    if (foodUrl) return foodUrl;
  }

  return fallback;
}

/**
 * Image component that falls back gracefully to a relevant context-matching image
 * instead of a broken image icon or empty box.
 */
export function SafeImage({ src, alt, noFoodFallback = false, ...rest }: Props) {
  const [failed, setFailed] = useState(false);

  useEffect(() => {
    setFailed(false);
  }, [src]);

  const resolved = !src || failed ? getContextualFallback(alt, !noFoodFallback) : src;

  return (
    <img
      src={resolved}
      alt={alt}
      onError={() => setFailed(true)}
      {...rest}
    />
  );
}
