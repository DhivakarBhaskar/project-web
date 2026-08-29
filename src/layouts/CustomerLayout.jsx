import React from 'react';
import { Outlet } from 'react-router-dom';
import AnnouncementBar from '../components/customer/AnnouncementBar';
import CustomerNavbar from '../components/customer/Navbar';
import CustomerFooter from '../components/customer/Footer';

export default function CustomerLayout() {
  return (
    <div className="flex flex-col min-h-screen bg-[#F5F1E9] text-[#171513]">
      <AnnouncementBar />
      <CustomerNavbar />
      <main className="flex-1 max-w-[1440px] mx-auto px-6 py-6 w-full">
        <Outlet />
      </main>
      <CustomerFooter />
    </div>
  );
}
