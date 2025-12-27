import React, { useState } from 'react';
import { Plus, Search, Menu, Download, Share2, TrendingUp, TrendingDown, Star, ChevronDown, Filter, MoreVertical, Settings, Bell } from 'lucide-react';

const DashboardUI = () => {
  const [activeReport, setActiveReport] = useState('New report');
  const [timeframe, setTimeframe] = useState(true);

  return (
    <div className="flex h-screen bg-gray-100 overflow-hidden">
      {/* Sidebar */}
      <aside className="w-64 bg-white border-r border-gray-200 flex flex-col">
        {/* Logo */}
        <div className="p-4 border-b border-gray-200">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 bg-black rounded-full flex items-center justify-center">
              <span className="text-white font-bold text-xl">C</span>
            </div>
            <div className="flex items-center gap-2">
              <span className="font-semibold text-gray-900">Codename.com</span>
              <ChevronDown className="w-4 h-4 text-gray-500" />
            </div>
          </div>
        </div>

        {/* Navigation Icons */}
        <div className="p-3 border-b border-gray-200">
          <div className="flex flex-col gap-2">
            <button className="w-10 h-10 rounded-lg hover:bg-gray-100 flex items-center justify-center">
              <div className="w-5 h-5 bg-gray-300 rounded"></div>
            </button>
            <button className="w-10 h-10 rounded-lg bg-pink-500 flex items-center justify-center">
              <div className="w-5 h-5 bg-white rounded"></div>
            </button>
            <button className="w-10 h-10 rounded-lg hover:bg-gray-100 flex items-center justify-center">
              <div className="w-5 h-5 bg-gray-300 rounded"></div>
            </button>
            <button className="w-10 h-10 rounded-lg hover:bg-gray-100 flex items-center justify-center">
              <div className="w-5 h-5 bg-gray-300 rounded"></div>
            </button>
          </div>
        </div>

        {/* Menu Items */}
        <nav className="flex-1 overflow-y-auto p-3">
          <div className="space-y-1 text-sm">
            <div className="text-gray-500 px-3 py-2 flex items-center gap-2">
              <Star className="w-4 h-4" />
              <span>Starred</span>
            </div>
            <div className="text-gray-500 px-3 py-2 flex items-center gap-2">
              <div className="w-4 h-4"></div>
              <span>Recent</span>
            </div>
            <div className="font-medium text-gray-900 px-3 py-2">Sales list</div>
            <div className="text-gray-900 px-3 py-2">Goals</div>
            <div className="font-medium text-gray-900 px-3 py-2 flex items-center justify-between">
              <span>Dashboard</span>
              <Plus className="w-4 h-4" />
            </div>

            {/* Submenu */}
            <div className="ml-4 space-y-1">
              <div className="text-gray-900 px-3 py-2">Codename</div>
              <div className="px-3 py-2 flex items-center justify-between">
                <span className="text-gray-900">Shared with me</span>
                <ChevronDown className="w-4 h-4 text-gray-400" />
              </div>
              <div className="ml-4 space-y-1">
                <div className="text-gray-700 px-3 py-1.5">Cargo2go</div>
                <div className="text-gray-700 px-3 py-1.5 flex items-center justify-between">
                  <span>Cloudz3r</span>
                  <div className="w-5 h-5 bg-pink-500 rounded-full flex items-center justify-center">
                    <span className="text-white text-xs">2</span>
                  </div>
                </div>
                <div className="text-gray-700 px-3 py-1.5">Idioma</div>
                <div className="text-gray-700 px-3 py-1.5">Syllables</div>
                <div className="text-gray-700 px-3 py-1.5">x-Ob</div>
              </div>
            </div>

            <div className="font-medium text-gray-900 px-3 py-2 flex items-center justify-between mt-4">
              <span>Reports</span>
              <Plus className="w-4 h-4" />
            </div>
            <div className="ml-4 space-y-1">
              <div className="px-3 py-2 flex items-center justify-between">
                <span className="text-gray-900">Share with me</span>
                <ChevronDown className="w-4 h-4 text-gray-400" />
              </div>
              <div className="ml-4 space-y-1">
                <div className="text-gray-700 px-3 py-1.5">Deals by user</div>
                <div className="text-gray-700 px-3 py-1.5">Deal duration</div>
              </div>
              <div className="px-3 py-2 flex items-center justify-between">
                <span className="text-gray-900">My reports</span>
                <ChevronDown className="w-4 h-4 text-gray-400" />
              </div>
              <div className="ml-4 space-y-1">
                <div className="text-gray-700 px-3 py-1.5">Emails received</div>
                <div className="text-gray-700 px-3 py-1.5">Deal duration</div>
                <div className="text-pink-500 px-3 py-1.5 font-medium">New report</div>
                <div className="text-gray-700 px-3 py-1.5 flex items-center justify-between">
                  <span>Analytics</span>
                  <div className="w-5 h-5 bg-pink-500 rounded-full flex items-center justify-center">
                    <span className="text-white text-xs">2</span>
                  </div>
                </div>
              </div>
            </div>

            <div className="text-gray-500 px-3 py-2 flex items-center gap-2 mt-4">
              <div className="w-4 h-4"></div>
              <span>Manage folders</span>
            </div>
          </div>
        </nav>

        {/* Bottom Icons */}
        <div className="p-3 border-t border-gray-200 space-y-2">
          <button className="w-10 h-10 rounded-lg hover:bg-gray-100 flex items-center justify-center relative">
            <Bell className="w-5 h-5 text-gray-600" />
            <span className="absolute top-1 right-1 w-2 h-2 bg-pink-500 rounded-full"></span>
          </button>
          <button className="w-10 h-10 rounded-lg hover:bg-gray-100 flex items-center justify-center">
            <Settings className="w-5 h-5 text-gray-600" />
          </button>
        </div>
      </aside>

      {/* Main Content */}
      <main className="flex-1 overflow-auto">
        {/* Header */}
        <header className="bg-white border-b border-gray-200 px-6 py-4">
          <div className="flex items-center justify-between">
            <div className="flex-1 max-w-md">
              <div className="relative">
                <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 w-5 h-5 text-gray-400" />
                <input
                  type="text"
                  placeholder='Try searching "insights"'
                  className="w-full pl-10 pr-4 py-2 bg-gray-50 border border-gray-200 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-pink-500"
                />
              </div>
            </div>
            <div className="flex items-center gap-3">
              <button className="p-2 hover:bg-gray-100 rounded-lg">
                <Menu className="w-5 h-5 text-gray-600" />
              </button>
              <div className="w-10 h-10 rounded-full bg-gradient-to-br from-orange-400 to-pink-400"></div>
              <button className="w-10 h-10 bg-pink-500 rounded-full flex items-center justify-center hover:bg-pink-600">
                <Plus className="w-5 h-5 text-white" />
              </button>
            </div>
          </div>
        </header>

        {/* Content */}
        <div className="p-6">
          {/* Collaborators Bar */}
          <div className="flex items-center justify-between mb-6">
            <div className="flex items-center gap-3">
              <button className="w-10 h-10 border-2 border-dashed border-gray-300 rounded-full flex items-center justify-center hover:border-gray-400">
                <Plus className="w-4 h-4 text-gray-400" />
              </button>
              <div className="flex items-center -space-x-2">
                <div className="w-10 h-10 rounded-full border-2 border-white bg-orange-200"></div>
                <div className="w-10 h-10 rounded-full border-2 border-white bg-orange-300"></div>
                <div className="w-10 h-10 rounded-full border-2 border-white bg-blue-400"></div>
                <div className="w-10 h-10 rounded-full border-2 border-white bg-black flex items-center justify-center">
                  <span className="text-white font-bold text-sm">C</span>
                </div>
              </div>
            </div>
            <div className="flex items-center gap-2">
              <button className="p-2 hover:bg-gray-100 rounded-lg">
                <div className="w-5 h-5 bg-gray-300 rounded"></div>
              </button>
              <button className="p-2 hover:bg-gray-100 rounded-lg">
                <Download className="w-5 h-5 text-gray-600" />
              </button>
              <button className="p-2 hover:bg-gray-100 rounded-lg">
                <Share2 className="w-5 h-5 text-gray-600" />
              </button>
            </div>
          </div>

          {/* Title and Controls */}
          <div className="flex items-center justify-between mb-6">
            <h1 className="text-4xl font-bold text-gray-300">New report</h1>
            <div className="flex items-center gap-4">
              <div className="flex items-center gap-2">
                <span className="text-sm text-gray-600">Timeframe</span>
                <button
                  onClick={() => setTimeframe(!timeframe)}
                  className={`relative w-11 h-6 rounded-full transition-colors ${
                    timeframe ? 'bg-gray-900' : 'bg-gray-300'
                  }`}
                >
                  <span
                    className={`absolute top-1 left-1 w-4 h-4 bg-white rounded-full transition-transform ${
                      timeframe ? 'translate-x-5' : 'translate-x-0'
                    }`}
                  ></span>
                </button>
              </div>
              <button className="px-4 py-2 bg-white border border-gray-200 rounded-lg text-sm hover:bg-gray-50 flex items-center gap-2">
                Sep 1 - Nov 30, 2023
                <ChevronDown className="w-4 h-4" />
              </button>
            </div>
          </div>

          {/* Metrics Grid */}
          <div className="grid grid-cols-12 gap-4 mb-6">
            {/* Revenue Card */}
            <div className="col-span-4 bg-white rounded-xl p-6">
              <h3 className="text-sm font-medium text-gray-600 mb-2">Revenue</h3>
              <div className="flex items-baseline gap-2 mb-1">
                <span className="text-4xl font-bold text-gray-900">$528,976</span>
                <span className="text-2xl font-medium text-gray-300">.82</span>
                <span className="px-2 py-1 bg-pink-500 text-white text-xs rounded-full">+7.9%</span>
                <span className="px-2 py-1 bg-pink-500 text-white text-xs rounded-full">$27,335.09</span>
              </div>
              <div className="flex items-center gap-2 text-sm text-gray-500">
                <span>vs prev. $501,641.73</span>
                <span>Jun 1 - Aug 31, 2023</span>
                <ChevronDown className="w-4 h-4" />
              </div>
            </div>

            {/* Top Sales Card */}
            <div className="col-span-2 bg-white rounded-xl p-6">
              <h3 className="text-sm font-medium text-gray-600 mb-2">Top sales</h3>
              <div className="text-4xl font-bold text-gray-900 mb-2">72</div>
              <div className="flex items-center gap-2">
                <div className="w-6 h-6 rounded-full bg-blue-400"></div>
                <span className="text-sm text-gray-700">Mikasa</span>
                <ChevronDown className="w-4 h-4 text-gray-400 ml-auto" />
              </div>
            </div>

            {/* Best Deal Card */}
            <div className="col-span-3 bg-gray-900 rounded-xl p-6">
              <div className="flex items-center justify-between mb-2">
                <h3 className="text-sm font-medium text-gray-400">Best deal</h3>
                <Star className="w-4 h-4 text-gray-600" />
              </div>
              <div className="text-3xl font-bold text-white mb-1">$42,300</div>
              <div className="flex items-center justify-between">
                <span className="text-sm text-gray-400">Rolf Inc.</span>
                <div className="w-6 h-6 bg-white rounded-full"></div>
              </div>
            </div>

            {/* Deals, Value, Win Rate Cards */}
            <div className="col-span-1 bg-white rounded-xl p-4">
              <h3 className="text-xs font-medium text-gray-600 mb-2">Deals</h3>
              <div className="text-2xl font-bold text-gray-300 mb-1">268</div>
              <div className="flex items-center gap-1 text-xs text-gray-500">
                <TrendingDown className="w-3 h-3" />
                <span>5</span>
              </div>
            </div>
            <div className="col-span-1 bg-white rounded-xl p-4">
              <h3 className="text-xs font-medium text-gray-600 mb-2">Value</h3>
              <div className="text-2xl font-bold text-pink-500 mb-1">$28k</div>
              <div className="flex items-center gap-1 text-xs text-gray-500">
                <TrendingUp className="w-3 h-3" />
                <span>7.9%</span>
              </div>
            </div>
            <div className="col-span-1 bg-white rounded-xl p-4">
              <h3 className="text-xs font-medium text-gray-600 mb-2">Win rate</h3>
              <div className="text-2xl font-bold text-gray-300 mb-1">24%</div>
              <div className="flex items-center gap-1 text-xs text-gray-500">
                <TrendingUp className="w-3 h-3" />
                <span>1.2%</span>
              </div>
            </div>
          </div>

          {/* Team Performance Bar */}
          <div className="bg-white rounded-xl p-4 mb-6">
            <div className="flex items-center gap-6">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-full bg-gray-800"></div>
                <div>
                  <div className="text-lg font-bold text-gray-900">$209,633</div>
                  <div className="text-sm text-gray-500">39.63%</div>
                </div>
              </div>
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-full bg-blue-400"></div>
                <div>
                  <div className="text-lg font-bold text-gray-900">$156,841</div>
                  <div className="text-sm text-gray-500">29.65%</div>
                </div>
              </div>
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-full bg-orange-300"></div>
                <div>
                  <div className="text-lg font-bold text-gray-900">$117,115</div>
                  <div className="text-sm text-gray-500">22.14%</div>
                </div>
              </div>
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-full bg-gray-900"></div>
                <div>
                  <div className="text-lg font-bold text-gray-900">$45,386</div>
                  <div className="text-sm text-gray-500">8.58%</div>
                </div>
              </div>
              <button className="ml-auto px-6 py-2 bg-gray-900 text-white rounded-full text-sm font-medium hover:bg-gray-800">
                Details
              </button>
            </div>
          </div>

          {/* Bottom Grid */}
          <div className="grid grid-cols-12 gap-4">
            {/* Left Column - Platform Stats */}
            <div className="col-span-5 space-y-4">
              <div className="bg-white rounded-xl p-4">
                <div className="flex items-center justify-between mb-4">
                  <button className="p-2 hover:bg-gray-100 rounded-lg">
                    <div className="flex items-center gap-2">
                      <div className="w-5 h-5 bg-gray-300 rounded"></div>
                      <ChevronDown className="w-4 h-4" />
                    </div>
                  </button>
                  <button className="px-3 py-1.5 text-sm hover:bg-gray-100 rounded-lg flex items-center gap-2">
                    Filters
                    <Filter className="w-4 h-4" />
                  </button>
                </div>
                
                <div className="space-y-3">
                  <div className="flex items-center justify-between p-3 hover:bg-gray-50 rounded-lg">
                    <div className="flex items-center gap-3">
                      <div className="w-8 h-8 bg-pink-100 rounded-lg flex items-center justify-center">
                        <div className="w-4 h-4 bg-pink-500 rounded-full"></div>
                      </div>
                      <span className="text-sm text-gray-700">Dribbble</span>
                    </div>
                    <div className="flex items-center gap-4">
                      <span className="text-sm font-semibold">$227,459</span>
                      <span className="text-xs text-gray-500">43%</span>
                    </div>
                  </div>

                  <div className="flex items-center justify-between p-3 hover:bg-gray-50 rounded-lg">
                    <div className="flex items-center gap-3">
                      <div className="w-8 h-8 bg-pink-100 rounded-lg flex items-center justify-center">
                        <div className="w-4 h-4 bg-gradient-to-br from-purple-500 to-pink-500 rounded"></div>
                      </div>
                      <span className="text-sm text-gray-700">Instagram</span>
                    </div>
                    <div className="flex items-center gap-4">
                      <span className="text-sm font-semibold">$142,823</span>
                      <span className="text-xs text-gray-500">27%</span>
                    </div>
                  </div>

                  <div className="flex items-center justify-between p-3 hover:bg-gray-50 rounded-lg">
                    <div className="flex items-center gap-3">
                      <div className="w-8 h-8 bg-blue-100 rounded-lg flex items-center justify-center">
                        <div className="w-4 h-4 bg-blue-500 rounded"></div>
                      </div>
                      <span className="text-sm text-gray-700">Behance</span>
                    </div>
                    <div className="flex items-center gap-4">
                      <span className="text-sm font-semibold">$89,935</span>
                      <span className="text-xs text-gray-500">11%</span>
                    </div>
                  </div>

                  <div className="flex items-center justify-between p-3 hover:bg-gray-50 rounded-lg">
                    <div className="flex items-center gap-3">
                      <div className="w-8 h-8 bg-red-100 rounded-lg flex items-center justify-center">
                        <div className="w-4 h-4 bg-red-500 rounded"></div>
                      </div>
                      <span className="text-sm text-gray-700">Google</span>
                    </div>
                    <div className="flex items-center gap-4">
                      <span className="text-sm font-semibold">$37,028</span>
                      <span className="text-xs text-gray-500">7%</span>
                    </div>
                  </div>
                </div>
              </div>

              {/* Platform Value Card */}
              <div className="bg-white rounded-xl p-4">
                <div className="mb-4">
                  <div className="flex items-center gap-2 text-sm text-gray-600 mb-2">
                    <div className="w-5 h-5 bg-pink-100 rounded flex items-center justify-center">
                      <div className="w-3 h-3 bg-pink-500 rounded-full"></div>
                    </div>
                    <span>Platform value</span>
                    <span className="font-medium">Dribbble</span>
                    <ChevronDown className="w-4 h-4" />
                  </div>
                </div>

                <div className="bg-gradient-to-br from-pink-500 to-pink-600 rounded-xl p-6 text-white">
                  <div className="text-xs mb-2">Revenue</div>
                  <div className="text-3xl font-bold mb-4">$18,552</div>
                  
                  <div className="grid grid-cols-2 gap-4 text-sm">
                    <div>
                      <div className="text-pink-200 mb-1">Leads</div>
                      <div className="font-semibold">373 / 276</div>
                    </div>
                    <div>
                      <div className="text-pink-200 mb-1">Win/Lost</div>
                      <div className="font-semibold">16% 51/318</div>
                    </div>
                  </div>

                  <div className="absolute bottom-0 right-0 text-xs opacity-50 rotate-90 origin-bottom-right" style={{writingMode: 'vertical-rl'}}>
                    Average monthly
                  </div>
                </div>
              </div>
            </div>

            {/* Middle Column - Deal Amount Chart */}
            <div className="col-span-3 bg-white rounded-xl p-4">
              <div className="flex items-center justify-between mb-4">
                <button className="p-2 hover:bg-gray-100 rounded-lg">
                  <div className="flex items-center gap-2">
                    <div className="w-5 h-5 bg-gray-300 rounded"></div>
                    <ChevronDown className="w-4 h-4" />
                  </div>
                </button>
                <button className="px-3 py-1.5 text-sm hover:bg-gray-100 rounded-lg flex items-center gap-2">
                  Filters
                  <Filter className="w-4 h-4" />
                </button>
              </div>

              <div className="space-y-8">
                <div className="flex items-center justify-center gap-4">
                  <div className="w-12 h-12 bg-pink-100 rounded-lg flex items-center justify-center">
                    <div className="w-6 h-6 bg-pink-500 rounded-full"></div>
                  </div>
                  <div className="w-12 h-12 bg-blue-100 rounded-lg flex items-center justify-center">
                    <span className="text-lg font-bold">Be</span>
                  </div>
                  <div className="w-12 h-12 bg-gray-100 rounded-lg flex items-center justify-center">
                    <span className="text-lg font-bold text-red-500">G</span>
                  </div>
                  <div className="w-12 h-12 bg-pink-100 rounded-lg flex items-center justify-center">
                    <div className="w-6 h-6 bg-gradient-to-br from-purple-500 to-pink-500 rounded"></div>
                  </div>
                </div>

                <div className="relative h-48">
                  <div className="text-center mb-2">
                    <div className="text-xs text-gray-500 mb-1">Deals amount</div>
                    <div className="text-sm text-gray-600 flex items-center justify-center gap-1">
                      by referrer category
                      <ChevronDown className="w-4 h-4" />
                    </div>
                  </div>

                  <div className="flex items-end justify-center gap-3 h-32">
                    <div className="relative w-12 bg-gray-100 rounded-t" style={{height: '40%'}}>
                      <div className="absolute -top-6 left-1/2 -translate-x-1/2 px-2 py-1 bg-pink-500 text-white text-xs rounded-full whitespace-nowrap">
                        $8,901
                      </div>
                      <div className="absolute -bottom-8 left-1/2 -translate-x-1/2 flex -space-x-1">
                        <div className="w-4 h-4 rounded-full bg-gray-800 border border-white"></div>
                        <div className="w-4 h-4 rounded-full bg-blue-400 border border-white"></div>
                        <div className="w-4 h-4 rounded-full bg-orange-300 border border-white"></div>
                      </div>
                    </div>
                    <div className="relative w-12 bg-gray-100 rounded-t" style={{height: '60%'}}>
                      <div className="absolute -top-6 left-1/2 -translate-x-1/2 px-2 py-1 bg-pink-500 text-white text-xs rounded-full whitespace-nowrap">
                        $11,035
                      </div>
                      <div className="absolute -bottom-8 left-1/2 -translate-x-1/2 flex -space-x-1">
                        <div className="w-4 h-4 rounded-full bg-gray-800 border border-white"></div>
                        <div className="w-4 h-4 rounded-full bg-blue-400 border border-white"></div>
                        <div className="w-4 h-4 rounded-full bg-orange-300 border border-white"></div>
                      </div>
                    </div>
                    <div className="relative w-12 bg-gray-100 rounded-t" style={{height: '75%'}}>
                      <div className="absolute -top-6 left-1/2 -translate-x-1/2 px-2 py-1 bg-pink-500 text-white text-xs rounded-full whitespace-nowrap">
                        $9,288
                      </div>
                      <div className="absolute -bottom-8 left-1/2 -translate-x-1/2 flex -space-x-1">
                        <div className="w-4 h-4 rounded-full bg-gray-800 border border-white"></div>
                        <div className="w-4 h-4 rounded-full bg-blue-400 border border-white"></div>
                        <div className="w-4 h-4 rounded-full bg-orange-300 border border-white"></div>
                      </div>
                    </div>
                  </div>
                </div>

                <div className="flex items-center justify-center gap-2 pt-8">
                  <button className="px-4 py-2 bg-gray-900 text-white rounded-full text-xs font-medium">
                    Revenue
                  </button>
                  <button className="px-4 py-2 text-gray-600 rounded-full text-xs font-medium hover:bg-gray-100">
                    Leads
                  </button>
                  <button className="px-4 py-2 text-gray-600 rounded-full text-xs font-medium hover:bg-gray-100">
                    W/L
                  </button>
                </div>
              </div>
            </div>

            {/* Right Column - Team Performance Table */}
            <div className="col-span-4 bg-white rounded-xl p-4">
              <div className="mb-4">
                <div className="grid grid-cols-6 gap-2 text-xs text-gray-500 px-4 pb-2 border-b border-gray-200">
                  <div className="col-span-2">Sales</div>
                  <div>Revenue</div>
                  <div>Leads</div>
                  <div>KPI</div>
                  <div>W/L</div>
                </div>
              </div>

              <div className="space-y-3">
                {/* Armin A */}
                <div className="grid grid-cols-6 gap-2 items-center px-4 py-2 hover:bg-gray-50 rounded-lg">
                  <div className="col-span-2 flex items-center gap-2">
                    <div className="w-8 h-8 rounded-full bg-gray-800"></div>
                    <span className="text-sm font-medium">Armin A.</span>
                  </div>
                  <div className="text-sm font-semibold">$209,633</div>
                  <div className="flex items-center">
                    <span className="px-2 py-1 bg-gray-900 text-white text-xs rounded-full">41</span>
                    <span className="text-xs text-gray-500 ml-1">118</span>
                  </div>
                  <div className="text-sm">0.84</div>
                  <div className="flex items-center gap-1">
                    <span className="text-sm">31%</span>
                    <span className="px-1.5 py-0.5 bg-gray-900 text-white text-xs rounded-full">12</span>
                    <span className="text-xs text-gray-500">29</span>
                  </div>
                </div>

                {/* Mikasa A */}
                <div className="grid grid-cols-6 gap-2 items-center px-4 py-2 hover:bg-gray-50 rounded-lg">
                  <div className="col-span-2 flex items-center gap-2">
                    <div className="w-8 h-8 rounded-full bg-blue-400"></div>
                    <span className="text-sm font-medium">Mikasa A.</span>
                  </div>
                  <div className="text-sm font-semibold">$156,841</div>
                  <div className="flex items-center">
                    <span className="px-2 py-1 bg-gray-900 text-white text-xs rounded-full">54</span>
                    <span className="text-xs text-gray-500 ml-1">103</span>
                  </div>
                  <div className="text-sm">0.89</div>
                  <div className="flex items-center gap-1">
                    <span className="text-sm">39%</span>
                    <span className="px-1.5 py-0.5 bg-pink-500 text-white text-xs rounded-full">21</span>
                    <span className="text-xs text-gray-500">33</span>
                    <button className="w-5 h-5 bg-pink-500 rounded-full flex items-center justify-center ml-1">
                      <ChevronDown className="w-3 h-3 text-white" />
                    </button>
                  </div>
                </div>
              </div>

              {/* Badges */}
              <div className="flex items-center gap-2 mt-4 px-4">
                <span className="px-2 py-1 bg-yellow-100 text-yellow-800 text-xs rounded-full flex items-center gap-1">
                  Top sales 📊
                </span>
                <span className="px-2 py-1 bg-orange-100 text-orange-800 text-xs rounded-full flex items-center gap-1">
                  Sales streak 🔥
                </span>
                <span className="px-2 py-1 bg-yellow-100 text-yellow-800 text-xs rounded-full flex items-center gap-1">
                  Top review 👍
                </span>
              </div>

              {/* Work with platforms */}
              <div className="mt-6 px-4">
                <div className="flex items-center justify-between mb-3">
                  <span className="text-sm font-medium text-gray-700">Work with platforms</span>
                  <div className="flex items-center gap-2">
                    <span className="px-2 py-1 bg-pink-100 text-pink-600 text-xs rounded-full">-3</span>
                    <span className="px-2 py-1 bg-pink-500 text-white text-xs rounded-full">$156,841</span>
                  </div>
                </div>

                <div className="grid grid-cols-3 gap-3">
                  <div className="flex items-center gap-2 p-2 bg-gray-50 rounded-lg">
                    <div className="w-6 h-6 bg-pink-100 rounded flex items-center justify-center">
                      <div className="w-3 h-3 bg-pink-500 rounded-full"></div>
                    </div>
                    <div>
                      <div className="text-xs text-gray-500">Dribbble</div>
                    </div>
                  </div>
                  <div className="flex items-center gap-2 p-2 bg-gray-50 rounded-lg">
                    <div className="w-6 h-6 bg-pink-100 rounded flex items-center justify-center">
                      <div className="w-3 h-3 bg-gradient-to-br from-purple-500 to-pink-500 rounded"></div>
                    </div>
                    <div>
                      <div className="text-xs text-gray-500">Instagram</div>
                    </div>
                  </div>
                  <div className="flex items-center gap-2 p-2 bg-gray-50 rounded-lg">
                    <div className="w-6 h-6 bg-gray-100 rounded flex items-center justify-center">
                      <span className="text-xs font-bold text-red-500">G</span>
                    </div>
                    <div>
                      <div className="text-xs text-gray-500">Google</div>
                      <div className="text-xs font-medium">14.1% <span className="text-gray-400">$2,114</span></div>
                    </div>
                  </div>
                </div>

                <div className="mt-3 space-y-2">
                  <div className="flex items-center justify-between text-xs">
                    <div className="flex items-center gap-2">
                      <div className="w-4 h-4 bg-gray-900 rounded"></div>
                      <span className="text-gray-600">28.1%</span>
                      <span className="text-gray-400">$44,072</span>
                    </div>
                  </div>
                  <div className="flex items-center justify-between text-xs">
                    <div className="flex items-center gap-2">
                      <div className="w-4 h-4 bg-gray-900 rounded"></div>
                      <span className="text-gray-600">5.4%</span>
                      <span className="text-gray-400">$8,469</span>
                    </div>
                  </div>
                  <div className="flex items-center justify-between text-xs">
                    <div className="flex items-center gap-2">
                      <div className="w-4 h-4 bg-gray-100 rounded flex items-center justify-center">
                        <span className="text-[8px]">📦</span>
                      </div>
                      <span className="text-gray-600">Other</span>
                      <span className="text-gray-600">7.1%</span>
                      <span className="text-gray-400">$11,135</span>
                    </div>
                  </div>
                </div>

                {/* Large percentage */}
                <div className="mt-6">
                  <div className="flex items-baseline gap-2">
                    <span className="text-5xl font-bold text-gray-900">45.3%</span>
                    <span className="text-3xl font-light text-gray-300">$71,048</span>
                  </div>
                </div>

                {/* Sales dynamic chart */}
                <div className="mt-6">
                  <div className="flex items-center justify-between mb-3">
                    <span className="text-sm font-medium text-gray-700">Sales dynamic</span>
                    <button className="p-1 hover:bg-gray-100 rounded">
                      <div className="w-4 h-4 bg-gray-300 rounded"></div>
                    </button>
                  </div>
                  
                  <div className="relative h-24">
                    <svg className="w-full h-full" viewBox="0 0 400 100">
                      {/* Grid lines */}
                      <line x1="0" y1="20" x2="400" y2="20" stroke="#f3f4f6" strokeWidth="1" />
                      <line x1="0" y1="40" x2="400" y2="40" stroke="#f3f4f6" strokeWidth="1" />
                      <line x1="0" y1="60" x2="400" y2="60" stroke="#f3f4f6" strokeWidth="1" />
                      <line x1="0" y1="80" x2="400" y2="80" stroke="#f3f4f6" strokeWidth="1" />
                      
                      {/* Line chart */}
                      <polyline
                        points="0,70 50,60 100,65 150,50 200,45 250,55 300,40 350,35 400,30"
                        fill="none"
                        stroke="#ef4444"
                        strokeWidth="2"
                      />
                      
                      {/* Data points */}
                      <circle cx="150" cy="50" r="4" fill="#3b82f6" stroke="white" strokeWidth="2" />
                      <circle cx="250" cy="55" r="4" fill="#ef4444" stroke="white" strokeWidth="2" />
                      <circle cx="350" cy="35" r="4" fill="#10b981" stroke="white" strokeWidth="2" />
                    </svg>
                  </div>
                </div>

                {/* Eren Y */}
                <div className="grid grid-cols-6 gap-2 items-center px-4 py-2 hover:bg-gray-50 rounded-lg mt-4">
                  <div className="col-span-2 flex items-center gap-2">
                    <div className="w-8 h-8 rounded-full bg-orange-300"></div>
                    <span className="text-sm font-medium">Eren Y.</span>
                  </div>
                  <div className="text-sm font-semibold">$117,115</div>
                  <div className="flex items-center">
                    <span className="px-2 py-1 bg-gray-900 text-white text-xs rounded-full">22</span>
                    <span className="text-xs text-gray-500 ml-1">84</span>
                  </div>
                  <div className="text-sm">0.79</div>
                  <div className="flex items-center gap-1">
                    <span className="text-sm">32%</span>
                    <span className="px-1.5 py-0.5 bg-gray-900 text-white text-xs rounded-full">7</span>
                    <span className="text-xs text-gray-500">15</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
};

export default DashboardUI;