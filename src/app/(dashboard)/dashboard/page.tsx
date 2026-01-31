import { currentUser } from "@clerk/nextjs/server";
import { redirect } from "next/navigation";
import Link from "next/link";

export default async function DashboardPage() {
  const user = await currentUser();
  const userId = user?.id;
  
  if (!userId) {
    redirect("/sign-in");
  }

  return (
    <div>
      <h1 className="text-3xl font-bold mb-8">Dashboard</h1>
      
      <div className="grid md:grid-cols-2 gap-6">
        <Link
          href="/upload"
          className="bg-white border rounded-lg p-8 hover:shadow-md transition"
        >
          <div className="text-4xl mb-4">📤</div>
          <h2 className="text-xl font-bold mb-2">Upload Time Entries</h2>
          <p className="text-gray-600">Import your billing spreadsheet to Clio</p>
        </Link>
        
        <Link
          href="/history"
          className="bg-white border rounded-lg p-8 hover:shadow-md transition"
        >
          <div className="text-4xl mb-4">📊</div>
          <h2 className="text-xl font-bold mb-2">Import History</h2>
          <p className="text-gray-600">View past imports and results</p>
        </Link>
        
        <Link
          href="/settings"
          className="bg-white border rounded-lg p-8 hover:shadow-md transition"
        >
          <div className="text-4xl mb-4">⚙️</div>
          <h2 className="text-xl font-bold mb-2">Settings</h2>
          <p className="text-gray-600">Connect your Clio account</p>
        </Link>
        
        <div className="bg-blue-50 border border-blue-200 rounded-lg p-8">
          <div className="text-4xl mb-4">💡</div>
          <h2 className="text-xl font-bold mb-2">Quick Start</h2>
          <ol className="text-sm text-gray-700 space-y-1">
            <li>1. Connect Clio in Settings</li>
            <li>2. Download CSV template</li>
            <li>3. Upload your time entries</li>
          </ol>
        </div>
      </div>
    </div>
  );
}
