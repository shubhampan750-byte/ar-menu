import ModelViewer from "@/components/ModelViewer";

export default function Home() {
  return (
    <main className="min-h-screen bg-gray-50 p-6 font-sans pb-20">
      {/* Menu Header */}
      <header className="max-w-md mx-auto mb-10 mt-4 text-center">
        <h1 className="text-4xl font-extrabold text-gray-900 tracking-tight mb-2">
          Our Menu
        </h1>
        <p className="text-gray-500">Scan, view in 3D, and order.</p>
      </header>

      {/* Menu Item Card */}
      <div className="max-w-md mx-auto bg-white rounded-2xl shadow-sm border border-gray-100 overflow-hidden p-6 mb-8">
        
        {/* Item Details */}
        <div className="mb-6">
          <div className="flex justify-between items-start mb-2">
            <h2 className="text-2xl font-bold text-gray-800">Signature Burger</h2>
            <span className="text-xl font-bold text-green-600">$12.99</span>
          </div>
          <p className="text-gray-600 leading-relaxed text-sm">
            A juicy, fire-grilled beef patty topped with melted cheese, fresh lettuce, tomatoes, and our house-made secret sauce on a toasted brioche bun.
          </p>
        </div>

        {/* 3D AR Viewer Component */}
        {/* Notice how the filenames match your public/models folder exactly */}
        <ModelViewer
          src="/models/burger.glb"
          iosSrc="/models/burger_meshy.usdz"
          alt="A 3D model of our signature burger"
        />
      </div>
      
    </main>
  );
}