"use client";

import { signIn } from "next-auth/react";
import { Button } from "@/components/ui/button";

export default function LoginPage() {
  return (
    <div className="min-h-screen flex items-center justify-center">
      <div className="w-96 border rounded-lg p-6 space-y-6 text-center">
        <h1 className="text-2xl font-bold">Login</h1>

        <Button
          className="w-full"
          onClick={() =>
            signIn("twitter", { callbackUrl: "/schedule" })
          }
        >
          Login with X (Twitter)
        </Button>
      </div>
    </div>
  );
}