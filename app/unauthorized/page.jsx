export default function UnauthorizedPage() {
  return (
    <div className="flex flex-col items-center justify-center min-h-screen bg-gray-100">
      <h1 className="text-4xl font-bold mb-4 text-red-600">Unauthorized Access</h1>
      <p className="text-lg text-gray-700">
        You do not have permission to view this page.
      </p>
    </div>
  );
}