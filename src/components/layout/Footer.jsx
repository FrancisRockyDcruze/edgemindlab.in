export default function Footer() {
  return (
    <footer className="bg-gray-900 text-white py-4 mt-0">
      <div className="text-center">
        © {new Date().getFullYear()} Edge MindLab. All rights reserved.
      </div>
    </footer>
  );
}