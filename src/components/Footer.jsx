import Link from "next/link";
import { LogoFacebook, LogoLinkedin, LogoPinterest } from "@gravity-ui/icons";
const Footer = () => {
  return (
    <footer className="border-t border-divider bg-background">
      <div className="max-w-7xl mx-auto px-6 py-16">
        <div className="grid gap-12 md:grid-cols-2 lg:grid-cols-4">
          {/* Logo Section */}
          <div className="space-y-6">
            <Link href="/">
              <h2 className="text-4xl font-bold">
                <span className="text-primary">Hire</span>
                <span className="text-warning">Fresher</span>
              </h2>
            </Link>

            <p className="max-w-sm text-default-500 leading-8">
              The AI-native career platform. Built for people who take their
              work seriously.
            </p>

            <div className="flex items-center gap-3 pt-4">
              <Link
                href="#"
                className="flex h-12 w-12 items-center justify-center rounded-xl bg-content1 border border-divider hover:bg-content2 transition"
              >
                <LogoFacebook className="h-5 w-5" />
              </Link>

              <Link
                href="#"
                className="flex h-12 w-12 items-center justify-center rounded-xl bg-content1 border border-divider hover:bg-content2 transition"
              >
                {/* <LogoPinterest className="h-5 w-5" /> */}
              </Link>

              <Link
                href="#"
                className="flex h-12 w-12 items-center justify-center rounded-xl bg-content1 border border-divider hover:bg-content2 transition"
              >
                <LogoLinkedin className="h-5 w-5" />
              </Link>
            </div>
          </div>

          {/* Product */}
          <div>
            <h3 className="mb-6 text-lg font-semibold text-primary">Product</h3>

            <div className="space-y-4">
              <Link
                href="/jobs"
                className="block text-default-500 hover:text-foreground"
              >
                Job Discovery
              </Link>

              <Link
                href="/worker-ai"
                className="block text-default-500 hover:text-foreground"
              >
                Worker AI
              </Link>

              <Link
                href="/companies"
                className="block text-default-500 hover:text-foreground"
              >
                Companies
              </Link>

              <Link
                href="/salary-data"
                className="block text-default-500 hover:text-foreground"
              >
                Salary Data
              </Link>
            </div>
          </div>

          {/* Navigation */}
          <div>
            <h3 className="mb-6 text-lg font-semibold text-primary">
              Navigation
            </h3>

            <div className="space-y-4">
              <Link
                href="/help-center"
                className="block text-default-500 hover:text-foreground"
              >
                Help Center
              </Link>

              <Link
                href="/career-library"
                className="block text-default-500 hover:text-foreground"
              >
                Career Library
              </Link>

              <Link
                href="/contact"
                className="block text-default-500 hover:text-foreground"
              >
                Contact
              </Link>
            </div>
          </div>

          {/* Resources */}
          <div>
            <h3 className="mb-6 text-lg font-semibold text-primary">
              Resources
            </h3>

            <div className="space-y-4">
              <Link
                href="/brand-guideline"
                className="block text-default-500 hover:text-foreground"
              >
                Brand Guideline
              </Link>

              <Link
                href="/newsroom"
                className="block text-default-500 hover:text-foreground"
              >
                Newsroom
              </Link>
            </div>
          </div>
        </div>

        {/* Bottom Section */}
        <div className="mt-16 flex flex-col gap-4 border-t border-divider pt-8 text-sm text-default-500 md:flex-row md:items-center md:justify-between">
          <p>© 2026 HireLoop. All rights reserved.</p>

          <div className="flex flex-wrap gap-6">
            <Link href="/terms" className="hover:text-foreground">
              Terms & Conditions
            </Link>

            <Link href="/privacy" className="hover:text-foreground">
              Privacy Policy
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
// 