import React from "react";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { motion } from "framer-motion";

interface OnboardingCardProps {
  title: string;
  description: string;
  imageUrl: string;
  isFinal?: boolean;
  onSubmit?: (data: {
    email?: string;
    phone?: string;
    method: "email" | "phone";
  }) => void;
}

const OnboardingCard = ({
  title = "Welcome to ShopApp",
  description = "Discover amazing products with our easy-to-use shopping app.",
  imageUrl = "https://images.unsplash.com/photo-1607082350899-7e105aa886ae?w=800&q=80",
  isFinal = false,
  onSubmit = () => {},
}: OnboardingCardProps) => {
  const [authMethod, setAuthMethod] = React.useState<"email" | "phone">(
    "email",
  );
  const [email, setEmail] = React.useState("");
  const [phone, setPhone] = React.useState("");

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onSubmit({
      email: authMethod === "email" ? email : undefined,
      phone: authMethod === "phone" ? phone : undefined,
      method: authMethod,
    });
  };

  return (
    <Card className="w-full max-w-md mx-auto overflow-hidden bg-white shadow-lg rounded-xl">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
      >
        <div className="relative w-full h-48 overflow-hidden bg-gray-100">
          <img
            src={imageUrl}
            alt={title}
            className="object-cover w-full h-full"
          />
        </div>

        <CardContent className="p-6">
          <h2 className="mb-2 text-2xl font-bold text-gray-800">{title}</h2>
          <p className="mb-6 text-gray-600">{description}</p>

          {isFinal ? (
            <form onSubmit={handleSubmit}>
              <Tabs defaultValue="email" className="w-full">
                <TabsList className="grid w-full grid-cols-2 mb-4">
                  <TabsTrigger
                    value="email"
                    onClick={() => setAuthMethod("email")}
                  >
                    Email
                  </TabsTrigger>
                  <TabsTrigger
                    value="phone"
                    onClick={() => setAuthMethod("phone")}
                  >
                    Phone
                  </TabsTrigger>
                </TabsList>
                <TabsContent value="email" className="space-y-4">
                  <div className="space-y-2">
                    <Label htmlFor="email">Email</Label>
                    <Input
                      id="email"
                      type="email"
                      placeholder="Enter your email"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      required
                    />
                  </div>
                </TabsContent>
                <TabsContent value="phone" className="space-y-4">
                  <div className="space-y-2">
                    <Label htmlFor="phone">Phone Number</Label>
                    <Input
                      id="phone"
                      type="tel"
                      placeholder="Enter your phone number"
                      value={phone}
                      onChange={(e) => setPhone(e.target.value)}
                      required
                    />
                  </div>
                </TabsContent>
              </Tabs>

              <div className="flex justify-center mt-6">
                <Button type="submit" className="w-full">
                  Get Started
                </Button>
              </div>

              <div className="mt-4 text-center text-sm text-gray-500">
                By signing up, you agree to our Terms and Privacy Policy
              </div>
            </form>
          ) : null}
        </CardContent>
      </motion.div>
    </Card>
  );
};

export default OnboardingCard;
