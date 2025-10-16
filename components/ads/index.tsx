import GoogleAds from "./google-ads";

export default function Ads() {
  if (process.env.NODE_ENV !== "production") {
    return null;
  }

  return <GoogleAds />;
} 