"use client";

import { Avatar, Chip, Table } from "@heroui/react";

const applications = [
  {
    id: 1,
    name: "Julianne Moore",
    avatar:
      "https://heroui-assets.nyc3.cdn.digitaloceanspaces.com/avatars/red.jpg",
    role: "Senior Product Designer",
    applied: "Oct 24, 2023",
    experience: "6 years",
    status: "Interviewing",
    color: "success",
  },
  {
    id: 2,
    name: "Robert Downey",
    avatar:
      "https://heroui-assets.nyc3.cdn.digitaloceanspaces.com/avatars/green.jpg",
    role: "Backend Engineer",
    applied: "Oct 23, 2023",
    experience: "4 years",
    status: "New",
    color: "default",
  },
  {
    id: 3,
    name: "Emma Stone",
    avatar:
      "https://heroui-assets.nyc3.cdn.digitaloceanspaces.com/avatars/blue.jpg",
    role: "Marketing Lead",
    applied: "Oct 22, 2023",
    experience: "8 years",
    status: "Reviewing",
    color: "warning",
  },
  {
    id: 4,
    name: "Chris Pratt",
    avatar:
      "https://heroui-assets.nyc3.cdn.digitaloceanspaces.com/avatars/purple.jpg",
    role: "Product Manager",
    applied: "Oct 21, 2023",
    experience: "5 years",
    status: "Rejected",
    color: "danger",
  },
];

export function DashboardTable() {
  return (
    <section className="mt-8 rounded-3xl border border-default-200 bg-content1 p-6 shadow-sm">
      {/* Header */}
      <div className="mb-6 flex items-center justify-between">
        <h2 className="text-3xl font-bold text-foreground">
          Recent Applications
        </h2>

        <button className="text-sm font-medium text-primary hover:underline">
          View all
        </button>
      </div>

      <Table className="rounded-2xl">
        <Table.ScrollContainer>
          <Table.Content
            aria-label="Recent Applications"
            className="min-w-[900px]"
          >
            <Table.Header>
              <Table.Column className="bg-transparent text-default-500 text-sm font-semibold">
                Candidate Name
              </Table.Column>

              <Table.Column className="bg-transparent text-default-500 text-sm font-semibold">
                Role
              </Table.Column>

              <Table.Column className="bg-transparent text-default-500 text-sm font-semibold">
                Date Applied
              </Table.Column>

              <Table.Column className="bg-transparent text-default-500 text-sm font-semibold">
                Experience
              </Table.Column>

              <Table.Column className="bg-transparent text-default-500 text-sm font-semibold">
                Status
              </Table.Column>
            </Table.Header>

            <Table.Body>
              {applications.map((item) => (
                <Table.Row key={item.id}>
                  <Table.Cell>
                    <div className="flex items-center gap-4 py-2">
                      <Avatar
                        size="lg"
                        src={item.avatar}
                        className="h-12 w-12"
                      />

                      <span className="font-semibold text-foreground">
                        {item.name}
                      </span>
                    </div>
                  </Table.Cell>

                  <Table.Cell>
                    <span className="text-default-500">
                      {item.role}
                    </span>
                  </Table.Cell>

                  <Table.Cell>
                    <span className="text-default-500">
                      {item.applied}
                    </span>
                  </Table.Cell>

                  <Table.Cell>
                    <span className="text-default-500">
                      {item.experience}
                    </span>
                  </Table.Cell>

                  <Table.Cell>
                    <Chip
                      color={item.color}
                      variant="soft"
                      radius="full"
                      className="font-medium"
                    >
                      {item.status}
                    </Chip>
                  </Table.Cell>
                </Table.Row>
              ))}
            </Table.Body>
          </Table.Content>
        </Table.ScrollContainer>
      </Table>
    </section>
  );
}