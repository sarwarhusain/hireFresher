import { serverFetch } from "../core/server";
import { getUserSession } from "../core/session";

export const getRecruiterCompany = async (recruiterId) => {
  return serverFetch(`/api/my/companies?recruiterId=${recruiterId}`);
};

export const getLoggedInRecruiterCompany = async () => {
  const user = await getUserSession();

  if (!user) {
    return null;
  }
  return await getRecruiterCompany(user?.id);
};

// const baseUrl = process.env.NEXT_PUBLIC_BASE_URL;

// export const getRecruiterCompany = async (recruiterId) => {
//   const res = await fetch(
//     `${baseUrl}/api/jobs?companyId=${companyId}&status=${recruiterId}`,
//   ); //query parameter
//   return res.json();
// };
