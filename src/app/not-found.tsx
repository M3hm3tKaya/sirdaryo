import Link from "next/link";

export default function NotFound() {
  return (
    <html lang="tr">
      <body className="bg-[#0a0a12] text-white font-sans antialiased">
        <div className="min-h-screen flex items-center justify-center px-4">
          <div className="text-center">
            <h1 className="text-6xl font-extrabold text-[#449bff] mb-4">404</h1>
            <p className="text-xl text-gray-400 mb-8">
              Sayfa Bulunamadı / Page Not Found
            </p>
            <Link
              href="/"
              className="inline-flex items-center px-6 py-3 bg-[#449bff] text-white font-semibold rounded-lg hover:bg-[#6db3ff] transition-colors"
            >
              Ana Sayfa / Home
            </Link>
          </div>
        </div>
      </body>
    </html>
  );
}
