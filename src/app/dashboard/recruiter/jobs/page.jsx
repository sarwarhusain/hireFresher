import Link from "next/link";
import { Button, Chip, Table } from "@heroui/react";
import { Eye, Pencil, TrashBin } from "@gravity-ui/icons";
import { getCompanyJobs } from "@/lib/api/jobs";
import { getLoggedInRecruiterCompany } from "@/lib/api/companies";

const RecruiterJobs = async () => {
  // const companyId = "company_123"; // TODO: Replace with logged-in company ID
  const company = await getLoggedInRecruiterCompany();
  const jobs = await getCompanyJobs(company._id) || [];

  return (
    <div className="space-y-6">
      {/* Header */}
      <div>
        <h2 className="text-3xl font-bold">Manage Jobs ({jobs.length})</h2>
        <p className="mt-1 text-default-500">
          View, edit, and manage all your job postings.
        </p>
      </div>

      {/* Table */}
      <Table>
        <Table.ResizableContainer>
          <Table.Content
            aria-label="Recruiter Jobs Table"
            className="min-w-[900px]"
          >
            <Table.Header>
              <Table.Column
                isRowHeader
                id="title"
                defaultWidth="2fr"
                minWidth={250}
              >
                Job Title
                <Table.ColumnResizer />
              </Table.Column>

              <Table.Column id="category" defaultWidth="1fr" minWidth={160}>
                Category
                <Table.ColumnResizer />
              </Table.Column>

              <Table.Column id="deadline" defaultWidth="1fr" minWidth={140}>
                Deadline
                <Table.ColumnResizer />
              </Table.Column>

              <Table.Column id="status" defaultWidth="1fr" minWidth={120}>
                Status
                <Table.ColumnResizer />
              </Table.Column>

              <Table.Column id="actions" defaultWidth="1fr" minWidth={180}>
                Actions
              </Table.Column>
            </Table.Header>

            <Table.Body>
              {jobs?.map((job) => (
                <Table.Row key={job._id}>
                  {/* Job Title */}
                  <Table.Cell>
                    <div>
                      <p className="font-semibold">{job.jobTitle}</p>
                      <p className="text-xs capitalize text-default-500">
                        {job.jobType}
                      </p>
                    </div>
                  </Table.Cell>

                  {/* Category */}
                  <Table.Cell className="capitalize">
                    {job.jobCategory}
                  </Table.Cell>

                  {/* Deadline */}
                  <Table.Cell>{job.deadline}</Table.Cell>

                  {/* Status */}
                  <Table.Cell>
                    <Chip
                      size="sm"
                      variant="soft"
                      color={
                        job.status === "active"
                          ? "success"
                          : job.status === "draft"
                            ? "warning"
                            : "danger"
                      }
                    >
                      {job.status}
                    </Chip>
                  </Table.Cell>

                  {/* Actions */}
                  <Table.Cell>
                    <div className="flex items-center gap-2">
                      {/* View */}
                      <Link href={`/jobs/${job._id}`}>
                        <Button isIconOnly size="sm" variant="light">
                          <Eye className="h-5 w-5" />
                        </Button>
                      </Link>

                      {/* Edit */}
                      <Link href={`/dashboard/recruiter/jobs/edit/${job._id}`}>
                        <Button
                          isIconOnly
                          size="sm"
                          variant="light"
                          color="primary"
                        >
                          <Pencil className="h-5 w-5" />
                        </Button>
                      </Link>

                      {/* Delete */}
                      <Button
                        isIconOnly
                        size="sm"
                        variant="light"
                        color="danger"
                        // onPress={() => handleDelete(job._id)}
                      >
                        <TrashBin className="h-5 w-5" />
                      </Button>
                    </div>
                  </Table.Cell>
                </Table.Row>
              ))}
            </Table.Body>
          </Table.Content>
        </Table.ResizableContainer>
      </Table>
    </div>
  );
};

export default RecruiterJobs;
