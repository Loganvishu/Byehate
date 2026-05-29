export default function Navbar() {
  return (
    <div className="flex justify-between items-center p-6">
      <img src="/logo.png" className="h-10" />
      <a href="https://wa.me/919766198531">
        <button className="bg-green-500 px-4 py-2 rounded">
          WhatsApp
        </button>
      </a>
    </div>
  );
}
