import { fetchAuthSession } from "aws-amplify/auth";
import { useEffect, useState } from "react";

export default function Dashboard() {
  const [data, setData] = useState<any>(null);
  const [loading, setLoading] = useState(true);

  async function getdata() {
    try {
      const session = await fetchAuthSession();
      const token = session.tokens?.idToken?.toString();

      if (!token) {
        console.error("No token found");
        return;
      }

      const res = await fetch(
        "https://qtfe0trguf.execute-api.us-east-1.amazonaws.com/prod/getdata",
        {
          method: "POST",
          headers: {
            Authorization: `Bearer ${token}`,
            "Content-Type": "application/json",
          },
        }
      );

      const result = await res.json();
      setData(result);
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    getdata();
  }, []);

  if (loading) {
    return (
      <div className="flex items-center justify-center h-screen text-gray-500">
        Loading dashboard...
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50 p-6">
      <h1 className="text-3xl font-bold mb-8 text-gray-800">
        📊 Upload Dashboard
      </h1>


      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
        <StatCard
          title="Total Storage Used"
          value={`${(data.stoarge / 1024 / 1024).toFixed(2)} MB`}
        />
        <StatCard
          title="Total Files"
          value={data.sucesscount}
        />
        <StatCard
          title="Successful Uploads"
          value={data.sucesscount}
          color="text-green-600"
        />
        <StatCard
          title="Failed Uploads"
          value={data.failedcount}
          color="text-red-600"
        />
        <StatCard
          title="Average Upload Time"
          value={`${data.avergatime.toFixed(2)} sec`}
        />
      </div>
    </div>
  );
}


function StatCard({
  title,
  value,
  color = "text-gray-800",
}: {
  title: string;
  value: string | number;
  color?: string;
}) {
  return (
    <div className="bg-white rounded-xl shadow-md p-6 hover:shadow-lg transition">
      <p className="text-sm text-gray-500 mb-2">{title}</p>
      <p className={`text-2xl font-semibold ${color}`}>{value}</p>
    </div>
  );
}
