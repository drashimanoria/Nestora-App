import { PrismaClient } from "@prisma/client";
import bcrypt from "bcryptjs";

const prisma = new PrismaClient();

async function main() {
  console.log("Seeding database...");

  await prisma.notification.deleteMany();
  await prisma.complaintAttachment.deleteMany();
  await prisma.complaintHistory.deleteMany();
  await prisma.complaint.deleteMany();
  await prisma.notice.deleteMany();
  await prisma.systemSetting.deleteMany();
  await prisma.user.deleteMany();

  const passwordHash = await bcrypt.hash("Demo@1234", 12);

  const admin = await prisma.user.create({
    data: { name: "Admin User", email: "admin.demo@example.com", passwordHash, role: "ADMIN", flatNumber: "OFFICE", phone: "+91 98765 43210" },
  });

  const residents = await Promise.all([
    prisma.user.create({ data: { name: "Drashi Manoria", email: "resident.demo@example.com", passwordHash, role: "RESIDENT", flatNumber: "A-302", phone: "+91 98765 43211" } }),
    prisma.user.create({ data: { name: "Priya Sharma", email: "priya@example.com", passwordHash, role: "RESIDENT", flatNumber: "B-101", phone: "+91 98765 43212" } }),
    prisma.user.create({ data: { name: "Amit Patel", email: "amit@example.com", passwordHash, role: "RESIDENT", flatNumber: "C-405", phone: "+91 98765 43213" } }),
    prisma.user.create({ data: { name: "Sneha Gupta", email: "sneha@example.com", passwordHash, role: "RESIDENT", flatNumber: "A-201", phone: "+91 98765 43214" } }),
    prisma.user.create({ data: { name: "Rahul Verma", email: "rahul@example.com", passwordHash, role: "RESIDENT", flatNumber: "B-303", phone: "+91 98765 43215" } }),
  ]);

  const daysAgo = (days: number, hoursAgo = 0) => {
    const d = new Date();
    d.setDate(d.getDate() - days);
    d.setHours(d.getHours() - hoursAgo);
    return d;
  };

  const complaints = [
    { residentId: residents[0].id, title: "Water leaking from kitchen ceiling", category: "PLUMBING", description: "Water leaking from kitchen ceiling near the window. The leak has been getting worse over the past week. Water drips onto the countertop and has started damaging the cabinet below.", status: "RESOLVED", priority: "HIGH", createdAt: daysAgo(12), resolvedAt: daysAgo(8), history: [
      { action: "CREATED", note: "Complaint created", newStatus: "OPEN", createdAt: daysAgo(12) },
      { action: "STATUS_CHANGE", oldStatus: "OPEN", newStatus: "IN_PROGRESS", note: "Plumber dispatched to inspect the issue.", createdAt: daysAgo(11) },
      { action: "STATUS_CHANGE", oldStatus: "IN_PROGRESS", newStatus: "RESOLVED", note: "Pipe repaired and waterproofing applied. Tested for 24 hours with no further leakage.", createdAt: daysAgo(8) },
    ]},
    { residentId: residents[1].id, title: "Corridor lights not working on 3rd floor", category: "ELECTRICAL", description: "Corridor lights on the 3rd floor are not working since Tuesday evening. The entire hallway is dark after sunset.", status: "RESOLVED", priority: "MEDIUM", createdAt: daysAgo(9), resolvedAt: daysAgo(7), history: [
      { action: "CREATED", note: "Complaint created", newStatus: "OPEN", createdAt: daysAgo(9) },
      { action: "STATUS_CHANGE", oldStatus: "OPEN", newStatus: "IN_PROGRESS", note: "Electrician scheduled for Wednesday morning.", createdAt: daysAgo(8) },
      { action: "STATUS_CHANGE", oldStatus: "IN_PROGRESS", newStatus: "RESOLVED", note: "Faulty wiring replaced. All corridor lights on 3rd floor are now working.", createdAt: daysAgo(7) },
    ]},
    { residentId: residents[2].id, title: "Garbage not collected for 3 days", category: "CLEANING", description: "Garbage has not been collected from the 2nd floor for the past 3 days. The smell is becoming unbearable and attracting insects.", status: "RESOLVED", priority: "HIGH", createdAt: daysAgo(7), resolvedAt: daysAgo(6), history: [
      { action: "CREATED", note: "Complaint created", newStatus: "OPEN", createdAt: daysAgo(7) },
      { action: "PRIORITY_CHANGE", oldPriority: "MEDIUM", newPriority: "HIGH", createdAt: daysAgo(7) },
      { action: "STATUS_CHANGE", oldStatus: "OPEN", newStatus: "IN_PROGRESS", note: "Cleaning staff assigned to address immediately.", createdAt: daysAgo(7) },
      { action: "STATUS_CHANGE", oldStatus: "IN_PROGRESS", newStatus: "RESOLVED", note: "Garbage collected and floor cleaned.", createdAt: daysAgo(6) },
    ]},
    { residentId: residents[3].id, title: "Low water pressure in mornings", category: "WATER_SUPPLY", description: "Low water pressure in the morning hours (6 AM to 9 AM). It has been like this for the past 2 weeks.", status: "RESOLVED", priority: "MEDIUM", createdAt: daysAgo(15), resolvedAt: daysAgo(10), history: [
      { action: "CREATED", note: "Complaint created", newStatus: "OPEN", createdAt: daysAgo(15) },
      { action: "STATUS_CHANGE", oldStatus: "OPEN", newStatus: "IN_PROGRESS", note: "Investigating with the water supply vendor.", createdAt: daysAgo(14) },
      { action: "STATUS_CHANGE", oldStatus: "IN_PROGRESS", newStatus: "RESOLVED", note: "Pressure valve adjusted at the main supply line.", createdAt: daysAgo(10) },
    ]},
    { residentId: residents[4].id, title: "Security camera not recording", category: "SECURITY", description: "The main gate security camera near the parking entrance has not been recording for the past week.", status: "RESOLVED", priority: "HIGH", createdAt: daysAgo(11), resolvedAt: daysAgo(9), history: [
      { action: "CREATED", note: "Complaint created", newStatus: "OPEN", createdAt: daysAgo(11) },
      { action: "STATUS_CHANGE", oldStatus: "OPEN", newStatus: "IN_PROGRESS", note: "Security vendor contacted.", createdAt: daysAgo(10) },
      { action: "STATUS_CHANGE", oldStatus: "IN_PROGRESS", newStatus: "RESOLVED", note: "Camera replaced and recording verified.", createdAt: daysAgo(9) },
    ]},
    { residentId: residents[0].id, title: "Unknown vehicle in assigned parking spot", category: "PARKING", description: "Unknown vehicle parked in my assigned parking spot B-302 for the past 2 days. License plate: MH 12 AB 1234.", status: "RESOLVED", priority: "LOW", createdAt: daysAgo(6), resolvedAt: daysAgo(5), history: [
      { action: "CREATED", note: "Complaint created", newStatus: "OPEN", createdAt: daysAgo(6) },
      { action: "STATUS_CHANGE", oldStatus: "OPEN", newStatus: "IN_PROGRESS", note: "Security checking with other residents.", createdAt: daysAgo(5) },
      { action: "STATUS_CHANGE", oldStatus: "IN_PROGRESS", newStatus: "RESOLVED", note: "Vehicle owner identified and moved.", createdAt: daysAgo(5) },
    ]},
    { residentId: residents[2].id, title: "Elevator B making grinding noise", category: "ELEVATOR", description: "Elevator B is making a grinding noise when moving between floors 4 and 6. The ride also feels jerky.", status: "IN_PROGRESS", priority: "HIGH", createdAt: daysAgo(5), history: [
      { action: "CREATED", note: "Complaint created", newStatus: "OPEN", createdAt: daysAgo(5) },
      { action: "PRIORITY_CHANGE", oldPriority: "MEDIUM", newPriority: "HIGH", createdAt: daysAgo(4) },
      { action: "STATUS_CHANGE", oldStatus: "OPEN", newStatus: "IN_PROGRESS", note: "Elevator service company notified. Technician scheduled.", createdAt: daysAgo(4) },
    ]},
    { residentId: residents[1].id, title: "No water supply in B-wing", category: "WATER_SUPPLY", description: "No water supply in B-wing since 6 AM today. Multiple residents on the floor are affected.", status: "IN_PROGRESS", priority: "HIGH", createdAt: daysAgo(3), history: [
      { action: "CREATED", note: "Complaint created", newStatus: "OPEN", createdAt: daysAgo(3) },
      { action: "STATUS_CHANGE", oldStatus: "OPEN", newStatus: "IN_PROGRESS", note: "Checking with municipal supply office.", createdAt: daysAgo(3) },
    ]},
    { residentId: residents[3].id, title: "Bathroom drain completely blocked", category: "PLUMBING", description: "The bathroom drain in flat A-201 is completely blocked. Water is backing up and the floor gets flooded.", status: "IN_PROGRESS", priority: "MEDIUM", createdAt: daysAgo(4), history: [
      { action: "CREATED", note: "Complaint created", newStatus: "OPEN", createdAt: daysAgo(4) },
      { action: "STATUS_CHANGE", oldStatus: "OPEN", newStatus: "IN_PROGRESS", note: "Plumber scheduled for tomorrow.", createdAt: daysAgo(3) },
    ]},
    { residentId: residents[4].id, title: "Lobby not mopped properly", category: "CLEANING", description: "The lobby area has not been mopped properly. Visible stains and dust accumulation near the entrance.", status: "IN_PROGRESS", priority: "LOW", createdAt: daysAgo(3), history: [
      { action: "CREATED", note: "Complaint created", newStatus: "OPEN", createdAt: daysAgo(3) },
      { action: "STATUS_CHANGE", oldStatus: "OPEN", newStatus: "IN_PROGRESS", note: "Deep cleaning scheduled for this weekend.", createdAt: daysAgo(2) },
    ]},
    { residentId: residents[0].id, title: "Power outlet not working in bedroom", category: "ELECTRICAL", description: "The power outlet near the study desk trips the main fuse when used with the computer.", status: "OPEN", priority: "MEDIUM", createdAt: daysAgo(2), history: [
      { action: "CREATED", note: "Complaint created", newStatus: "OPEN", createdAt: daysAgo(2) },
    ]},
    { residentId: residents[1].id, title: "Repeated parking violation in my spot", category: "PARKING", description: "Someone has been repeatedly parking in my assigned spot B-101. This is the third time this month.", status: "OPEN", priority: "MEDIUM", createdAt: daysAgo(1), history: [
      { action: "CREATED", note: "Complaint created", newStatus: "OPEN", createdAt: daysAgo(1) },
    ]},
    { residentId: residents[2].id, title: "Common area Wi-Fi extremely slow", category: "OTHER", description: "The common area Wi-Fi has been extremely slow for the past week. Video calls are impossible.", status: "OPEN", priority: "LOW", createdAt: daysAgo(2), history: [
      { action: "CREATED", note: "Complaint created", newStatus: "OPEN", createdAt: daysAgo(2) },
    ]},
    { residentId: residents[3].id, title: "Geyser not heating water properly", category: "PLUMBING", description: "The geyser in the master bathroom is not heating water properly. Only lukewarm water after 20 minutes.", status: "OPEN", priority: "MEDIUM", createdAt: daysAgo(1), history: [
      { action: "CREATED", note: "Complaint created", newStatus: "OPEN", createdAt: daysAgo(1) },
    ]},
    { residentId: residents[4].id, title: "Brown muddy water in mornings", category: "WATER_SUPPLY", description: "Water is brown and muddy in the mornings. This has been happening for over a week. Multiple B-wing residents affected.", status: "OPEN", priority: "HIGH", createdAt: daysAgo(8), history: [
      { action: "CREATED", note: "Complaint created", newStatus: "OPEN", createdAt: daysAgo(8) },
      { action: "PRIORITY_CHANGE", oldPriority: "MEDIUM", newPriority: "HIGH", createdAt: daysAgo(7) },
    ]},
    { residentId: residents[0].id, title: "Elevator A stops between floors", category: "ELEVATOR", description: "Elevator A stops between floors 2 and 3 occasionally and takes time to resume. Happened 4 times this week.", status: "IN_PROGRESS", priority: "HIGH", createdAt: daysAgo(7), history: [
      { action: "CREATED", note: "Complaint created", newStatus: "OPEN", createdAt: daysAgo(7) },
      { action: "STATUS_CHANGE", oldStatus: "OPEN", newStatus: "IN_PROGRESS", note: "Technician visited. Parts ordered.", createdAt: daysAgo(5) },
    ]},
    { residentId: residents[1].id, title: "Ceiling leakage from flat above", category: "PLUMBING", description: "Leakage from the ceiling in the living room. Water stains spreading on the wall. From flat C-102 above.", status: "OPEN", priority: "HIGH", createdAt: daysAgo(6), history: [
      { action: "CREATED", note: "Complaint created", newStatus: "OPEN", createdAt: daysAgo(6) },
      { action: "PRIORITY_CHANGE", oldPriority: "MEDIUM", newPriority: "HIGH", createdAt: daysAgo(6) },
    ]},
    { residentId: residents[2].id, title: "Intercom system not working", category: "SECURITY", description: "The intercom between main gate and C-wing has stopped working. Residents cannot receive gate calls.", status: "OPEN", priority: "MEDIUM", createdAt: daysAgo(5), history: [
      { action: "CREATED", note: "Complaint created", newStatus: "OPEN", createdAt: daysAgo(5) },
    ]},
  ];

  let complaintNum = 1001;
  for (const data of complaints) {
    const complaintNumber = `SM-${String(complaintNum).padStart(4, "0")}`;
    complaintNum++;

    const complaint = await prisma.complaint.create({
      data: { complaintNumber, residentId: data.residentId, title: data.title, category: data.category, description: data.description, status: data.status, priority: data.priority, createdAt: data.createdAt, resolvedAt: data.resolvedAt || null },
    });

    for (const h of data.history) {
      await prisma.complaintHistory.create({
        data: { complaintId: complaint.id, actorId: h.action === "CREATED" ? data.residentId : admin.id, action: h.action, oldStatus: h.oldStatus || null, newStatus: h.newStatus || null, oldPriority: h.oldPriority || null, newPriority: h.newPriority || null, note: h.note || null, createdAt: h.createdAt },
      });
    }
  }

  const importantNotice = await prisma.notice.create({
    data: { title: "Water Supply Maintenance Scheduled", content: "Water supply will be shut off tomorrow (24th August) from 10 AM to 1 PM for pipe maintenance. Please store water accordingly.", authorId: admin.id, isImportant: true, createdAt: daysAgo(1) },
  });

  await prisma.notice.create({ data: { title: "Parking Rules Update", content: "Starting next month, visitor parking will be strictly limited to 4 hours. Vehicles exceeding this limit will be fined.", authorId: admin.id, isImportant: false, createdAt: daysAgo(5) } });
  await prisma.notice.create({ data: { title: "Annual Maintenance Fee Reminder", content: "The annual maintenance fee for 2026 is due by 31st August. Late payments attract a 5% penalty.", authorId: admin.id, isImportant: false, createdAt: daysAgo(3) } });
  await prisma.notice.create({ data: { title: "Community Cleanup Drive", content: "Join us this Saturday morning from 8 AM for a community cleanup drive. Refreshments provided.", authorId: admin.id, isImportant: false, createdAt: daysAgo(2) } });

  await prisma.notification.createMany({ data: [
    { recipientId: residents[0].id, type: "STATUS_CHANGE", title: "Complaint SM-1001 updated", message: "Your complaint status changed to In Progress.", isRead: true, createdAt: daysAgo(11) },
    { recipientId: residents[0].id, type: "COMPLAINT_RESOLVED", title: "Complaint SM-1001 resolved", message: "Your complaint has been resolved. Thank you for your patience.", isRead: true, createdAt: daysAgo(8) },
    { recipientId: residents[0].id, type: "IMPORTANT_NOTICE", title: "New important notice", message: "Water Supply Maintenance Scheduled", isRead: false, relatedNoticeId: importantNotice.id, createdAt: daysAgo(1) },
    { recipientId: residents[0].id, type: "STATUS_CHANGE", title: "Complaint SM-1008 updated", message: "Your complaint status changed to In Progress.", isRead: false, createdAt: daysAgo(5) },
  ]});

  await prisma.systemSetting.create({ data: { key: "OVERDUE_THRESHOLD_DAYS", value: "3" } });

  // Mark demo users as email verified
  await prisma.user.updateMany({ where: { email: { in: ["admin.demo@example.com", "resident.demo@example.com", "priya@example.com", "amit@example.com", "sneha@example.com", "rahul@example.com"] } }, data: { emailVerified: true } });

  console.log("Seed complete!");
  console.log(`Created ${residents.length + 1} users, ${complaints.length} complaints, 4 notices`);
}

main().catch((e) => { console.error(e); process.exit(1); }).finally(async () => { await prisma.$disconnect(); });
