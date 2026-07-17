import React from "react";
import Header from "../components/(app)/Header";
import Footer from "../components/(app)/Footer";

export default function MainLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <>
      <Header />
      <div className="min-h-screen lg:pt-44 pt-10 lg:px-20">{children}</div>
      <Footer />
    </>
  );
}
