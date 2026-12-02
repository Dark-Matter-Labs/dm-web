// Scroll position (px) at which the homepage Matrix becomes sticky. Every
// Matrix animation range is `startSticky + n * step`, so this one number
// places the whole sequence.
//
// It is coupled to the height of the intro above the Matrix (HomeIntro): it
// should sit 76px above the Matrix's top on desktop, the relation the
// original 1100 had to the original intro. If the intro's height changes,
// move this, the side panel's first margin in Homepage.js, and the
// 810-1210px `.matrix-break` height in global.css by the same amount.
// The intro's height is width-independent on desktop: its column is a fixed
// 690px. Measured 2321px tall, Matrix top 2532px, with the current copy.
export const startSticky = 2456;
export const step = 600;
