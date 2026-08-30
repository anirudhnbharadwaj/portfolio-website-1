/**
 * Real pixel dimensions for every image the site ships.
 *
 * Generated, do not edit by hand. Cards previously declared a fixed 1400 by 900
 * box for pictures whose true aspect ratios run from square to nearly three to
 * one, so short figures were padded out with empty plate and the layout shifted
 * once the real image arrived. Reserving the correct ratio fixes both.
 */
export const imageSizes: Record<string, [number, number]> = {
  '/images/astro/cover.webp': [1600, 1066],
  '/images/figures/architecture.webp': [1700, 730],
  '/images/figures/continuity-proof.webp': [1500, 601],
  '/images/figures/deform-grids.webp': [1210, 616],
  '/images/figures/dice-violin.webp': [1400, 1080],
  '/images/figures/dice-vs-hd95.webp': [1280, 919],
  '/images/figures/jacobian-hist.webp': [1400, 635],
  '/images/figures/loss-landscape.webp': [1400, 1145],
  '/images/figures/ood-pareto.webp': [1500, 987],
  '/images/figures/perstructure-dice.webp': [1600, 613],
  '/images/figures/qualitative.webp': [1210, 392],
  '/images/figures/rank-cd.webp': [1400, 1089],
  '/images/figures/registration-panel.webp': [1600, 467],
  '/images/figures/resolution-agnostic.webp': [1400, 914],
  '/images/figures/teaser-pareto.webp': [1210, 799],
  '/images/headshot-color.webp': [2000, 2500],
  '/images/headshot-duotone.webp': [2000, 2500],
  '/images/projects/colour-transfer-1.webp': [1500, 500],
  '/images/projects/colour-transfer-2.webp': [1500, 529],
  '/images/projects/colour-transfer-3.webp': [1500, 529],
  '/images/projects/compress-snr-cameraman.webp': [983, 732],
  '/images/projects/compress-snr-lena.webp': [874, 655],
  '/images/projects/compression-comparison.webp': [808, 302],
  '/images/projects/compression-snr-cameraman.webp': [983, 732],
  '/images/projects/compression-snr-lena.webp': [874, 655],
  '/images/projects/geom-class-imbalance.webp': [1500, 894],
  '/images/projects/geom-hessian-trace.webp': [1500, 951],
  '/images/projects/geom-lambda-max.webp': [1500, 976],
  '/images/projects/geom-landscape.webp': [1200, 521],
  '/images/projects/geom-prediction.webp': [1400, 806],
  '/images/projects/geom-trajectories.webp': [1500, 557],
  '/images/projects/median-comparison.webp': [1500, 533],
  '/images/projects/median-iterations.webp': [900, 300],
  '/images/projects/median-noise10.webp': [1200, 400],
  '/images/projects/median-snr.webp': [874, 655],
  '/images/projects/median-table.webp': [900, 300],
  '/images/projects/panoptic-fold-metrics.webp': [858, 532],
  '/images/projects/panoptic-instance-mask.webp': [500, 500],
  '/images/projects/panoptic-nuclei-sample.webp': [1358, 528],
  '/images/projects/panoptic-tissue-sample.webp': [1358, 528],
  '/images/projects/pneumonia-classes.webp': [1300, 1005],
  '/images/projects/pneumonia-confusion.webp': [581, 481],
  '/images/projects/pneumonia-curves.webp': [1289, 590],
  '/images/projects/pneumonia-failures.webp': [1182, 240],
  '/images/projects/pneumonia-predictions.webp': [1182, 240],
  '/images/projects/samlora-aji.webp': [1300, 683],
  '/images/projects/samlora-dice.webp': [1300, 683],
  '/images/projects/samlora-pq.webp': [1300, 683],
  '/images/projects/samlora-prediction.webp': [1600, 533],
  '/images/projects/samlora-sample.webp': [1500, 750],
  '/images/projects/unet3d-dice.webp': [1200, 600],
  '/images/projects/unet3d-hd95.webp': [1200, 600],
  '/images/projects/unet3d-loss.webp': [1200, 600],
  '/images/projects/unet3d-modalities.webp': [1600, 320],
  '/images/projects/unet3d-prediction.webp': [1500, 500],
  '/images/projects/unet3d-samples.webp': [1500, 300],
  '/images/projects/vista-distribution.webp': [1400, 663],
  '/images/projects/vista-qualitative.webp': [1600, 774],
  '/images/projects/vista-taxonomy.webp': [1200, 1200],
  '/images/projects/vista-teaser.webp': [1500, 752],
  '/images/projects/wiener-average.webp': [768, 256],
  '/images/projects/wiener-comparison.webp': [808, 302],
  '/images/projects/wiener-motion.webp': [768, 256],
  '/images/projects/wiener-table.webp': [983, 1149],
};

/** Intrinsic size for `src`, falling back to a 3:2 box for anything unlisted. */
export function sizeOf(src: string): { width: number; height: number } {
  const hit = imageSizes[src];
  return hit ? { width: hit[0], height: hit[1] } : { width: 1500, height: 1000 };
}
