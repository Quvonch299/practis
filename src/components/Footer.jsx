import { BsBrowserChrome } from "react-icons/bs";
import { FaFacebookF, FaTwitter, FaInstagram, FaLinkedinIn, FaPhoneAlt } from "react-icons/fa";
import { MdOutlineEmail, MdOutlineNavigateNext } from "react-icons/md";

export default function Footer() {
    return (
        <footer className="w-full bg-[#d9e9ff] py-12 px-6 mt-[200px]">
            <div className="max-w-6xl mx-auto grid grid-cols-1 md:grid-cols-4 gap-10">
                <div>
                    <h2 className="text-xl font-semibold mb-3">Education</h2>
                    <p className="text-sm text-gray-600 leading-6">
                        Lorem ipsum dolor sit amet, consectetur adipis cing elit. Amet, vestibulum euismod nullam the elementum. Urna,
                        posuere nisi sit gravid.
                    </p>
                    <h3 className="mt-4 mb-3 font-medium">Follow Us</h3>
                    <div className="flex items-center gap-3">
                        <a className="p-2 bg-white rounded shadow hover:scale-105 duration-200"><FaFacebookF /></a>
                        <a className="p-2 bg-white rounded shadow hover:scale-105 duration-200"><FaTwitter /></a>
                        <a className="p-2 bg-white rounded shadow hover:scale-105 duration-200"><FaInstagram /></a>
                        <a className="p-2 bg-white rounded shadow hover:scale-105 duration-200"><FaLinkedinIn /></a>
                    </div>
                </div>

                <div>
                    <h2 className="text-xl font-semibold mb-3">Feature Links</h2>
                    <ul className="space-y-2 text-gray-700 text-sm">
                        <li className="flex items-center gap-2"><MdOutlineNavigateNext />
                            About Us</li>
                        <li className="flex items-center gap-2"><MdOutlineNavigateNext />
                            Graduation</li>
                        <li className="flex items-center gap-2"><MdOutlineNavigateNext />
                            Scholarship</li>
                        <li className="flex items-center gap-2"><MdOutlineNavigateNext />
                            Admissions</li>
                        <li className="flex items-center gap-2"><MdOutlineNavigateNext />
                            International</li>
                        <li className="flex items-center gap-2"><MdOutlineNavigateNext />
                            Events</li>
                    </ul>
                </div>

                <div>
                    <h2 className="text-xl font-semibold mb-3">Support</h2>
                    <ul className="space-y-2 text-gray-700 text-sm">
                        <li className="flex items-center gap-2"><MdOutlineNavigateNext />
                            Language</li>
                        <li className="flex items-center gap-2"><MdOutlineNavigateNext />
                            WordPress</li>
                        <li className="flex items-center gap-2"><MdOutlineNavigateNext />
                            Privacy</li>
                        <li className="flex items-center gap-2"><MdOutlineNavigateNext />
                            FAQs</li>
                        <li className="flex items-center gap-2"><MdOutlineNavigateNext />
                            Support</li>
                    </ul>
                </div>

                <div>
                    <h2 className="text-xl font-semibold mb-3">Contact Us</h2>

                    <p className="text-sm text-gray-700 leading-6">
                        230, Mirpur Area, Mirpur 10, Dhaka, Bangladesh
                    </p>

                    <p className="mt-2 flex items-center gap-2 text-sm text-gray-700"><FaPhoneAlt /> +017 4845 7269</p>
                    <p className="mt-1 flex items-center gap-2 text-sm text-gray-700"><MdOutlineEmail /> info@gmail.com</p>
                    <p className="mt-1 flex items-center gap-2  text-sm text-gray-700"><BsBrowserChrome />www.yourdomain.com</p>
                </div>
            </div>
        </footer>
    );
}
