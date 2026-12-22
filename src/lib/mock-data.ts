import "server-only";
import type {
  Role,
  RoleApplication,
  UserProfile,
  TeamMember,
  BillingRow,
  ReviewStatus,
  ReviewPriority,
  UserStatus,
  AdminUser,
  BillingRecord,
  UserPost,
  TownHallEvent,
  ContentAnalytics,
  ContentItem,
  AdminOwnPost,
  Politician,
  Conversation,
  ReportStat,
  HelpCategory,
  RequestStatus,
  VerificationRequest,
  AccreditationStatus,
  CampaignStatus,
} from "./repositories/models";

export const stats = [
  { label: "Total Users", value: "142,891", change: "+12.5%", up: true, icon: "users" },
  { label: "Total Submitted Chronicles", value: "8,247", change: "+15.3%", up: true, icon: "file" },
  { label: "Verification Requests", value: "324", change: "+8.2%", up: true, icon: "check" },
  { label: "Campaign ROI", value: "33.4M", change: "-2.1%", up: false, icon: "chart" },
] as const;
export const userGrowth = [
  { month: "Jan", users: 82000 },
  { month: "Feb", users: 86000 },
  { month: "Mar", users: 84500 },
  { month: "Apr", users: 90000 },
  { month: "May", users: 93500 },
  { month: "Jun", users: 91000 },
  { month: "Jul", users: 97000 },
  { month: "Aug", users: 101500 },
  { month: "Sep", users: 99000 },
  { month: "Oct", users: 106000 },
  { month: "Nov", users: 112500 },
  { month: "Dec", users: 121000 },
];
export const contentDistribution = [
  { category: "Health", count: 1500 },
  { category: "Education", count: 1900 },
  { category: "Infrastructure", count: 1000 },
  { category: "Security", count: 1600 },
  { category: "Economy", count: 1450 },
  { category: "Environment", count: 1800 },
  { category: "Social", count: 1400 },
];

export const awaitingReview = [
  {
    id: "C-1923",
    author: "user_2847",
    type: "Post",
    reason: "Hate Speech",
    status: "Escalated" as ReviewStatus,
    priority: "High" as ReviewPriority,
    timestamp: "2025-06-13 11:25",
  },
  {
    id: "P-812",
    author: "AdCorp_Nigeria",
    type: "Petition",
    reason: "Manual Verification Required",
    status: "Under review" as ReviewStatus,
    priority: "Low" as ReviewPriority,
    timestamp: "2025-06-13 10:56",
  },
  {
    id: "A-3721",
    author: "activist_lagos",
    type: "Advert",
    reason: "Misinformation",
    status: "Pending" as ReviewStatus,
    priority: "Medium" as ReviewPriority,
    timestamp: "2025-06-13 09:10",
  },
];

export const applicationStatement = `My fellow citizens of Tikistan, I stand before you today, not merely as a candidate for governorship, but as a fellow Nigerian, deeply invested in the prosperity and well-being of our beloved state. I have witnessed firsthand the challenges that plague our communities: the crippling poverty, the decaying infrastructure, the insecurity that casts a long shadow over our lives, and the pervasive lack of opportunity that stifles the potential of our youth. I understand your frustrations, your anxieties, and your yearning for a better future.

My intent is clear: to usher in a new dawn for Tikistan, a dawn characterized by transparency, accountability, and a relentless pursuit of progress for all. I am not driven by personal ambition, but by a profound sense of duty to serve the people who have shaped me, the people who deserve a government that truly represents their interests.

Our state is endowed with immense potential, yet this potential remains largely untapped. We possess fertile lands, abundant natural resources, and a vibrant, resilient population. But we have been held back by systemic failures, by corruption that siphons away our resources, and by a lack of strategic vision that has left us trailing behind.

My administration will be guided by the following principles:

1. Economic Revitalization: We will prioritize the creation of sustainable jobs through strategic investments in agriculture, manufacturing, and technology. We will empower our local entrepreneurs by providing access to capital, training, and mentorship. We will diversify our economy, moving away from over-reliance on volatile sectors, and fostering innovation to create new avenues for growth. We will invest in infrastructure, including roads, power, and water, to create a conducive environment for businesses to thrive.

2. Security and Peace: The security of our citizens is paramount. We will work tirelessly to restore peace and stability to our communities. We will strengthen our security agencies, equip them with the necessary resources, and foster collaboration between them and local communities. We will address the root causes of insecurity, including poverty, inequality, and lack of opportunity. We will promote dialogue and reconciliation to heal the wounds of division and build a more harmonious society.

3. Education and Healthcare: We will invest in quality education at all levels, ensuring that our children have the skills and knowledge they need to succeed in the 21st century. We will revitalize our healthcare system, making it accessible and affordable for all. We will prioritize preventive care and invest in the training of healthcare professionals. We will ensure that our hospitals are equipped with the necessary facilities and medications to provide quality care.

4. Good Governance and Transparency: We will run a government that is transparent, accountable, and responsive to the needs of the people. We will fight corruption at all levels, ensuring that public resources are used for the benefit of all citizens. We will promote participatory governance, engaging with communities and civil society organizations to ensure that their voices are heard.

5. Youth Empowerment: Our youth are the future of our state. We will invest in their education, skills training, and entrepreneurship. We will create opportunities for them to participate in the political process and contribute to the development of our state. We will provide them with platforms to express their creativity and innovation.

I am not offering empty promises. I am offering a commitment, a commitment to work tirelessly, with integrity and dedication, to build a Tikistan where everyone has the opportunity to thrive. I understand the challenges ahead, but I am confident that together, we can overcome`;

export const billingRecords: BillingRecord[] = [
  { id: "AD20492", contentType: "Text & Image", duration: "5 days", amount: "₦7,000", reviewStatus: "Rejected", paymentStatus: "Refunded", date: "Dec 1, 2025" },
  { id: "AD20492", contentType: "Image-only", duration: "7 days", amount: "₦15,000", reviewStatus: "Pending", paymentStatus: "Paid", date: "Nov 1, 2025" },
  { id: "AD20485", contentType: "Text-only", duration: "3 days", amount: "₦3,000", reviewStatus: "Approved", paymentStatus: "Paid", date: "Oct 1, 2025" },
];

export const users: AdminUser[] = [
  { id: "rebecca-bashir", name: "Rebecca Bashir", email: "beccahye@icloud.com", phone: "+234 812 004 5477", role: "Citizen", status: "Active" as UserStatus, lastLogin: "Dec 1, 2024, 9:30", avatar: "/images/avatar-rebecca.png", partyMember: "APC member", pendingApplication: { requestedRole: "Elected Rep", submitted: "May 17th, 2025", party: "APC", position: "Local Council Representative", electionYear: "2023" } as RoleApplication, profile: { dateOfBirth: "April 16, 1999", country: "Nigeria", nationality: "Nigerian", state: "Lagos", ward: "Makoko", accountType: "Citizen", partyAffiliation: "Labour Party", dateJoined: "June 24, 2023", joinedAs: "Member" } as UserProfile },
  { id: "lydia-durojaiye", name: "Lydia Durojaiye", email: "phoenixbaker@outlook.com", phone: "+234 909 078 2553", role: "Elected Rep", status: "Suspended" as UserStatus, lastLogin: "Nov 1, 2025, 9:30", profile: { dateOfBirth: "August 2, 1985", country: "Nigeria", nationality: "Nigerian", state: "Oyo", ward: "Ibadan North", accountType: "Elected Rep", partyAffiliation: "APC", dateJoined: "March 12, 2022", joinedAs: "Representative" } as UserProfile },
  { id: "candice-woo", name: "Candice Woo", email: "candicr@aol.com", phone: "+234 915 899 2253", role: "Appointed Rep", status: "Active" as UserStatus, lastLogin: "Oct 1, 2025, 9:30", profile: { dateOfBirth: "January 30, 1990", country: "Nigeria", nationality: "Nigerian", state: "Abuja FCT", ward: "Garki", accountType: "Appointed Rep", partyAffiliation: "PDP", dateJoined: "May 5, 2023", joinedAs: "Representative" } as UserProfile },
  { id: "susan-adeleke", name: "Susan Adeleke", email: "suan@gmail.com", phone: "+234 814 008 9294", role: "Citizen", status: "Suspended" as UserStatus, lastLogin: "Jul 1, 2025, 9:30", profile: { dateOfBirth: "October 11, 1995", country: "Nigeria", nationality: "Nigerian", state: "Ogun", ward: "Abeokuta South", accountType: "Citizen", partyAffiliation: "None", dateJoined: "August 19, 2023", joinedAs: "Member" } as UserProfile },
  { id: "david-olowookere", name: "David Olowookere", email: "davido@hotmail.com", phone: "+234 904 899 1379", role: "Page Admin", status: "Suspended" as UserStatus, lastLogin: "Jun 1, 2025, 9:30", profile: { dateOfBirth: "June 7, 1988", country: "Nigeria", nationality: "Nigerian", state: "Kwara", ward: "Ilorin West", accountType: "Page Admin", partyAffiliation: "None", dateJoined: "February 2, 2024", joinedAs: "Admin" } as UserProfile },
  { id: "toyin-oyidamola", name: "Toyin Oyidamola", email: "toyintomato@hotmail.com", phone: "+234 904 899 1379", role: "Page", status: "Suspended" as UserStatus, lastLogin: "Jun 1, 2025, 9:30", profile: { dateOfBirth: "December 25, 1992", country: "Nigeria", nationality: "Nigerian", state: "Osun", ward: "Osogbo", accountType: "Page", partyAffiliation: "None", dateJoined: "July 30, 2024", joinedAs: "Page" } as UserProfile },
  { id: "mary-obubra", name: "Mary Obubra", email: "matuyui@hotmail.com", phone: "+234 904 899 1379", role: "Page Admin", status: "Active" as UserStatus, lastLogin: "Jun 1, 2025, 9:30", profile: { dateOfBirth: "March 3, 1993", country: "Nigeria", nationality: "Nigerian", state: "Cross River", ward: "Obubra", accountType: "Page Admin", partyAffiliation: "None", dateJoined: "September 14, 2023", joinedAs: "Admin" } as UserProfile },
  { id: "ugochi-dochie", name: "Ugochi Dochie", email: "ugoo@hotmail.com", phone: "+234 904 899 1379", role: "Page Admin", status: "Suspended" as UserStatus, lastLogin: "Jun 1, 2025, 9:30", profile: { dateOfBirth: "May 20, 1991", country: "Nigeria", nationality: "Nigerian", state: "Enugu", ward: "Nsukka", accountType: "Page Admin", partyAffiliation: "None", dateJoined: "November 8, 2023", joinedAs: "Admin" } as UserProfile },
  { id: "adaeze-adcorp", name: "Adaeze Nwachukwu", email: "adaeze@adcorp.ng", phone: "+234 802 334 7810", role: "Advertiser", status: "Active" as UserStatus, lastLogin: "Jun 10, 2025, 8:15", profile: { dateOfBirth: "February 14, 1987", country: "Nigeria", nationality: "Nigerian", state: "Lagos", ward: "Victoria Island", accountType: "Advertiser", partyAffiliation: "None", dateJoined: "January 10, 2024", joinedAs: "Advertiser" } as UserProfile },
];

const stateBudgetTownHall: TownHallEvent = {
  kind: "event",
  title: "State Budget Q&A with Gov. Sanwo-Olu and DG Hamzat.",
  host: "Jonathan Adebola",
  when: "15th May at 8:30pm",
};

export const userPosts: UserPost[] = [
  {
    id: "post-1",
    moderation: "Flagged",
    postedAgo: "2h",
    text: "Secure and transparent Web3 voting built for the integrity of your DAO, corporate governance, and member-based organization.",
    likes: 247,
    comments: 247,
    shares: 18,
  },
  {
    id: "post-2",
    moderation: null,
    postedAgo: "2h",
    text: "I need this petition to get to the highest of levels.",
    likes: 247,
    comments: 247,
    shares: 18,
    embed: stateBudgetTownHall,
  },
  {
    id: "post-3",
    moderation: "Taken down",
    postedAgo: "2h",
    text: "At the office today! \u{1F44D}✨",
    likes: 247,
    comments: 247,
    shares: 18,
    embed: { kind: "gallery", imageCount: 4 },
  },
  {
    id: "post-4",
    moderation: "Appealed",
    postedAgo: "2h",
    text: "I need this petition to get to the highest of levels.",
    likes: 247,
    comments: 247,
    shares: 18,
    embed: {
      kind: "petition",
      title: "Increase of minimum wage for Civil Servants and Nigerians",
      description:
        "The current state of the economy is becoming unbearable for the average citizen, while they suffer, politicians take what's theirs. This is a petition to increase minimum wage as we see that you're really...",
      signatures: "8,960",
    },
  },
  {
    id: "post-5",
    moderation: null,
    postedAgo: "2h",
    text: "I need this petition to get to the highest of levels.",
    likes: 247,
    comments: 247,
    shares: 18,
  },
];
export const userAnalytics = {
  stats: [
    { label: "Last Active", value: "2 hours ago" },
    { label: "Total Sessions", value: "47" },
    { label: "Daily Active Time", value: "3.2 hrs" },
    { label: "Days Active", value: "23/30" },
    { label: "Total Posts Made", value: "23" },
    { label: "Total Interactions", value: "1,247" },
    { label: "Engagement Rate", value: "54.2%" },
    { label: "Issues Addressed", value: "247" },
  ],
  dailyActivity: [
    { day: "Mon", hours: 12 },
    { day: "Tue", hours: 18 },
    { day: "Wed", hours: 7 },
    { day: "Thu", hours: 13 },
    { day: "Fri", hours: 7 },
    { day: "Sat", hours: 17 },
    { day: "Sun", hours: 12 },
  ],
  governance: [
    { label: "Polls Taken", value: 34 },
    { label: "Petitions Signed", value: 28 },
    { label: "Townhalls Joined", value: 12 },
  ],
  topContent: {
    format: "Text-only",
    interactions: 89,
    text: "Secure and transparent Web3 voting built for the integrity of your DAO, corporate governance, and member-based organization.",
  },
  security: {
    successfulLogins: 47,
    failedAttempts: 2,
    lastLogin: "2 hours ago",
  },
};

const sharedAnalytics: ContentAnalytics = {
  likes: "723,451",
  reposts: "124,986",
  comments: "89,045",
  shares: "723,451",
  detailsExpanded: "2,614,923",
  signatures: "429,451",
};

const democracyBody =
  "Democracy is said to be 'a government of the people, by the people, and for the people,' yet none of these three measures exist in our democracy today. Rules, regulations and requirements to participate in elections or be elected for are not followed, consequently, individuals who are to be disqualified ab-initio are now holding public offices.";

export const contentItems: ContentItem[] = [
  {
    id: "PT-1001",
    kind: "petition",
    title: "Youth Petition for Credible Electoral Process",
    description:
      "This petition is directed to INEC imploring them to double down on efforts against electoral malpractices involving...",
    body: "This petition is directed to INEC imploring them to double down on efforts against electoral malpractices involving vote buying, ballot snatching, and result manipulation across polling units nationwide.",
    author: "Jon Snow",
    type: "Petition",
    metricLabel: "Signatures",
    metricValue: "429,451",
    status: "Active",
    date: "Thu 24 Jun, 2025 10:30 am",
    submittedOn: "Thu 04 Jun, 2020 07:00 am",
    hasCover: true,
    analytics: sharedAnalytics,
    reports: [],
    keywords: "nigeria election democracy content petition",
  },
  {
    id: "PO-2043",
    kind: "text",
    title: "Democracy is said to be a government of the people",
    description:
      "Democracy is said to be 'a government of the people, by the people, and for the people,' yet none of these three measures exist...",
    body: democracyBody,
    author: "Jon Snow",
    type: "Post",
    metricLabel: "Comments",
    metricValue: "89,045",
    status: "Active",
    date: "Wed 18 Jun, 2025 09:12 am",
    submittedOn: "Thu 04 Jun, 2020 07:00 am",
    analytics: sharedAnalytics,
    reports: [],
    keywords: "nigeria democracy election content post",
  },
  {
    id: "PO-2044",
    kind: "media",
    title: "Democracy and the state of our institutions",
    description:
      "Democracy is said to be 'a government of the people, by the people, and for the people,' yet none of these three measures exist...",
    body: democracyBody,
    author: "Jon Snow",
    type: "Post",
    metricLabel: "Comments",
    metricValue: "89,045",
    status: "Under review",
    date: "Mon 16 Jun, 2025 02:40 pm",
    submittedOn: "Thu 04 Jun, 2020 07:00 am",
    images: 4,
    analytics: sharedAnalytics,
    reports: [
      { reporter: "Samuel Oluwasegun", reason: "hate speech", date: "16/6/2025" },
      { reporter: "Tobi Simakan", reason: "hate speech", date: "15/6/2025" },
    ],
    keywords: "nigeria democracy content post media",
  },
  {
    id: "PL-3120",
    kind: "poll",
    title: "Most capable candidate to guide Nigeria",
    description:
      "In your opinion, who do you think is the most capable candidate to guide Nigeria to a better tomorrow?",
    body: "In your opinion, who do you think is the most capable candidate to guide Nigeria to a better tomorrow?",
    author: "Jon Snow",
    type: "Poll",
    metricLabel: "Total votes",
    metricValue: "6,215,603",
    status: "Active",
    date: "Sun 15 Jun, 2025 11:05 am",
    submittedOn: "Thu 04 Jun, 2020 07:00 am",
    pollOptions: [
      { label: "Peter Obi", pct: 90, votes: "5,594,043" },
      { label: "Bola Ahmed Tinubu", pct: 5, votes: "310,780" },
      { label: "Other", pct: 5, votes: "310,780" },
    ],
    pollTotalVotes: "6,215,603",
    analytics: sharedAnalytics,
    reports: [],
    keywords: "nigeria election poll candidate content",
  },
  {
    id: "PT-1002",
    kind: "petition",
    title: "Petition for Improved Rural Healthcare Access",
    description:
      "A call to expand primary healthcare centres and staffing across underserved local government areas...",
    body: "A call to expand primary healthcare centres and staffing across underserved local government areas so that every citizen can access quality care within reach.",
    author: "Ada Obi",
    type: "Petition",
    metricLabel: "Signatures",
    metricValue: "112,004",
    status: "Under review",
    date: "Fri 13 Jun, 2025 08:00 am",
    submittedOn: "Mon 01 Jun, 2020 09:00 am",
    hasCover: true,
    analytics: sharedAnalytics,
    reports: [],
    keywords: "nigeria healthcare content petition",
  },
];

export const adminPosts: AdminOwnPost[] = [
  {
    id: "gp-1",
    kind: "post",
    postedAgo: "1d",
    text: "We are going to be cutting tickets down for the Townhall Feedback community, and so we are cautiously monitoring upcoming town halls. Please bear with us as it is currently by invite only for verified accounts.",
    likes: 247,
    comments: 247,
  },
  {
    id: "gp-2",
    kind: "media",
    postedAgo: "2d",
    text: "I need this petition to get to the highest of levels.",
    likes: 512,
    comments: 96,
    event: stateBudgetTownHall,
  },
  {
    id: "gp-3",
    kind: "poll",
    postedAgo: "4d",
    text: "Should town hall sessions be extended to weekends? Vote in our latest community poll.",
    likes: 130,
    comments: 45,
  },
  {
    id: "gp-4",
    kind: "petition",
    postedAgo: "1w",
    text: "Sign the official petition for improved civic infrastructure across all wards.",
    likes: 890,
    comments: 210,
  },
];

export const politicians: Politician[] = [
  { name: "Bola Tinubu", title: "President, Federal Republic of Nigeria" },
  { name: "Balogun Abdullahi Oladipupo", title: "Senator, Lagos West" },
  { name: "Babajide Sanwo-Olu", title: "Governor, Lagos State" },
  { name: "Peter Obi", title: "Former Governor, Anambra State" },
  { name: "Atiku Abubakar", title: "Former Vice President of Nigeria" },
  { name: "Aminu Tambuwal", title: "Senator, Sokoto South" },
];

export const conversations: Conversation[] = [
  {
    id: "boma-amachree",
    name: "Boma Amachree",
    role: "Citizen",
    timeAgo: "5min ago",
    snippet: "Hey Olivia, Katherine sent me over the latest doc. I just have a quick question about the...",
    unread: true,
    messages: [
      { id: "m1", from: "them", text: "Hey Olivia, Katherine sent me over the latest doc. I just have a quick question about the timeline section.", time: "Today 2:05pm" },
    ],
  },
  {
    id: "boma-ogan",
    name: "Boma Ogan",
    role: "Citizen",
    timeAgo: "20min ago",
    snippet: "I've just published the site again. Looks like it fixed it. How weird! I'll keep an eye on it...",
    unread: false,
    typing: true,
    messages: [
      { id: "m1", from: "them", text: "Sounds good! I've gone through everything you suggested and will shoot it over.", time: "Thursday 11:39am" },
      { id: "m2", from: "them", text: "Hey Olivia, I've finished with the requirements doc! I made some notes in the gdoc as well for Phoenix to look over.", time: "Thursday 11:40am" },
      { id: "m3", from: "them", text: "", time: "Thursday 11:40am", attachment: { name: "Tech requirements.pdf", size: "1.2 MB" } },
      { id: "m4", from: "you", text: "Awesome! Thanks. I'll look at this today.", time: "Thursday 11:41am" },
      { id: "m5", from: "them", text: "No rush though — we still have to wait for Lana's designs.", time: "Thursday 11:44am" },
      { id: "m6", from: "them", text: "Hey Olivia, can you please review the latest design when you can?", time: "Today 2:20pm" },
      { id: "m7", from: "you", text: "Sure thing, I'll have a look today. They're looking great!", time: "Just now", reactions: ["❤️", "👌"] },
    ],
  },
  {
    id: "apc",
    name: "All Progressives Congress (APC)",
    role: "Political Party",
    timeAgo: "1hr ago",
    snippet: "You: Sure thing, I'll have a look today. They're looking great!",
    unread: true,
    messages: [
      { id: "m1", from: "them", text: "Good afternoon. Sending over the campaign assets for verification.", time: "Today 1:12pm" },
      { id: "m2", from: "you", text: "Sure thing, I'll have a look today. They're looking great!", time: "Today 1:20pm" },
    ],
  },
  {
    id: "nnaemeka-eze",
    name: "Nnaemeka Eze",
    role: "Citizen",
    timeAgo: "2hr ago",
    snippet: "Hey Liv — just wanted to say thanks for chasing up the release for me. Really...",
    unread: false,
    messages: [
      { id: "m1", from: "them", text: "Hey Liv — just wanted to say thanks for chasing up the release for me. Really appreciate it.", time: "Today 12:02pm" },
    ],
  },
  {
    id: "ifedayo-okunade",
    name: "Ifedayo Okunade",
    role: "Page Admin",
    timeAgo: "2hr ago",
    snippet: "Good news!! Jack accepted the offer. I've sent over a contract for him to review but...",
    unread: false,
    messages: [
      { id: "m1", from: "them", text: "Good news!! Jack accepted the offer. I've sent over a contract for him to review but he had a few questions.", time: "Today 11:48am" },
    ],
  },
  {
    id: "babajide-oyelowo",
    name: "Babajide Oyelowo",
    role: "Citizen",
    timeAgo: "4hr ago",
    snippet: "Thanks! Looks great!",
    unread: true,
    messages: [
      { id: "m1", from: "you", text: "Sent over the updated verification badge for your page.", time: "Today 9:58am" },
      { id: "m2", from: "them", text: "Thanks! Looks great!", time: "Today 10:01am" },
    ],
  },
];

export const messageDirectory = [
  { name: "Sadiya Rabiu", title: "The President, Commander in Chief of the Armed Forces, FRN" },
  { name: "Fiyebo Ziworitin", title: "The President, Commander in Chief of the Armed Forces, FRN" },
  { name: "Erekosima Zighan", title: "The President, Commander in Chief of the Armed Forces, FRN" },
  { name: "Oluchi Onwudiwe", title: "The President, Commander in Chief of the Armed Forces, FRN" },
  { name: "Perebuowei Opuene", title: "The President, Commander in Chief of the Armed Forces, FRN" },
  { name: "Inengite Inengite", title: "The President, Commander in Chief of the Armed Forces, FRN" },
  { name: "Izuokumo Ebizi", title: "The President, Commander in Chief of the Armed Forces, FRN" },
  { name: "Bola Adeyemi", title: "Party Secretary, Lagos State Chapter" },
  { name: "Bolanle Ojo", title: "Communications Director, Abuja FCT" },
];

export const reportOverviewStats: ReportStat[][] = [
  [
    { label: "Total registered users", value: "617,142,891", change: "+12.5%", up: true },
    { label: "Active users", value: "617,128,247", change: "+12.5%", up: true },
    { label: "Total posts created", value: "18,617,128,247", change: "+15.3%", up: true },
    { label: "Total ads submitted", value: "262,293", change: "+12.5%", up: true },
  ],
  [
    { label: "Total ads submitted", value: "262,293", change: "+12.5%", up: true },
    { label: "Sponsored campaigns", value: "728,247", change: "+12.5%", up: true },
    { label: "Total posts created", value: "18,617,128,247", change: "+15.3%", up: true },
    { label: "Verification Requests", value: "324", change: "+8.2%", up: true },
    { label: "Campaign ROI", value: "33.4M", change: "-2.1%", up: false },
  ],
];

export const postsBreakdownStats: ReportStat[] = [
  { label: "Total text and media posts", value: "617,142,891", change: "+12.5%", up: true },
  { label: "Total poll posts", value: "18,617,128,247", change: "+15.3%", up: true },
  { label: "Total petitions", value: "262,293", change: "+12.5%", up: true },
  { label: "Total town-halls hosted", value: "262,293", change: "+12.5%", up: true },
  { label: "Total verified chronicles", value: "617,128,247", change: "+12.5%", up: true },
];

export const advertisementStats: ReportStat[] = [
  { label: "Total submitted", value: "18,550", change: "+12.5%", up: true },
  { label: "Pending ads review", value: "18,545", change: "+15.3%", up: true },
  { label: "Total campaign budget submitted", value: "69bn", change: "+12.5%", up: true },
  { label: "Top advertisers", value: "****", change: "+12.5%", up: true },
];

export const electedRepsStats: ReportStat[] = [
  { label: "Verified reps onboarded", value: "18,550", change: "+12.5%", up: true },
  { label: "Posts initiated by elected reps", value: "18,545", change: "+15.3%", up: true },
  { label: "Posts initiated by appointed reps", value: "18,545", change: "+15.3%", up: true },
];

export const monthlyReportedPosts = [
  { month: "Jan", texts: 380, media: 260, polls: 160 },
  { month: "Feb", texts: 420, media: 320, polls: 220 },
  { month: "Mar", texts: 300, media: 220, polls: 140 },
  { month: "Apr", texts: 340, media: 240, polls: 120 },
  { month: "May", texts: 280, media: 200, polls: 130 },
  { month: "Jun", texts: 400, media: 280, polls: 180 },
  { month: "Jul", texts: 310, media: 230, polls: 150 },
  { month: "Aug", texts: 360, media: 260, polls: 160 },
  { month: "Sep", texts: 390, media: 280, polls: 170 },
  { month: "Oct", texts: 330, media: 240, polls: 150 },
  { month: "Nov", texts: 430, media: 310, polls: 210 },
  { month: "Dec", texts: 300, media: 220, polls: 140 },
];

export const contentTypeDistribution = [
  { name: "Texts", value: 42, color: "#1d4ed8" },
  { name: "Media", value: 24, color: "#3b82f6" },
  { name: "Polls", value: 16, color: "#60a5fa" },
  { name: "Petitions", value: 11, color: "#93c5fd" },
  { name: "Chronicles", value: 7, color: "#dbeafe" },
];

export const adsRankingLines = [
  { month: "Jan", sponsored: 420, boosted: 300, organic: 180 },
  { month: "Feb", sponsored: 460, boosted: 320, organic: 200 },
  { month: "Mar", sponsored: 440, boosted: 310, organic: 210 },
  { month: "Apr", sponsored: 500, boosted: 340, organic: 230 },
  { month: "May", sponsored: 480, boosted: 360, organic: 220 },
  { month: "Jun", sponsored: 520, boosted: 350, organic: 250 },
  { month: "Jul", sponsored: 540, boosted: 380, organic: 260 },
  { month: "Aug", sponsored: 560, boosted: 400, organic: 270 },
  { month: "Sep", sponsored: 600, boosted: 420, organic: 300 },
  { month: "Oct", sponsored: 630, boosted: 440, organic: 310 },
  { month: "Nov", sponsored: 680, boosted: 470, organic: 340 },
  { month: "Dec", sponsored: 720, boosted: 500, organic: 360 },
];

export const helpCategories: HelpCategory[] = [
  {
    id: "user-guidelines",
    title: "Understanding User Guidelines",
    description:
      "Dive deep into the community guidelines and content policies that govern user behavior. Understand the rules our users see and how they're enforced.",
    iconBg: "bg-blue-100 text-blue-600",
    articles: [
      "Terms of Service",
      "Community Guidelines",
      "Privacy Policy",
      "Hate Speech Definition",
      "Spam Policy",
    ],
  },
  {
    id: "content-moderation",
    title: "Content Moderation Best Practices",
    description:
      "Master the art of effective content moderation. Learn about our automated systems, human review processes, and how to apply content policies consistently.",
    iconBg: "bg-green-100 text-green-600",
    articles: [
      "Guide to using the Moderation Queue",
      "Understanding Content Violation Categories",
      "Dealing with Repeated Offenders",
      "How AI assists in content flagging",
    ],
  },
  {
    id: "account-security",
    title: "Account Security & User Safety",
    description:
      "Tools and guidelines for protecting user accounts and ensuring a safe platform environment. Learn about preventing spam, phishing, and account takeovers.",
    iconBg: "bg-amber-100 text-amber-600",
    articles: [
      "Identifying Suspicious User Activity",
      "Steps for Account Recovery",
      "Managing Compromised Accounts",
      "Understanding Our Bot Detection",
    ],
  },
];

export const roleChangeRequests = [
  { id: "RC-1041", userId: "rebecca-bashir", name: "Adaeze Okafor", email: "adaeze.ok@gmail.com", currentRole: "Citizen", requestedRole: "Elected Rep", reason: "Won local government chairmanship election", date: "Jun 9, 2025", status: "Pending" as RequestStatus },
  { id: "RC-1040", userId: "candice-woo", name: "Bolaji Adewale", email: "bolaji.a@outlook.com", currentRole: "Citizen", requestedRole: "Page Admin", reason: "Managing official party page", date: "Jun 8, 2025", status: "Pending" as RequestStatus },
  { id: "RC-1038", userId: "mary-obubra", name: "Chidinma Eze", email: "chidi.eze@yahoo.com", currentRole: "Page", requestedRole: "Page Admin", reason: "Promoted to communications lead", date: "Jun 7, 2025", status: "Approved" as RequestStatus },
  { id: "RC-1035", userId: "susan-adeleke", name: "Musa Ibrahim", email: "musa.i@gmail.com", currentRole: "Citizen", requestedRole: "Appointed Rep", reason: "Appointed commissioner for works", date: "Jun 5, 2025", status: "Pending" as RequestStatus },
  { id: "RC-1033", userId: "david-olowookere", name: "Funke Alabi", email: "funke.alabi@hotmail.com", currentRole: "Citizen", requestedRole: "Elected Rep", reason: "Insufficient verification documents", date: "Jun 3, 2025", status: "Rejected" as RequestStatus },
  { id: "RC-1030", userId: "toyin-oyidamola", name: "Emeka Nwosu", email: "emeka.n@icloud.com", currentRole: "Page", requestedRole: "Page Admin", reason: "Taking over page management", date: "Jun 1, 2025", status: "Approved" as RequestStatus },
];

export const verificationRequests: VerificationRequest[] = [
  { id: "VR-0392", name: "Adeola Uchemba", email: "adeola.u@gmail.com", requestedRole: "Party Member", party: "APC", membershipId: "Glopo0392", status: "Pending", date: "May 17th, 2025" },
  { id: "VR-0391", name: "Ibrahim Danladi", email: "i.danladi@yahoo.com", requestedRole: "Party Member", party: "PDP", membershipId: "Glopo0391", status: "Pending", date: "May 16th, 2025" },
  { id: "VR-0388", name: "Chiamaka Okonkwo", email: "chiamaka.ok@outlook.com", requestedRole: "Party Member", party: "Labour Party", membershipId: "Glopo0388", status: "Approved", date: "May 14th, 2025" },
  { id: "VR-0385", name: "Yusuf Aliyu", email: "yusuf.aliyu@gmail.com", requestedRole: "Party Member", party: "APC", membershipId: "Glopo0385", status: "Pending", date: "May 12th, 2025" },
  { id: "VR-0380", name: "Blessing Adeyemi", email: "b.adeyemi@icloud.com", requestedRole: "Party Member", party: "NNPP", membershipId: "Glopo0380", status: "Rejected", date: "May 9th, 2025" },
];

export const electionObservers = [
  { id: "EO-204", name: "Ngozi Umeh", organization: "YIAGA Africa", email: "n.umeh@yiaga.org", state: "Lagos", election: "2027 General Election", status: "Accredited" as AccreditationStatus },
  { id: "EO-203", name: "Tunde Bakare", organization: "Transition Monitoring Group", email: "t.bakare@tmg.ng", state: "Oyo", election: "2027 General Election", status: "Accredited" as AccreditationStatus },
  { id: "EO-201", name: "Amina Yusuf", organization: "CLEEN Foundation", email: "a.yusuf@cleen.org", state: "Kano", election: "2026 Governorship", status: "Pending" as AccreditationStatus },
  { id: "EO-198", name: "Osaretin Igbinedion", organization: "EU Election Observation", email: "o.igbin@eueom.eu", state: "Edo", election: "2026 Governorship", status: "Accredited" as AccreditationStatus },
  { id: "EO-195", name: "Blessing Chukwu", organization: "NDI Nigeria", email: "b.chukwu@ndi.org", state: "Anambra", election: "2025 Bye-Election", status: "Revoked" as AccreditationStatus },
  { id: "EO-192", name: "Ibrahim Sule", organization: "Situation Room", email: "i.sule@situationroom.ng", state: "Kaduna", election: "2027 General Election", status: "Pending" as AccreditationStatus },
];

export const topCampaigns = [
  {
    campaign: "Political Campaign Q1 2024",
    type: "Sponsorship",
    status: "Active" as CampaignStatus,
    reach: "847,291",
    engagement: 12.8,
    clicks: "23,847",
    roi: "342%",
  },
  {
    campaign: "Brand Awareness Drive",
    type: "Advert",
    status: "Active" as CampaignStatus,
    reach: "523,186",
    engagement: 8.4,
    clicks: "18,923",
    roi: "342%",
  },
  {
    campaign: "Event Promotion Campaign",
    type: "Advert",
    status: "Completed" as CampaignStatus,
    reach: "692,847",
    engagement: 15.2,
    clicks: "31,247",
    roi: "389%",
  },
];

export const initialRoles: Role[] = [
  {
    name: "General user",
    viewUsers: true,
    editUsers: false,
    moderateContent: true,
  },
  { name: "Page", viewUsers: true, editUsers: false, moderateContent: true },
  {
    name: "Party Member",
    viewUsers: true,
    editUsers: false,
    moderateContent: true,
  },
  {
    name: "Elected Representative",
    viewUsers: true,
    editUsers: false,
    moderateContent: true,
  },
  {
    name: "Candidate",
    viewUsers: true,
    editUsers: false,
    moderateContent: false,
  },
  {
    name: "Election Observer",
    viewUsers: true,
    editUsers: false,
    moderateContent: false,
  },
];

export const billingRows: BillingRow[] = [
  {
    id: "BLO-9201",
    payer: "Samuel Oluwasegun",
    type: "Candidate Application",
    amount: "₦10,000",
    review: "Rejected",
    payment: "Refunded",
    date: "Dec 1, 2025",
  },
  {
    id: "GCL-TXN-2961",
    payer: "Progress Coalition",
    type: "Advertisement",
    amount: "₦30,000",
    review: "Pending",
    payment: "Paid",
    date: "Nov 1, 2025",
  },
  {
    id: "GCL-TXN-2831",
    payer: "Alex Okafor",
    type: "Advertisement",
    amount: "₦25,000",
    review: "Pending",
    payment: "Paid",
    date: "Oct 1, 2025",
  },
  {
    id: "GCL-TXN-2709",
    payer: "Better Nigeria Party",
    type: "Advertisement",
    amount: "₦50,000",
    review: "Approved",
    payment: "Dispute",
    date: "Sep 1, 2025",
  },
  {
    id: "GCL-TXN-2610",
    payer: "United Future Alliance",
    type: "Candidate Application",
    amount: "₦10,000",
    review: "Approved",
    payment: "Paid",
    date: "Aug 1, 2025",
  },
  {
    id: "GCL-TXN-2512",
    payer: "Adebanke Group",
    type: "Candidate Application",
    amount: "₦10,000",
    review: "Approved",
    payment: "Paid",
    date: "Jul 1, 2025",
  },
];

export const notificationDefaults = [
  {
    id: "email",
    label: "Email notifications",
    description: "Receive account activity summaries by email.",
    on: true,
  },
  {
    id: "push",
    label: "Push notifications",
    description: "Get real-time alerts in your browser.",
    on: true,
  },
  {
    id: "weekly",
    label: "Weekly report digest",
    description: "A summary of platform analytics every Monday.",
    on: true,
  },
  {
    id: "security",
    label: "Security alerts",
    description: "Sign-in attempts and account changes. Recommended.",
    on: true,
  },
  {
    id: "product",
    label: "Product updates",
    description: "News about new admin features and improvements.",
    on: false,
  },
];

export const initialTeam: TeamMember[] = [
  {
    id: "tm-1",
    name: "Olivia Rhye",
    email: "olivia@example.com",
    status: "Active",
    role: "Sub admin",
    addedOn: "Dec 1, 2024",
    lastActive: "Dec 1, 2024",
  },
  {
    id: "tm-2",
    name: "Phoenix Baker",
    email: "phoenix@example.com",
    status: "Active",
    role: "Super admin",
    addedOn: "Nov 1, 2025",
    lastActive: "Nov 1, 2025",
  },
  {
    id: "tm-3",
    name: "Lana Steiner",
    email: "lana@example.com",
    status: "Active",
    role: "Sub admin",
    addedOn: "Oct 1, 2025",
    lastActive: "Oct 1, 2025",
  },
  {
    id: "tm-4",
    name: "Demi Wilkinson",
    email: "demi@example.com",
    status: "Offline",
    role: "Sub admin",
    addedOn: "Jul 1, 2025",
    lastActive: "Jul 1, 2025",
  },
  {
    id: "tm-5",
    name: "Candice Wu",
    email: "candice@example.com",
    status: "Offline",
    role: "Sub admin",
    addedOn: "Jun 1, 2025",
    lastActive: "Jun 1, 2025",
  },
];
