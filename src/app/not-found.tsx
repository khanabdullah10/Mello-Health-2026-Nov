import React from "react";
import Link from "next/link";
import { Button } from "@/components/ui/Button";

export default function NotFound() {
  return (
    <div className="pt-28 sm:pt-36 min-h-[70vh] flex items-center justify-center bg-containerBg px-4">
      <div className="max-w-md mx-auto text-center space-y-6">
        <div className="text-8xl sm:text-9xl font-medium text-primary font-bricolage tracking-tight">
          404
        </div>
        <h1 className="text-2xl sm:text-3xl font-medium text-darkBlack font-bricolage">
          Page Not Found
        </h1>
        <p className="text-sm sm:text-base text-paragraph font-poppins">
          The page you are looking for does not exist or has been moved to another location.
        </p>
        <div className="pt-2">
          <Button href="/" variant="primary">
            Return to Homepage
          </Button>
        </div>
      </div>
    </div>
  );
}
