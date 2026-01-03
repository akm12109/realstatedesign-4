'use client';
import Image from 'next/image';
import { Card, CardContent } from './ui/card';
import {
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselNext,
  CarouselPrevious,
} from '@/components/ui/carousel';
import villasData from '@/lib/villas.json';

const { villas } = villasData;

const ProjectShowcase = () => {
  return (
    <section id="villas" className="py-20 sm:py-32 bg-cream">
      <div className="container mx-auto px-4">
        <h2 className="font-heading text-5xl md:text-7xl italic text-center mb-12">
          Your Private Sanctuary
        </h2>
        <Carousel
          opts={{
            align: 'start',
            loop: true,
          }}
          className="w-full"
        >
          <CarouselContent className="-ml-4">
            {villas.map((villa, index) => (
              <CarouselItem
                key={index}
                className="pl-4 md:basis-1/2 lg:basis-1/3"
              >
                <div className="p-1">
                  <Card className="rounded-2xl overflow-hidden border-none shadow-lg">
                    <CardContent className="flex flex-col items-center justify-center p-0">
                      <div className="w-full h-[450px] relative">
                        <Image
                          src={villa.image}
                          alt={villa.name}
                          fill
                          style={{ objectFit: 'cover' }}
                          className="transition-transform duration-500 ease-in-out hover:scale-105"
                          data-ai-hint={villa.hint}
                        />
                      </div>
                      <div className="p-6 bg-cream w-full text-center">
                        <h3 className="font-heading text-3xl text-forest">
                          {villa.name}
                        </h3>
                        <p className="text-terracotta mt-2">{villa.type}</p>
                      </div>
                    </CardContent>
                  </Card>
                </div>
              </CarouselItem>
            ))}
          </CarouselContent>
          <CarouselPrevious className="ml-14 bg-cream/80 hover:bg-cream border-forest/50 text-forest" />
          <CarouselNext className="mr-14 bg-cream/80 hover:bg-cream border-forest/50 text-forest" />
        </Carousel>
      </div>
    </section>
  );
};
export default ProjectShowcase;
