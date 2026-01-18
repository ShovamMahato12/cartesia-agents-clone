import {
  FaDiscord,
  FaLinkedin,
  FaGithub,
} from "react-icons/fa";
import { FaXTwitter } from "react-icons/fa6";
import logo from "../../assets/logo.png";

export default function Footer() {
  return (
    <footer className="bg-[#141414] text-gray-300 border-t border-white/10">
      <div className="max-w-7xl mx-auto px-6 py-20">
        {/* Top grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-6 gap-12 hover:text-white transition">
          
          {/* Brand */}
          <div className="lg:col-span-1">
            <div className="flex items-center gap-2 text-white text-xl font-semibold">
              <img src={logo} alt="Cartesia Logo" className="h-10 w-10 rounded-full"/>
              Cartesia
            </div>
            <p className="mt-4 text-[14px] text-[#F5F3EF] max-w-xs">
              Real-time, multimodal intelligence for every device.
            </p>
          </div>

          {/* Models */}
          <div>
            <h4 className="text-[#F5F3EF] text-[14px] font-medium mb-4">Models</h4>
            <ul className="space-y-3 text-[14px] text-[#F5F3EFB3] ">
              <li className=" hover:text-white transition">Sonic</li>
              <li className=" hover:text-white transition">Ink</li>
              <li className=" hover:text-white transition">Agents</li>
            </ul>
          </div>

          {/* Solutions */}
          <div>
            <h4 className="text-[#F5F3EF] text-[14px] font-medium mb-4">Solutions</h4>
            <ul className="space-y-3 text-[14px] text-[#F5F3EFB3]">
              <li className=" hover:text-white transition">Customer service</li>
              <li className=" hover:text-white transition">Localization</li>
              <li className=" hover:text-white transition">Recruiting</li>
              <li className=" hover:text-white transition">Sales</li>
              <li className=" hover:text-white transition">Finance</li>
              <li className=" hover:text-white transition">Healthcare</li>
              <li className=" hover:text-white transition">Gaming</li>
              <li className=" hover:text-white transition">Hospitality</li>
            </ul>
          </div>

          {/* Regions */}
          <div>
            <h4 className="text-[#F5F3EF] text-[14px] font-medium mb-4">Regions</h4>
            <ul className="space-y-3 text-[14px] text-[#F5F3EFB3]">
              <li className=" hover:text-white transition">Asia Pacific</li>
              <li className=" hover:text-white transition">Brazil</li>
              <li className=" hover:text-white transition">China</li>
              <li className=" hover:text-white transition">India</li>
              <li className=" hover:text-white transition">Japan</li>
              <li className=" hover:text-white transition">Korea</li>
              <li className=" hover:text-white transition">Latin America</li>
              <li className=" hover:text-white transition">Middle East</li>
              <li className=" hover:text-white transition">North America</li>
              <li className=" hover:text-white transition">Western Europe</li>
              <li className=" hover:text-white transition">Eastern Europe</li>
            </ul>
          </div>

          {/* Resources */}
          <div>
            <h4 className="text-[#F5F3EF] text-[14px] font-medium mb-4">Resources</h4>
            <ul className="space-y-3 text-[14px] text-[#F5F3EFB3]">
              <li className=" hover:text-white transition">Blog</li>
              <li className=" hover:text-white transition">Customers</li>
              <li className=" hover:text-white transition">Docs</li>
              <li className=" hover:text-white transition">Events</li>
              <li className=" hover:text-white transition">Pricing</li>
              <li className=" hover:text-white transition">Research</li>
              <li className=" hover:text-white transition">Support</li>
            </ul>
          </div>

          {/* Company */}
          <div>
            <h4 className="text-[#F5F3EF] text-[14px] font-medium mb-4">Company</h4>
            <ul className="space-y-3 text-[14px] text-[#F5F3EFB3]">
              <li className=" hover:text-white transition">About</li>
              <li className=" hover:text-white transition">Careers</li>
              <li className=" hover:text-white transition">Legal</li>
              <li className=" hover:text-white transition">Terms of Service</li>
              <li className=" hover:text-white transition">Privacy</li>
              <li className=" hover:text-white transition">Acceptable Use</li>
              <li className=" hover:text-white transition">Cookie Settings</li>
            </ul>
          </div>
        </div>

        {/* Bottom section */}
        <div className="mt-16 pt-8 border-t border-white/10 flex flex-col md:flex-row items-center justify-between gap-6">
          {/* Social icons */}
          <div className="flex items-center gap-5 text-xl text-gray-400">
            <FaXTwitter className="hover:text-white cursor-pointer transition" />
            <FaDiscord className="hover:text-white cursor-pointer transition" />
            <FaLinkedin className="hover:text-white cursor-pointer transition" />
            <FaGithub className="hover:text-white cursor-pointer transition" />
          </div>

          {/* Copyright */}
          <p className="text-[14px] text-[#F5F3EF]">
            © 2026 Cartesia
          </p>
        </div>
      </div>
    </footer>
  );
}
