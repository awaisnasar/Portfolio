"use client";
import { Provider } from "react-redux";
import { store } from "./store/store";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import Header from "./components/Header";
import Sidebar from "./components/Sidebar";
import Footer from "./components/Footer";


const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export default function RootLayout({ children }) {
  return (
    <html className="scroll-smooth">
      <body>
        <Provider store={store}>
          <Header />
          <Sidebar />
          {children}
          <Footer />
        </Provider>
      </body>
    </html>
  );
}