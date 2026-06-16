"use client";

import Link from "next/link";
import { useState } from "react";
import { Button } from "@heroui/react";
import { Bars, Xmark } from "@gravity-ui/icons";
import Toggle from "./Toggle";
import { signOut, useSession } from "@/lib/auth-client";
// import { authClient } from "@/lib/auth-client";

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);

  // Better Auth Ready
  const { data: session, isPending } = useSession();
  console.log("session", session, isPending, "is pending");
  const user = session?.user;

  const handleLogout = async () => {
    // await authClient.signOut();
    await signOut();
    setIsOpen(false);
  };

  return (
    <header className="sticky top-0 z-50 px-4 py-4">
      <div className="mx-auto max-w-7xl">
        <nav className="flex items-center justify-between rounded-3xl border border-divider bg-background/80 backdrop-blur-xl px-5 md:px-8 py-4 shadow-lg">
          {/* Logo */}
          <Link href="/">
            <h1 className="text-3xl font-bold">
              <span className="text-primary">Hire</span>
              <span className="text-warning">Fresher</span>
            </h1>
          </Link>

          {/* Desktop Menu */}
          <div className="hidden lg:flex items-center gap-8">
            <Link
              href="/jobs"
              className="text-foreground/80 hover:text-foreground transition"
            >
              Browse Jobs
            </Link>

            <Link
              href="/company"
              className="text-foreground/80 hover:text-foreground transition"
            >
              Company
            </Link>

            <Link
              href="/pricing"
              className="text-foreground/80 hover:text-foreground transition"
            >
              Pricing
            </Link>
          

            <div className="h-6 w-px bg-divider" />

            {user ? (
              <>
                <Link
                  href="/dashboard/recruiter"
                  className="text-foreground/80 hover:text-foreground transition"
                >
                  Dashboard
                </Link>
                {/* <p>{user.name}</p> */}
                <Button
                  color="danger"
                  variant="flat"
                  onClick={handleLogout}
                  className="text-foreground/80 hover:text-foreground transition"
                >
                  Logout
                </Button>
              </>
            ) : (
              <>
                <Link
                  href="/signin"
                  className="text-foreground/80 hover:text-primary transition"
                >
                  Sign In
                </Link>
                <Link
                  href="/signup"
                  className="text-foreground/80 hover:text-primary transition"
                >
                  Sign Up
                </Link>
              </>
            )}
            <Toggle />
          </div>

          {/* Mobile Menu Button */}
          <Button
            isIconOnly
            variant="light"
            className="lg:hidden"
            onPress={() => setIsOpen(!isOpen)}
          >
            {isOpen ? (
              <Xmark width={22} height={22} />
            ) : (
              <Bars width={22} height={22} />
            )}
          </Button>
        </nav>

        {/* Mobile Menu */}
        {isOpen && (
          <div className="lg:hidden mt-3 rounded-3xl border border-divider bg-background/95 backdrop-blur-xl shadow-lg">
            <div className="flex flex-col p-6 gap-5">
              <Toggle />
              <Link
                href="/jobs"
                onClick={() => setIsOpen(false)}
                className="text-foreground/80 hover:text-foreground"
              >
                Browse Jobs
              </Link>

              <Link
                href="/company"
                onClick={() => setIsOpen(false)}
                className="text-foreground/80 hover:text-foreground"
              >
                Company
              </Link>

              <Link
                href="/pricing"
                onClick={() => setIsOpen(false)}
                className="text-foreground/80 hover:text-foreground"
              >
                Pricing
              </Link>
              <Link
                href="/pricing"
                onClick={() => setIsOpen(false)}
                className="text-foreground/80 hover:text-foreground"
              >
                Pricing
              </Link>
            
              <div className="border-t border-divider pt-5">
                {session ? (
                  <div className="flex flex-col gap-3">
                    <Link href="/dashboard/recruiter" onClick={() => setIsOpen(false)}>
                      Dashboard
                    </Link>

                    <Button
                      color="danger"
                      variant="flat"
                      onPress={handleLogout}
                    >
                      Logout
                    </Button>
                  </div>
                ) : (
                  <div className="flex flex-col gap-3">
                    <Link href="/signin" onClick={() => setIsOpen(false)}>
                      <Button variant="ghost" className="w-full">
                        Sign In
                      </Button>
                    </Link>

                    <Link href="/signup" onClick={() => setIsOpen(false)}>
                      <Button variant="ghost" className="w-full">
                        Sign Up
                      </Button>
                    </Link>
                  </div>
                )}
              </div>
            </div>
          </div>
        )}
      </div>
    </header>
  );
};
export default Navbar;
