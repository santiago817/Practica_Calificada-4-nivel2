import React from "react";

export default function Footer() {
  return (
    <div className="w-full bg-black/85 lg:h-50 text-white py-6">
      
      <nav className="pt-2 md:pt-4 font-medium text-sm text-center lg:text-left lg:pl-20">
        <a
          className="pr-2 sm:pr-4"
          href="http://localhost:5173/"
          data-discover="true"
        >
          Home
        </a>
        <a href="#" className="px-2 sm:px-4 border-x border-white/30">
          Terms and Conditions
        </a>
        <a href="#" className="px-2 sm:px-4">
          Privacy Policy
        </a>
        <a href="#" className="px-2 sm:px-4 border-x border-white/30">
          Collection Statement
        </a>
        <a href="#" className="px-2 sm:px-4">
          Help
        </a>
        <a href="#" className="px-2 sm:px-4 border-x border-white/30">
          Manage Account
        </a>
      </nav>

      
      <div className="text-center text-sm mt-4 lg:text-left lg:pl-20">
        © 2025 DEMO Streaming. All Rights Reserved.
      </div>

      
      <div className="flex flex-col sm:flex-row justify-between items-center mt-4 px-6 gap-4 sm:gap-0 lg:text-left lg:pl-20 py-5">
        
        <div className="flex items-center gap-4 mb-4 sm:mb-0">
          <a
            href="https://www.facebook.com"
            target="_blank"
            rel="noopener noreferrer"
          >
            <img
              src="/social/facebook-white.svg"
              alt="Facebook"
              className="w-8 h-8"
            />
          </a>
          <a
            href="https://www.twitter.com"
            target="_blank"
            rel="noopener noreferrer"
          >
            <img
              src="/social/twitter-white.svg"
              alt="Twitter"
              className="w-8 h-8"
            />
          </a>
          <a
            href="https://www.instagram.com"
            target="_blank"
            rel="noopener noreferrer"
          >
            <img
              src="/social/instagram-white.svg"
              alt="Instagram"
              className="w-8 h-8"
            />
          </a>
        </div>

        
        <div className="flex items-center gap-4">
          <a href="#" target="_blank" rel="noopener noreferrer">
            <img
              src="/store/app-store.svg"
              alt="App Store"
              className="w-35 h-auto"
            />
          </a>
          <a href="#" target="_blank" rel="noopener noreferrer">
            <img
              src="/store/play-store.svg"
              alt="Google Play"
              className="w-35 h-auto"
            />
          </a>
          <a href="#" target="_blank" rel="noopener noreferrer">
            <img
              src="/store/windows-store.svg"
              alt="Microsoft Store"
              className="w-30 h-auto"
            />
          </a>
        </div>
      </div>
    </div>
  );
}
