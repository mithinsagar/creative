import { navItems, SHOW_PLACEHOLDERS } from "./profile";
import { designs, videos } from "./showcase";

/**
 * Which sections render. Video and Design vanish entirely when every slot
 * is still empty and placeholders are switched off, so the nav drops them too.
 */
const present: Record<string, boolean> = {
  video: SHOW_PLACEHOLDERS || videos.some((v) => v.href || v.youtubeId),
  design: SHOW_PLACEHOLDERS || designs.some((d) => d.image),
};

export const visibleNav = navItems.filter((n) => present[n.id] ?? true);
