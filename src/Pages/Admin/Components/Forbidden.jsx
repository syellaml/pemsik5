import { Link } from "react-router-dom";

import Card from "@/Pages/Admin/Components/Card";

const Forbidden = () => (
  <Card className="text-center">
    <p className="text-5xl font-bold text-red-500">403</p>
    <p className="mt-2 text-gray-700">Anda tidak memiliki akses ke halaman ini.</p>
    <Link to="/admin" className="inline-block mt-4 text-blue-600 hover:underline">
      Kembali
    </Link>
  </Card>
);

export default Forbidden;