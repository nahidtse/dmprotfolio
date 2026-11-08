export default function DashboardLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <div className="container-fluid">
      <div className="row">

        <aside className="col-md-3 bg-dark text-white p-4">
          Dashboard Sidebar
        </aside>

        <main className="col-md-9 p-4">
          {children}
        </main>

      </div>
    </div>
  );
}