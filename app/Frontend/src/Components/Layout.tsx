import Navbar from "./Navbar";

export default function Layout({ children }: { children: React.ReactNode }) {
  return (
    <div>
      <Navbar />

      <main style={{ padding: "24px" }}>
        {children}
      </main>
    </div>
  );
}
