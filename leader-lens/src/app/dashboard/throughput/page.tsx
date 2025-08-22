"use client";

import { Card, CardHeader, CardTitle, CardDescription, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Table, TableHeader, TableRow, TableHead, TableBody, TableCell } from "@/components/ui/table";
import { Avatar } from "@/components/ui/avatar";
import { BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer, CartesianGrid } from "recharts";

const workBreakdown = [
  { label: "New work", value: 73, color: "#22c55e", border: "border-l-4 border-green-500" },
  { label: "Refactor", value: 2, color: "#3b82f6", border: "border-l-4 border-blue-500" },
  { label: "Rework", value: 25, color: "#a78bfa", border: "border-l-4 border-purple-400" },
];

const cycleStages = [
  { label: "CODING", value: 2, unit: "Days", color: "bg-red-500", width: "22%" },
  { label: "PICKUP", value: 2, unit: "Days", color: "bg-orange-400", width: "18%" },
  { label: "REVIEW", value: 26, unit: "Hours", color: "bg-green-400", width: "20%" },
  { label: "DEPLOY", value: 10, unit: "Hours", color: "bg-green-500", width: "20%" },
];

const cycleStats = [
  "First commit",
  "PR issued",
  "PR reviewed",
  "PR merged",
  "Release",
];

const teamMembers = [
  { name: "Sven White", avatar: "/avatars/sven.png", carryover: 63, reviews: 10, done: 12, active: "9/10" },
  { name: "Skyler Kolbey", avatar: "/avatars/skyler.png", carryover: 21, reviews: 5, done: 24, active: "9/10" },
  { name: "Kathryn Holstein", avatar: "/avatars/kathryn.png", carryover: 19, reviews: 8, done: 18, active: "9/10" },
  { name: "Kevin Lowenstein", avatar: "/avatars/kevin.png", carryover: 18, reviews: 5, done: 30, active: "8/10" },
  { name: "Jack James", avatar: "/avatars/jack.png", carryover: 15, reviews: 11, done: 18, active: "9/10" },
  { name: "Darnell Clark", avatar: "/avatars/darnell.png", carryover: 15, reviews: 19, done: 17, active: "4/10" },
  { name: "Maria Santiago", avatar: "/avatars/maria.png", carryover: 12, reviews: 16, done: 18, active: "2/10" },
];

const reviewDepthData = [
  { day: "Mo Feb 1", reviews: 4 },
  { day: "Tu", reviews: 5 },
  { day: "We", reviews: 7 },
  { day: "Th", reviews: 3 },
  { day: "Fr", reviews: 6 },
  { day: "Sa", reviews: 8 },
  { day: "Su", reviews: 2 },
  { day: "Mo Feb 8", reviews: 6 },
  { day: "Tu", reviews: 4 },
  { day: "We", reviews: 8 },
  { day: "Th", reviews: 2 },
  { day: "Fr", reviews: 3 },
  { day: "Sa", reviews: 1 },
  { day: "Su", reviews: 2 },
];
const deploymentData = [
  { day: "Mo Feb 1", releases: 2 },
  { day: "Tu", releases: 3 },
  { day: "We", releases: 5 },
  { day: "Th", releases: 1 },
  { day: "Fr", releases: 4 },
  { day: "Sa", releases: 6 },
  { day: "Su", releases: 1 },
  { day: "Mo Feb 8", releases: 3 },
  { day: "Tu", releases: 2 },
  { day: "We", releases: 7 },
  { day: "Th", releases: 2 },
  { day: "Fr", releases: 3 },
  { day: "Sa", releases: 1 },
  { day: "Su", releases: 2 },
];

export default function ThroughputDashboard() {
  // Work Breakdown progress bar segments
  const total = workBreakdown.reduce((sum, item) => sum + item.value, 0);
  let acc = 0;
  const segments = workBreakdown.map((item, idx) => {
    const width = `${(item.value / total) * 100}%`;
    const style = {
      backgroundColor: item.color,
      width,
      borderTopLeftRadius: idx === 0 ? 6 : 0,
      borderBottomLeftRadius: idx === 0 ? 6 : 0,
      borderTopRightRadius: idx === workBreakdown.length - 1 ? 6 : 0,
      borderBottomRightRadius: idx === workBreakdown.length - 1 ? 6 : 0,
    };
    acc += item.value;
    return <div key={item.label} style={style} className="h-2"></div>;
  });

  // Cycle Time Breakdown bar with arrows and faded edges
  const cycleBar = (
    <div className="relative flex items-center w-full">
      {/* Left fade */}
      <div className="absolute left-0 top-0 h-2 w-8 z-10 pointer-events-none" style={{background: 'linear-gradient(to right, #fff, transparent)'}} />
      {/* Right fade */}
      <div className="absolute right-0 top-0 h-2 w-8 z-10 pointer-events-none" style={{background: 'linear-gradient(to left, #fff, transparent)'}} />
      <div className="flex w-full z-0">
        {/* 5 segments, 4 arrows */}
        <div className="flex items-center w-[22%]">
          <div className="h-2 w-full bg-red-500 rounded-l" />
          <svg width="32" height="24" viewBox="0 0 32 24" fill="none" className="-ml-1 -mr-1">
            <polygon points="0,0 32,12 0,24" fill="#f3f4f6" />
          </svg>
        </div>
        <div className="flex items-center w-[18%]">
          <div className="h-2 w-full bg-orange-400" />
          <svg width="32" height="24" viewBox="0 0 32 24" fill="none" className="-ml-1 -mr-1">
            <polygon points="0,0 32,12 0,24" fill="#f3f4f6" />
          </svg>
        </div>
        <div className="flex items-center w-[20%]">
          <div className="h-2 w-full bg-green-400" />
          <svg width="32" height="24" viewBox="0 0 32 24" fill="none" className="-ml-1 -mr-1">
            <polygon points="0,0 32,12 0,24" fill="#f3f4f6" />
          </svg>
        </div>
        <div className="flex items-center w-[20%]">
          <div className="h-2 w-full bg-green-500" />
          <svg width="32" height="24" viewBox="0 0 32 24" fill="none" className="-ml-1 -mr-1">
            <polygon points="0,0 32,12 0,24" fill="#f3f4f6" />
          </svg>
        </div>
        <div className="flex items-center w-[20%]">
          <div className="h-2 w-full bg-green-500 rounded-r" />
        </div>
      </div>
    </div>
  );

  return (
    <div className="p-8 flex flex-col gap-8 bg-background">
      <div className="flex flex-row gap-6">
        {/* Left Sidebar: Work Breakdown */}
        <div className="w-full md:w-1/3 flex-shrink-0 flex flex-col">
          <Card className="flex flex-col justify-between h-full">
            <CardHeader className="pb-2 flex-row items-center justify-between">
              <div>
                <CardTitle className="text-lg font-bold tracking-tight">WORK BREAKDOWN</CardTitle>
                <CardDescription className="text-sm mt-1 flex items-end gap-2">
                  <span className="font-bold text-lg text-foreground leading-none">1.9</span>
                  <span className="text-xs text-muted-foreground leading-none">AVG REVIEW DEPTH</span>
                </CardDescription>
              </div>
            </CardHeader>
            <CardContent>
              {/* Progress Bar */}
              <div className="flex w-full overflow-hidden rounded bg-muted/40 h-2 mb-6 mt-4">
                {segments}
              </div>
              {/* Percentages */}
              <div className="flex justify-between mt-2">
                {workBreakdown.map((item) => (
                  <div key={item.label} className={`flex flex-col items-center px-2 ${item.border}`}>
                    <span className="font-bold text-xl text-foreground">{item.value}%</span>
                    <span className="text-xs text-muted-foreground font-medium mt-1">{item.label}</span>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </div>
        {/* Cycle Time Breakdown Card */}
        <div className="flex-1 flex flex-col">
          <Card className="flex flex-col justify-between h-full">
            <CardHeader className="pb-2 flex-row items-center justify-between">
              <div>
                <CardTitle className="text-lg font-bold tracking-tight">CYCLE TIME</CardTitle>
                <CardDescription className="text-sm mt-1 flex items-end gap-2">
                  <span className="font-bold text-lg text-foreground leading-none">5 days 12 hours</span>
                  <span className="text-xs text-muted-foreground leading-none">AVG CYCLE TIME</span>
                </CardDescription>
              </div>
            </CardHeader>
            <CardContent className="flex flex-col justify-between flex-1">
            
              <div className="flex justify-between w-full mb-2">
                <div className="flex flex-col items-center flex-1">
                  <span className="text-xs text-muted-foreground font-medium">CODING</span>
                  <span className="font-bold text-lg text-foreground mt-1">2</span>
                  <span className="text-xs text-muted-foreground">Days</span>
                </div>
                <div className="flex flex-col items-center flex-1">
                  <span className="text-xs text-muted-foreground font-medium">PICKUP</span>
                  <span className="font-bold text-lg text-foreground mt-1">2</span>
                  <span className="text-xs text-muted-foreground">Days</span>
                </div>
                <div className="flex flex-col items-center flex-1">
                  <span className="text-xs text-muted-foreground font-medium">REVIEW</span>
                  <span className="font-bold text-lg text-foreground mt-1">26</span>
                  <span className="text-xs text-muted-foreground">Hours</span>
                </div>
                <div className="flex flex-col items-center flex-1">
                  <span className="text-xs text-muted-foreground font-medium">DEPLOY</span>
                  <span className="font-bold text-lg text-foreground mt-1">10</span>
                  <span className="text-xs text-muted-foreground">Hours</span>
                </div>
                <div className="flex flex-col items-center flex-1">
                  <span className="text-xs text-muted-foreground font-medium"> </span>
                  <span className="font-bold text-lg text-foreground mt-1"> </span>
                  <span className="text-xs text-muted-foreground"> </span>
                </div>
              </div>
              {/* Stats Buttons */}
              <div className="flex flex-row gap-2 justify-between w-full mt-2">
                {cycleStats.map((stat, idx) => (
                  <Button key={stat} variant="outline" size="sm" className="rounded-md px-4 py-2 w-[19%]">
                    {stat}
                  </Button>
                ))}
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
      {/* Team Members Table */}
      <div className="w-full flex">
        <div className="w-full md:w-[70%]">
          <Card>
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead className="font-bold text-black text-xs">TEAM MEMBERS</TableHead>
                  <TableHead className="font-bold text-black text-xs text-center">18 CARRYOVER </TableHead>
                  <TableHead className="font-bold text-black text-xs text-center">31 REVIEWS</TableHead>
                  <TableHead className="font-bold text-black text-xs text-center">137 DONE </TableHead>
                  <TableHead className="font-bold text-black text-xs text-center">50 ACTIVE DAYS</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {teamMembers.map((member) => (
                  <TableRow key={member.name}>
                    <TableCell className="flex items-center gap-2 py-3">
                      <Avatar src={member.avatar} alt={member.name} initials={member.name.split(' ').map(n=>n[0]).join('')} />
                      <span className="font-medium">{member.name}</span>
                    </TableCell>
                    <TableCell className="text-center align-middle">{member.carryover}</TableCell>
                    <TableCell className="text-center align-middle">
                      <span className="inline-flex items-center justify-center w-8 h-8 rounded-full bg-muted text-foreground font-semibold">{member.reviews}</span>
                    </TableCell>
                    <TableCell className="text-center align-middle">
                      <span className="inline-flex items-center justify-center w-8 h-8 rounded-full bg-muted text-foreground font-semibold">{member.done}</span>
                    </TableCell>
                    <TableCell className="text-center align-middle">{member.active}</TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </Card>
        </div>
        {/* Graphs Column */}
        <div className="hidden md:flex flex-col gap-6 w-[30%] pl-6">
          {/* Review Depth Card */}
          <Card>
            <CardHeader className="pb-2 flex-row items-center justify-between">
              <div>
                <CardTitle className="text-base font-semibold">REVIEW DEPTH</CardTitle>
              </div>
              {/* Optionally add an icon here */}
            </CardHeader>
            <CardContent>
              <div className="flex items-center gap-2 mb-2">
                <span className="text-2xl font-bold text-foreground">68</span>
                <span className="text-muted-foreground">Reviews</span>
                <span className="ml-2 text-xs text-muted-foreground">2 Avg Comments per review</span>
              </div>
              <div className="h-32 w-full">
                <ResponsiveContainer width="100%" height="100%">
                  <BarChart data={reviewDepthData}>
                    <CartesianGrid strokeDasharray="3 3" vertical={false} />
                    <XAxis dataKey="day" tick={{ fontSize: 10 }} axisLine={false} tickLine={false} />
                    <YAxis hide />
                    <Tooltip />
                    <Bar dataKey="reviews" fill="#3b82f6" radius={[4, 4, 0, 0]} />
                  </BarChart>
                </ResponsiveContainer>
              </div>
            </CardContent>
          </Card>
          {/* Deployment Frequency Card */}
          <Card>
            <CardHeader className="pb-2 flex-row items-center justify-between">
              <div>
                <CardTitle className="text-base font-semibold">DEPLOYMENT FREQUENCY</CardTitle>
              </div>
            </CardHeader>
            <CardContent>
              <div className="flex items-center gap-2 mb-2">
                <span className="text-2xl font-bold text-foreground">41</span>
                <span className="text-muted-foreground">Releases</span>
                <span className="ml-2 text-xs text-muted-foreground">3.1 Avg Releases / day</span>
              </div>
              <div className="h-32 w-full">
                <ResponsiveContainer width="100%" height="100%">
                  <BarChart data={deploymentData}>
                    <CartesianGrid strokeDasharray="3 3" vertical={false} />
                    <XAxis dataKey="day" tick={{ fontSize: 10 }} axisLine={false} tickLine={false} />
                    <YAxis hide />
                    <Tooltip />
                    <Bar dataKey="releases" fill="#3b82f6" radius={[4, 4, 0, 0]} />
                  </BarChart>
                </ResponsiveContainer>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
} 