import type { Metadata } from "next";
import HomeScreen from "@/components/screens/HomeScreen";

export const metadata: Metadata = {
  title: {
    absolute: "School of Data | Home",
  },
};

export default function HomePage() {
  return <HomeScreen />;
}
