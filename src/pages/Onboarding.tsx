import React, { useState } from "react";
import OnboardingCarousel from "../components/onboarding/OnboardingCarousel";
import { motion } from "framer-motion";

const Onboarding = () => {
  const [currentStep, setCurrentStep] = useState(0);
  const totalSteps = 4;

  const onboardingData = [
    {
      title: "Fast Delivery",
      description:
        "Get your favorite products delivered to your doorstep in record time with our lightning-fast delivery service.",
      image:
        "https://images.unsplash.com/photo-1586892477838-2b96e85e0f96?w=800&q=80",
    },
    {
      title: "Exclusive Deals",
      description:
        "Access exclusive deals and discounts available only to our app users. Save big on your favorite brands.",
      image:
        "https://images.unsplash.com/photo-1607082348824-0a96f2a4b9da?w=800&q=80",
    },
    {
      title: "Personalized Recommendations",
      description:
        "Discover products tailored to your preferences with our smart recommendation engine.",
      image:
        "https://images.unsplash.com/photo-1556742049-0cfed4f6a45d?w=800&q=80",
    },
    {
      title: "Get Started",
      description:
        "Create your account to start shopping and enjoying all the benefits of our app.",
      image:
        "https://images.unsplash.com/photo-1607083206968-13611e3d76db?w=800&q=80",
      isSignUp: true,
    },
  ];

  const handleNext = () => {
    if (currentStep < totalSteps - 1) {
      setCurrentStep(currentStep + 1);
    }
  };

  const handleSkip = () => {
    setCurrentStep(totalSteps - 1);
  };

  const handlePrevious = () => {
    if (currentStep > 0) {
      setCurrentStep(currentStep - 1);
    }
  };

  const handleComplete = () => {
    // Handle completion of onboarding
    console.log("Onboarding completed");
    // Navigate to main app or perform other actions
  };

  return (
    <div className="min-h-screen flex flex-col items-center justify-center bg-background">
      <motion.div
        className="w-full max-w-4xl px-4 py-8"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.5 }}
      >
        <OnboardingCarousel
          data={onboardingData}
          currentStep={currentStep}
          totalSteps={totalSteps}
          onNext={handleNext}
          onPrevious={handlePrevious}
          onSkip={handleSkip}
          onComplete={handleComplete}
        />
      </motion.div>
    </div>
  );
};

export default Onboarding;
