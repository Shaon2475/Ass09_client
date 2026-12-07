import Link from "next/link";
import { FaFacebookF, FaLinkedinIn, FaXTwitter, FaInstagram } from "react-icons/fa6";
import { Logo } from "./Navbar";

export default function Footer() {
  return (
    <footer className="bg-neutral text-neutral-content">
      <div className="max-w-7xl mx-auto px-4 py-12 grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
        <div>
          <Logo />
          <p className="mt-3 text-sm opacity-80">Verified tutors, simple booking, better results.</p>
        </div>
        <div>
          <h4 className="font-semibold mb-3 text-white">Quick Links</h4>
          <ul className="space-y-2 text-sm opacity-80">
            <li><Link href="/tuitions">Browse Tuitions</Link></li>
            <li><Link href="/pricing">Pricing</Link></li>
            <li><Link href="/#how-it-works">How It Works</Link></li>
            <li><Link href="/sign-up">Become a Tutor</Link></li>
          </ul>
        </div>
        <div>
          <h4 className="font-semibold mb-3 text-white">Contact</h4>
          <ul className="space-y-2 text-sm opacity-80">
            <li>hello@mentorlagbe.com</li><li>+880 1700 000000</li><li>Dhanmondi, Dhaka, Bangladesh</li>
          </ul>
        </div>
        <div>
          <h4 className="font-semibold mb-3 text-white">Follow Us</h4>
          <div className="flex gap-3 text-lg">
            <a href="#" aria-label="X" className="btn btn-circle btn-sm btn-ghost bg-white/10"><FaXTwitter /></a>
            <a href="#" aria-label="Facebook" className="btn btn-circle btn-sm btn-ghost bg-white/10"><FaFacebookF /></a>
            <a href="#" aria-label="LinkedIn" className="btn btn-circle btn-sm btn-ghost bg-white/10"><FaLinkedinIn /></a>
            <a href="#" aria-label="Instagram" className="btn btn-circle btn-sm btn-ghost bg-white/10"><FaInstagram /></a>
          </div>
        </div>
      </div>
      <p className="text-center text-sm opacity-70 border-t border-white/10 py-4">© 2026 MentorLagbe. All rights reserved.</p>
    </footer>
  );
}
