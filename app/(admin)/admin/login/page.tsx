"use client";
import { useState } from "react";
import { useRouter } from "next/navigation";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";

export default function LoginPage() {
  const [password, setPassword] = useState("");
  const router = useRouter();

  const handleLogin = async () => {
    // We call a Server Action to verify password and set the cookie
    const res = await fetch("/api/admin-login", {
      method: "POST",
      body: JSON.stringify({ password }),
    });
    if (res.ok) router.push("/admin");
    else alert("Wrong Password!");
  };

  return (
    <div className="flex h-screen items-center justify-center bg-slate-50">
      <div className="w-96 p-8 bg-white rounded-xl shadow-lg border">
        <h1 className="text-2xl font-bold mb-6">Admin Access</h1>
        <Input
          type="password"
          placeholder="Enter Password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
        />
        <Button onClick={handleLogin} className="w-full mt-4">
          Unlock
        </Button>
      </div>
    </div>
  );
}
