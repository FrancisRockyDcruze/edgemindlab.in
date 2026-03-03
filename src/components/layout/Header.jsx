import { useState } from "react";

export default function Header({ setPage }) {
  const [open, setOpen] = useState(false);

  return (
    <header className="bg-white shadow-md relative z-50">
      <div className="container mx-auto px-6 py-4 flex justify-between items-center">

        {/* Logo */}
        <h1
          className="text-2xl font-bold text-green-600 cursor-pointer"
          onClick={() => setPage("home")}
        >
          Edge MindLab
        </h1>

        {/* Desktop Nav */}
        <nav className="hidden md:flex space-x-6">
          <button onClick={() => setPage("learn")} className="hover:text-green-600">Learn</button>
          <button onClick={() => setPage("notes")} className="hover:text-green-600">Notes</button>
          <button onClick={() => setPage("contact")} className="hover:text-green-600">Contact</button>
          <button onClick={() => setPage("login")} className="hover:text-green-600">Login</button>
          <button className="bg-green-600 text-white px-4 py-2 rounded">Signup</button>
        </nav>

        {/* Hamburger */}
        <div className="md:hidden">
          <button
            onClick={() => setOpen(true)}
            className="text-green-600 text-3xl"
          >
            ☰
          </button>
        </div>
      </div>

      {/* Overlay */}
      {open && (
        <div
          className="fixed inset-0 bg-black/40"
          onClick={() => setOpen(false)}
        ></div>
      )}

      {/* Side Drawer */}
      <div
        className={`fixed top-0 right-0 h-full w-64 bg-white shadow-lg transform transition-transform duration-300
        ${open ? "translate-x-0" : "translate-x-full"}`}
      >
        <div className="p-6 flex flex-col space-y-6">

          {/* Close Button */}
          <button
            className="self-end text-2xl"
            onClick={() => setOpen(false)}
          >
            ✕
          </button>

          <button onClick={() => { setPage("learn"); setOpen(false); }} className="hover:text-green-600 text-left">Learn</button>
          <button onClick={() => { setPage("notes"); setOpen(false); }} className="hover:text-green-600 text-left">Notes</button>
          <button onClick={() => { setPage("contact"); setOpen(false); }} className="hover:text-green-600 text-left">Contact</button>
          <button onClick={() => { setPage("login"); setOpen(false); }} className="hover:text-green-600 text-left">Login</button>
          <button className="bg-green-600 text-white px-4 py-2 rounded text-left">Signup</button>

        </div>
      </div>
    </header>
  );
}