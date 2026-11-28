"use client";

import { useState, type FormEvent } from "react";
import { Heart, Lock, Mail, Sparkles, User, Zap } from "lucide-react";

import { useAuth } from "@/components/AuthProvider";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { cn } from "@/lib/utils";

type AuthMode = "signin" | "register";

export default function LoginModal() {
  const { loginModalOpen, pendingProductName, closeLoginModal, login } =
    useAuth();

  const [mode, setMode] = useState<AuthMode>("signin");
  const [name, setName] = useState("");
  const [phoneOrEmail, setPhoneOrEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState<string | null>(null);

  const handleOpenChange = (open: boolean) => {
    if (!open) {
      setError(null);
      closeLoginModal();
    }
  };

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const trimmedId = phoneOrEmail.trim();
    const trimmedName = name.trim();

    if (mode === "register" && trimmedName.length < 2) {
      setError("Please enter your full name.");
      return;
    }

    if (trimmedId.length < 4) {
      setError("Please enter a valid phone number or email address.");
      return;
    }

    if (password.trim().length < 4) {
      setError("Password must be at least 4 characters.");
      return;
    }

    setError(null);
    login({
      phoneOrEmail: trimmedId,
      name: mode === "register" ? trimmedName : undefined,
    });
    setPassword("");
  };

  const handleDemoLogin = () => {
    setError(null);
    login({
      name: "Adnan",
      phoneOrEmail: "adnan@electromart.bd",
    });
  };

  return (
    <Dialog open={loginModalOpen} onOpenChange={handleOpenChange}>
      <DialogContent className="p-6 sm:p-7">
        <DialogHeader>
          <div className="flex items-center gap-2.5">
            <span className="flex size-9 items-center justify-center rounded-xl bg-zinc-950 text-white shadow-xs">
              <Zap className="size-4 text-sky-400" />
            </span>
            <Badge
              variant="secondary"
              className="rounded-full border border-sky-200 bg-sky-50 px-2.5 py-0.5 text-[11px] font-semibold text-sky-700"
            >
              Showroom Account
            </Badge>
          </div>

          <DialogTitle className="mt-2 text-xl">
            {mode === "signin"
              ? "Sign in to Electro-Mart"
              : "Create your Electro-Mart account"}
          </DialogTitle>
          <DialogDescription>
            {pendingProductName
              ? "Log in first so we can save this product directly to your wishlist."
              : "Access your saved wishlist, track orders, and manage EMI plans."}
          </DialogDescription>
        </DialogHeader>

        {pendingProductName && (
          <div className="mt-4 flex items-start gap-2.5 rounded-2xl border border-rose-200/80 bg-rose-50/70 px-3.5 py-2.5 text-xs text-rose-800">
            <Heart className="mt-0.5 size-4 shrink-0 fill-rose-500 text-rose-500" />
            <p className="leading-snug font-medium">
              Pending wishlist item:{" "}
              <span className="font-bold text-rose-950">
                {pendingProductName}
              </span>
            </p>
          </div>
        )}

        {/* Mode Switch */}
        <div className="mt-4 grid grid-cols-2 gap-1 rounded-full border border-zinc-200 bg-zinc-50 p-1">
          <button
            type="button"
            onClick={() => {
              setMode("signin");
              setError(null);
            }}
            className={cn(
              "h-8 rounded-full text-xs font-semibold transition-all",
              mode === "signin"
                ? "bg-zinc-950 text-white shadow-xs"
                : "text-zinc-600 hover:text-zinc-950"
            )}
          >
            Sign In
          </button>
          <button
            type="button"
            onClick={() => {
              setMode("register");
              setError(null);
            }}
            className={cn(
              "h-8 rounded-full text-xs font-semibold transition-all",
              mode === "register"
                ? "bg-zinc-950 text-white shadow-xs"
                : "text-zinc-600 hover:text-zinc-950"
            )}
          >
            Register
          </button>
        </div>

        <form onSubmit={handleSubmit} className="mt-4 space-y-3.5">
          {mode === "register" && (
            <div className="space-y-1.5">
              <label
                htmlFor="auth-name"
                className="block text-xs font-semibold text-zinc-700"
              >
                Full Name
              </label>
              <div className="relative">
                <User className="pointer-events-none absolute top-1/2 left-3.5 size-4 -translate-y-1/2 text-zinc-400" />
                <Input
                  id="auth-name"
                  type="text"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="Enter your name"
                  className="h-10 rounded-xl border-zinc-200 bg-zinc-50/70 pl-10 text-sm focus-visible:bg-white"
                />
              </div>
            </div>
          )}

          <div className="space-y-1.5">
            <label
              htmlFor="auth-identifier"
              className="block text-xs font-semibold text-zinc-700"
            >
              Phone or Email
            </label>
            <div className="relative">
              <Mail className="pointer-events-none absolute top-1/2 left-3.5 size-4 -translate-y-1/2 text-zinc-400" />
              <Input
                id="auth-identifier"
                type="text"
                value={phoneOrEmail}
                onChange={(e) => setPhoneOrEmail(e.target.value)}
                placeholder="01700-000000 or name@email.com"
                className="h-10 rounded-xl border-zinc-200 bg-zinc-50/70 pl-10 text-sm focus-visible:bg-white"
              />
            </div>
          </div>

          <div className="space-y-1.5">
            <label
              htmlFor="auth-password"
              className="block text-xs font-semibold text-zinc-700"
            >
              Password
            </label>
            <div className="relative">
              <Lock className="pointer-events-none absolute top-1/2 left-3.5 size-4 -translate-y-1/2 text-zinc-400" />
              <Input
                id="auth-password"
                type="password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="Enter password"
                className="h-10 rounded-xl border-zinc-200 bg-zinc-50/70 pl-10 text-sm focus-visible:bg-white"
              />
            </div>
          </div>

          {error && (
            <p className="rounded-xl border border-rose-200 bg-rose-50 px-3 py-2 text-xs font-medium text-rose-700">
              {error}
            </p>
          )}

          <Button
            type="submit"
            className="h-10 w-full rounded-full bg-sky-600 text-sm font-semibold text-white shadow-sm shadow-sky-600/20 hover:bg-sky-700"
          >
            {pendingProductName
              ? mode === "signin"
                ? "Sign In & Add to Wishlist"
                : "Create Account & Add to Wishlist"
              : mode === "signin"
                ? "Sign In"
                : "Create Account"}
          </Button>
        </form>

        <div className="mt-3 flex items-center gap-2">
          <div className="h-px flex-1 bg-zinc-200" />
          <span className="text-[11px] font-medium text-zinc-400 uppercase">
            or
          </span>
          <div className="h-px flex-1 bg-zinc-200" />
        </div>

        <Button
          type="button"
          variant="outline"
          onClick={handleDemoLogin}
          className="mt-3 h-9 w-full rounded-full border-zinc-200 bg-zinc-50/80 text-xs font-semibold text-zinc-800 hover:bg-zinc-100"
        >
          <Sparkles className="size-3.5 text-sky-600" />
          Quick Demo Sign In{pendingProductName ? " & Save Item" : ""}
        </Button>
      </DialogContent>
    </Dialog>
  );
}
