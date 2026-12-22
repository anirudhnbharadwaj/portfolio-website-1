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
  '/images/figures/ipmi-ablation-transfer.webp': [1800, 584],
  '/images/figures/ipmi-backbones-one-objective.webp': [1800, 875],
  '/images/figures/ipmi-objective-vs-architecture.webp': [1763, 955],
  '/images/figures/ipmi-refinement.webp': [1800, 301],
  '/images/figures/ipmi-study-design.webp': [1800, 849],
  '/images/headshot-color.webp': [2000, 2500],
  '/images/headshot-grayscale.webp': [2000, 2500],
  '/images/projects/attn-boxplot-dice.webp': [1200, 600],
  '/images/projects/attn-loss-attn.webp': [1200, 600],
  '/images/projects/attn-loss-std.webp': [1200, 600],
  '/images/projects/attn-modalities.webp': [1600, 320],
  '/images/projects/attn-prediction.webp': [1600, 800],
  '/images/projects/balm-boundary-lesions.webp': [1800, 630],
  '/images/projects/balm-dice-vs-latency.webp': [1700, 1120],
  '/images/projects/balm-dice-vs-tokens.webp': [1500, 1000],
  '/images/projects/balm-errors-by-distance.webp': [1700, 721],
  '/images/projects/certified-brain.webp': [1700, 1085],
  '/images/projects/certified-heart.webp': [1700, 546],
  '/images/projects/certified-real-lowfield.webp': [1700, 662],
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
