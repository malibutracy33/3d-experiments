"use client";

export default function ShaderTwoPage() {
  return (
    <div className="p-8 text-white pointer-events-none">
      <div className="pointer-events-auto">
        <h1>Shader Two Demo</h1>
        <div className="relative z-10 w-full h-full flex items-center justify-center">
          <div className="bg-white/90 backdrop-blur-sm p-8 rounded-lg shadow-lg max-w-2xl text-gray-600">
            <h1>content</h1>
            <p>more content</p>
          </div>
        </div>
      </div>
    </div>
  );
}
