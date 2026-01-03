'use client';
import Image from 'next/image';
import {
  Tooltip,
  TooltipContent,
  TooltipProvider,
  TooltipTrigger,
} from '@/components/ui/tooltip';
import placeholderImages from '@/lib/placeholder-images.json';

const masterPlanImage = placeholderImages.placeholderImages.find(p => p.id === 'master-plan');

const hotspots = [
  {
    name: 'Butterfly Park',
    position: { top: '25%', left: '30%' },
    hint: 'butterfly park'
  },
  {
    name: 'Organic Farm',
    position: { top: '50%', left: '50%' },
    hint: 'organic farm'
  },
  {
    name: 'Meditation Cave',
    position: { top: '70%', left: '20%' },
    hint: 'meditation cave'
  },
  {
    name: 'Natural Spring Pool',
    position: { top: '40%', left: '75%' },
    hint: 'natural spring'
  },
];

const MasterPlan = () => {
  return (
    <section id="map" className="py-20 sm:py-32 bg-cream">
      <div className="container mx-auto px-4">
        <h2 className="font-heading text-5xl md:text-7xl italic text-center mb-12">
          An Estate Woven into Nature
        </h2>
        <TooltipProvider>
          <div className="p-4 sm:p-8 bg-sage-green/20 rounded-2xl">
            <div className="relative w-full aspect-[16/9]">
              {masterPlanImage && (
                <Image
                  src={masterPlanImage.url}
                  alt={masterPlanImage.alt}
                  fill
                  style={{ objectFit: 'cover' }}
                  className="rounded-xl"
                  data-ai-hint={masterPlanImage.hint}
                />
              )}
              {hotspots.map((hotspot) => (
                <Tooltip key={hotspot.name} delayDuration={0}>
                  <TooltipTrigger asChild>
                    <button
                      className="absolute w-4 h-4 md:w-6 md:h-6"
                      style={{
                        top: hotspot.position.top,
                        left: hotspot.position.left,
                        transform: 'translate(-50%, -50%)',
                      }}
                    >
                      <span className="relative flex h-full w-full">
                        <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-terracotta opacity-75"></span>
                        <span className="relative inline-flex rounded-full h-full w-full bg-terracotta"></span>
                      </span>
                    </button>
                  </TooltipTrigger>
                  <TooltipContent className="bg-forest text-cream border-terracotta">
                    <p>{hotspot.name}</p>
                  </TooltipContent>
                </Tooltip>
              ))}
            </div>
          </div>
        </TooltipProvider>
      </div>
    </section>
  );
};
export default MasterPlan;
