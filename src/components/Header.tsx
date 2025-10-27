"use client";

import { Search, Menu, User, Globe } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";

export default function Header() {
  return (
    <header className="sticky top-0 z-50 w-full border-b bg-white shadow-sm">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex h-20 items-center justify-between">
          {/* Logo */}
          <div className="flex items-center">
            <h1 className="text-2xl font-bold text-primary">
              <span className="text-rose-500">Stay</span>Finder
            </h1>
          </div>

          {/* Search Bar - Desktop */}
          <div className="hidden md:flex items-center flex-1 max-w-2xl mx-8">
            <div className="relative w-full">
              <div className="flex items-center border rounded-full shadow-sm hover:shadow-md transition-shadow">
                <button className="px-6 py-3 text-sm font-semibold border-r hover:bg-gray-50 rounded-l-full">
                  Anywhere
                </button>
                <button className="px-6 py-3 text-sm font-semibold border-r hover:bg-gray-50">
                  Any week
                </button>
                <button className="px-6 py-3 text-sm text-gray-600 hover:bg-gray-50 flex-1 text-left">
                  Add guests
                </button>
                <button className="p-2 m-2 bg-rose-500 text-white rounded-full hover:bg-rose-600 transition-colors">
                  <Search className="h-4 w-4" />
                </button>
              </div>
            </div>
          </div>

          {/* Right Menu */}
          <div className="flex items-center gap-2">
            <Button variant="ghost" className="hidden lg:flex rounded-full font-semibold">
              Become a Host
            </Button>
            <Button variant="ghost" size="icon" className="rounded-full">
              <Globe className="h-5 w-5" />
            </Button>
            <Button variant="outline" className="flex items-center gap-2 rounded-full pl-3 pr-2 py-1 border-gray-300">
              <Menu className="h-4 w-4" />
              <div className="bg-gray-700 text-white rounded-full p-1.5">
                <User className="h-4 w-4" />
              </div>
            </Button>
          </div>
        </div>

        {/* Search Bar - Mobile */}
        <div className="md:hidden pb-4">
          <div className="relative">
            <Search className="absolute left-4 top-1/2 transform -translate-y-1/2 h-5 w-5 text-gray-400" />
            <Input
              placeholder="Where are you going?"
              className="pl-12 rounded-full border-gray-300 shadow-sm"
            />
          </div>
        </div>
      </div>
    </header>
  );
}
