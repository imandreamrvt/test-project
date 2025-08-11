import React, { useState } from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import {
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselNext,
  CarouselPrevious,
} from "@/components/ui/carousel";
import OnboardingCard from "./OnboardingCard";

interface OnboardingCarouselProps {
  onSkip?: () => void;
  onComplete?: () => void;
}

const OnboardingCarousel = ({
  onSkip = () => {},
  onComplete = () => {},
}: OnboardingCarouselProps) => {
  const [currentSlide, setCurrentSlide] = useState(0);

  const onboardingData = [
    {
      title: "Fast Delivery",
      description:
        "Get your products delivered to your doorstep in record time with our express shipping options.",
      imageUrl:
        "https://images.unsplash.com/photo-1586892477838-2b96e85e0f96?w=800&q=80",
    },
    {
      title: "Exclusive Deals",
      description:
        "Access limited-time offers and special discounts available only to our app users.",
      imageUrl:
        "https://images.unsplash.com/photo-1607082348824-0a96f2a4b9da?w=800&q=80",
    },
    {
      title: "Personalized Recommendations",
      description:
        "Discover products tailored to your preferences and shopping habits.",
      imageUrl:
        "https://images.unsplash.com/photo-1556742049-0cfed4f6a45d?w=800&q=80",
    },
    {
      title: "Get Started",
      description:
        "Create your account to start shopping and enjoying all our features.",
      imageUrl:
        "https://images.unsplash.com/photo-1607083206968-13611e3d76db?w=800&q=80",
      isSignUp: true,
    },
  ];

  const handleNext = () => {
    if (currentSlide === onboardingData.length - 1) {
      onComplete();
    } else {
      setCurrentSlide((prev) => prev + 1);
    }
  };

  const handlePrevious = () => {
    setCurrentSlide((prev) => Math.max(0, prev - 1));
  };

  const handleSlideChange = (index: number) => {
    setCurrentSlide(index);
  };

  return (
    <div className="flex flex-col items-center justify-center w-full h-full bg-background">
      <div className="w-full max-w-4xl px-4 py-8">
        <div className="flex justify-end mb-4">
          <Button variant="ghost" onClick={onSkip}>
            Skip
          </Button>
        </div>

        <Carousel
          className="w-full"
          setApi={(api) => {
            api?.on("select", () => {
              setCurrentSlide(api.selectedScrollSnap());
            });
            api?.scrollTo(currentSlide);
          }}
        >
          <CarouselContent>
            {onboardingData.map((slide, index) => (
              <CarouselItem key={index}>
                <OnboardingCard
                  title={slide.title}
                  description={slide.description}
                  imageUrl={slide.imageUrl}
                  isSignUp={slide.isSignUp}
                  onSubmit={onComplete}
                />
              </CarouselItem>
            ))}
          </CarouselContent>

          <div className="hidden">
            <CarouselPrevious />
            <CarouselNext />
          </div>
        </Carousel>

        <div className="flex flex-col items-center mt-8 space-y-6">
          {/* Progress indicators */}
          <div className="flex space-x-2">
            {onboardingData.map((_, index) => (
              <button
                key={index}
                className={`w-2.5 h-2.5 rounded-full transition-all ${currentSlide === index ? "bg-primary w-6" : "bg-gray-300"}`}
                onClick={() => handleSlideChange(index)}
                aria-label={`Go to slide ${index + 1}`}
              />
            ))}
          </div>

          {/* Navigation buttons */}
          <div className="flex w-full justify-between">
            <Button
              variant="outline"
              onClick={handlePrevious}
              disabled={currentSlide === 0}
              className="flex items-center"
            >
              <ChevronLeft className="mr-2 h-4 w-4" />
              Previous
            </Button>

            <Button onClick={handleNext} className="flex items-center">
              {currentSlide === onboardingData.length - 1
                ? "Get Started"
                : "Next"}
              {currentSlide !== onboardingData.length - 1 && (
                <ChevronRight className="ml-2 h-4 w-4" />
              )}
            </Button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default OnboardingCarousel;
