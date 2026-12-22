import { afterEach, expect, it } from "vitest";
import { cleanup, render, screen, within } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import YourPostsView from "@/app/dashboard/content/your-posts/YourPostsView";
import { mockDashboardRepository } from "@/lib/repositories/mock";
import { UserContentTab } from "./UserContentTab";

afterEach(cleanup);

it("keeps the town hall details and reminder when switching the user feed to grid view", async () => {
  const user = userEvent.setup();
  const details = await mockDashboardRepository.getUserDetails("rebecca-bashir");
  if (!details) throw new Error("Expected a user with uploaded posts");
  render(<UserContentTab userPosts={details.userPosts} author={{ name: details.user.name, title: details.user.role }} />);

  const title = "State Budget Q&A with Gov. Sanwo-Olu and DG Hamzat.";
  const post = within(screen.getByRole("heading", { name: title }).closest("article")!);
  expect(post.getByText("Town hall hosted by Jonathan Adebola")).toBeDefined();
  expect(post.getByText("15th May at 8:30pm")).toBeDefined();
  await user.click(post.getByRole("button", { name: "Remind me" }));
  await user.click(screen.getByRole("button", { name: "Grid view" }));
  expect(screen.getByRole("heading", { name: title })).toBeDefined();
  expect(screen.getByRole("button", { name: "Reminder set", pressed: true })).toBeDefined();
});

it("renders the publisher's supplied event details on Your Posts", async () => {
  const publisher = await mockDashboardRepository.getPublisher();
  const adminPosts = publisher.adminPosts.map((post) => post.event
    ? { ...post, event: { ...post.event, title: "Ward budget briefing", host: "Ward council", when: "Friday at noon" } }
    : post);
  render(<YourPostsView {...publisher} adminPosts={adminPosts} />);

  const post = within(screen.getByRole("heading", { name: "Ward budget briefing" }).closest("article")!);
  expect(post.getByText("Town hall hosted by Ward council")).toBeDefined();
  expect(post.getByText("Friday at noon")).toBeDefined();
  expect(post.getByRole("button", { name: "Remind me", pressed: false })).toBeDefined();
});
