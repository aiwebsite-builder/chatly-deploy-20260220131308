export default function App() {
  return (
    <div
      className="min-h-screen flex items-center justify-center p-4
                 bg-gradient-to-br from-gray-950 via-purple-950 to-indigo-950
                 text-white font-sans antialiased"
    >
      <div
        className="text-center bg-gray-800/60 backdrop-blur-sm p-8 md:p-12
                   rounded-xl shadow-2xl max-w-2xl
                   border border-gray-700"
      >
        <h1 className="text-4xl md:text-6xl font-extrabold mb-4
                       bg-clip-text text-transparent
                       bg-gradient-to-r from-purple-400 to-pink-600">
          Heyy Mici
        </h1>
        <p className="text-lg md:text-xl text-gray-200 leading-relaxed">
          This is a modern and clean webpage featuring a dynamic gradient background.
          Enjoy the smooth transitions and elegant design.
        </p>
        <p className="mt-6 text-sm text-gray-400">
          Built with React and Tailwind CSS.
        </p>
      </div>
    </div>
  );
}

