import { DashBoardSidebar } from "@/components/dashborad/DashboardSidebar";

const DashBoardLayout = ({ children }) => {
  return (
    <div className="flex min-h-screen">
      <DashBoardSidebar />
      <div className="flex-1">{children}</div>
    </div>
  );
};

export default DashBoardLayout;
