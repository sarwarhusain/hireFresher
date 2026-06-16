"use client";
import DashboardStat from "@/components/dashborad/DashboardState";
import { DashboardTable } from "@/components/dashborad/DashboardTable";
import { useSession } from "@/lib/auth-client";
import { Briefcase, Circle, Persons, Thunderbolt } from "@gravity-ui/icons";

const RecruiterHome = () => {
  const { data: session, isPending } = useSession();
  // console.log(session);

  if (isPending) {
    return <div>Loading.....</div>;
  }
  const user = session?.user;
  // console.log(user);
  const recruiters = [
    {
      id: 1,
      icon: <Thunderbolt className="h-5 w-5" />,
      value: "50",
      label: "Active Jobs",
    },
    {
      id: 2,
      icon: <Circle className="h-5 w-5" />,
      value: "12",
      label: "Jobs Closed",
    },
    {
      id: 3,
      icon: <Briefcase className="h-5 w-5" />,
      value: "19",
      label: "Total Job Posts",
    },
    {
      id: 4,
      icon: <Persons className="h-5 w-5" />,
      value: "97",
      label: "Total Applicants",
    },
  ];

 

  return (
    <div>
      <h2 className="font-bold text-2xl">Welcome Back {user.name}</h2>
      <DashboardStat stateData={recruiters} />
      <DashboardTable  />
    </div>
  );
};

export default RecruiterHome;
