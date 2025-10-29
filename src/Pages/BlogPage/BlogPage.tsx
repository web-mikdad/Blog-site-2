import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader } from "@/components/ui/card";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { ChevronRight } from "lucide-react";
import { Link } from "react-router";

const data = [
  {
    id: 1,
    name: "মাদ্রাসার পরিচিতি",
    image: "/image.png", 
    paragraph:" প্রশাসনিক ইউনিট সুযোগ্য মুতাওয়াল্লী ও গভর্নিংবডির তত্তাবধানে একজন ভারপ্রাপ্ত অধ্যক্ষের অধীন মাদ্রাসাটি ইসলাম শিক্ষায় অবদান রাখছে। "

  },
    {
    id: 2,
    name: "মাদ্রাসার ইতিহাস",
    image: "/image.png", // ✅ use absolute path from /public
    paragraph:"বাংলাদেশ মাদ্রাসা ছাত্রকল্যাণ পরিষদের উপদেষ্টা অধ্যক্ষ মাওলানা যাইনুল আবেদীনের সভাপতিত্বে এ সেমিনারে প্রধান আলোচক ছিলেন ইসলামি আরবি বিশ্ববিদ্যালয়ের ভাইস চ্যান্সেলর অধ্যাপক ড. মো. শামসুল আলম।  এতে মূল প্রবন্ধ উপস্থাপন করেন বাংলাদেশ মাদ্রাসা শিক্ষা বোর্ডের কারিকুলাম বিশেষজ্ঞ ড. মোহাম্মদ হেদায়েত উল্লাহ।"
  },
  {
    id: 3,
    name: "মাদ্রাসার ব্যাবস্থাপনা",
    image: "/image.png", 
    paragraph:"প্রশাসনিক ইউনিট সুযোগ্য মুতাওয়াল্লী ও গভর্নিংবডির তত্তাবধানে একজন ভারপ্রাপ্ত অধ্যক্ষের অধীন মাদ্রাসাটি ইসলাম শিক্ষায় অবদান রাখছে।"
  },{
    id: 4,
    name: "মাদ্রাসার পরিচিতি",
    image: "/image.png", 
    paragraph:" প্রশাসনিক ইউনিট সুযোগ্য মুতাওয়াল্লী ও গভর্নিংবডির তত্তাবধানে একজন ভারপ্রাপ্ত অধ্যক্ষের অধীন মাদ্রাসাটি ইসলাম শিক্ষায় অবদান রাখছে। "

  },
    {
    id: 5,
    name: "মাদ্রাসার ইতিহাস",
    image: "/image.png", // ✅ use absolute path from /public
    paragraph:"বাংলাদেশ মাদ্রাসা ছাত্রকল্যাণ পরিষদের উপদেষ্টা অধ্যক্ষ মাওলানা যাইনুল আবেদীনের সভাপতিত্বে এ সেমিনারে প্রধান আলোচক ছিলেন ইসলামি আরবি বিশ্ববিদ্যালয়ের ভাইস চ্যান্সেলর অধ্যাপক ড. মো. শামসুল আলম।  এতে মূল প্রবন্ধ উপস্থাপন করেন বাংলাদেশ মাদ্রাসা শিক্ষা বোর্ডের কারিকুলাম বিশেষজ্ঞ ড. মোহাম্মদ হেদায়েত উল্লাহ।"
  },
  {
    id: 6,
    name: "মাদ্রাসার ব্যাবস্থাপনা",
    image: "/image.png", 
    paragraph:"প্রশাসনিক ইউনিট সুযোগ্য মুতাওয়াল্লী ও গভর্নিংবডির তত্তাবধানে একজন ভারপ্রাপ্ত অধ্যক্ষের অধীন মাদ্রাসাটি ইসলাম শিক্ষায় অবদান রাখছে।"
  },
  {
    id: 7,
    name: "মাদ্রাসার পরিচিতি",
    image: "/book.jpg", 
    paragraph:"বাংলাদেশ মাদ্রাসা ছাত্রকল্যাণ পরিষদের উপদেষ্টা অধ্যক্ষ মাওলানা যাইনুল আবেদীনের সভাপতিত্বে এ সেমিনারে প্রধান আলোচক ছিলেন ইসলামি আরবি বিশ্ববিদ্যালয়ের ভাইস চ্যান্সেলর অধ্যাপক ড. মো. শামসুল আলম।  এতে মূল প্রবন্ধ উপস্থাপন করেন বাংলাদেশ মাদ্রাসা শিক্ষা বোর্ডের কারিকুলাম বিশেষজ্ঞ ড. মোহাম্মদ হেদায়েত উল্লাহ।"
  },
  {
    id: 8,
    name: "মাদ্রাসার ইতিহাস",
    image: "/book.jpg", 
    paragraph:"প্রশাসনিক ইউনিট সুযোগ্য মুতাওয়াল্লী ও গভর্নিংবডির তত্তাবধানে একজন ভারপ্রাপ্ত অধ্যক্ষের অধীন মাদ্রাসাটি ইসলাম শিক্ষায় অবদান রাখছে।"
  },
   {
    id: 9,
    name: "মাদ্রাসার ব্যাবস্থাপনা",
    image: "/book.jpg", 
    paragraph:"বাংলাদেশ মাদ্রাসা ছাত্রকল্যাণ পরিষদের উপদেষ্টা অধ্যক্ষ মাওলানা যাইনুল আবেদীনের সভাপতিত্বে এ সেমিনারে প্রধান আলোচক ছিলেন ইসলামি আরবি বিশ্ববিদ্যালয়ের ভাইস চ্যান্সেলর অধ্যাপক ড. মো. শামসুল আলম।  এতে মূল প্রবন্ধ উপস্থাপন করেন বাংলাদেশ মাদ্রাসা শিক্ষা বোর্ডের কারিকুলাম বিশেষজ্ঞ ড. মোহাম্মদ হেদায়েত উল্লাহ। "
  } ,
  {
    id: 10,
    name: "মাদ্রাসার পরিচিতি",
    image: "/book.jpg", 
    paragraph:"বাংলাদেশ মাদ্রাসা ছাত্রকল্যাণ পরিষদের উপদেষ্টা অধ্যক্ষ মাওলানা যাইনুল আবেদীনের সভাপতিত্বে এ সেমিনারে প্রধান আলোচক ছিলেন ইসলামি আরবি বিশ্ববিদ্যালয়ের ভাইস চ্যান্সেলর অধ্যাপক ড. মো. শামসুল আলম।  এতে মূল প্রবন্ধ উপস্থাপন করেন বাংলাদেশ মাদ্রাসা শিক্ষা বোর্ডের কারিকুলাম বিশেষজ্ঞ ড. মোহাম্মদ হেদায়েত উল্লাহ।"
  },
  {
    id: 11,
    name: "মাদ্রাসার ইতিহাস",
    image: "/book.jpg", 
    paragraph:"প্রশাসনিক ইউনিট সুযোগ্য মুতাওয়াল্লী ও গভর্নিংবডির তত্তাবধানে একজন ভারপ্রাপ্ত অধ্যক্ষের অধীন মাদ্রাসাটি ইসলাম শিক্ষায় অবদান রাখছে।"
  },
   {
    id: 12,
    name: "মাদ্রাসার ব্যাবস্থাপনা",
    image: "/book.jpg", 
    paragraph:"বাংলাদেশ মাদ্রাসা ছাত্রকল্যাণ পরিষদের উপদেষ্টা অধ্যক্ষ মাওলানা যাইনুল আবেদীনের সভাপতিত্বে এ সেমিনারে প্রধান আলোচক ছিলেন ইসলামি আরবি বিশ্ববিদ্যালয়ের ভাইস চ্যান্সেলর অধ্যাপক ড. মো. শামসুল আলম।  এতে মূল প্রবন্ধ উপস্থাপন করেন বাংলাদেশ মাদ্রাসা শিক্ষা বোর্ডের কারিকুলাম বিশেষজ্ঞ ড. মোহাম্মদ হেদায়েত উল্লাহ। "
  }
];

const BlogPage = () => {
  return (
    <div className="max-w-(--breakpoint-xl) mx-auto py-16 px-6 xl:px-0">
      <div className="flex items-end justify-between">
        <h2 className="text-3xl font-bold tracking-tight">Posts</h2>
        <Select defaultValue="recommended">
          <SelectTrigger className="w-[180px]">
            <SelectValue />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="recommended">Recommended</SelectItem>
            <SelectItem value="latest">Latest</SelectItem>
            <SelectItem value="popular">Popular</SelectItem>
          </SelectContent>
        </Select>
      </div>

      <div className="mt-4 grid sm:grid-cols-2 lg:grid-cols-3 gap-10">
        {data.map((item) => (
          <Card key={item.id} className="shadow-none overflow-hidden rounded-md py-0">
            <CardHeader className="p-0">
              <img
                className="w-full aspect-video rounded-t-md"
                src={item.image}
                alt={item.name}
              />
            </CardHeader>
            <CardContent className="pb-6">
              <div className="flex items-center gap-2">
                <Badge className="bg-primary/5 text-primary hover:bg-primary/5 shadow-none">
                  প্রযুক্তি সমূহ
                </Badge>
                <span className="font-medium text-xs text-muted-foreground">
                  ১২ ফেব্রুয়ারি ২০২৪
                </span>
              </div>

              <h3 className="mt-4 text-[1.35rem] font-semibold tracking-tight">
              {item.name}
              </h3>
              <p className="mt-2 text-muted-foreground">
               {item. paragraph}
              </p>
              <Link to="/bsubpage"><Button size="sm" className="mt-6 shadow-none">
                আরো জানুন <ChevronRight />
              </Button></Link>
              
            </CardContent>
          </Card>
        ))}
      </div>
    </div>
  );
};

export default BlogPage;
