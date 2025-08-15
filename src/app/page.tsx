import Link from 'next/link';
import { GraduationCap, IdCard, Earth, UsersRound, DollarSign, ClipboardList, HandHeart } from 'lucide-react';

export default function HomePage() {
  return (
    <div className="relative overflow-hidden">
      <section className="bg-gradient-to-b from-primary-dark to-primary-light text-white py-24 px-4 sm:px-6 lg:px-8">
        <div className="max-w-4xl mx-auto text-center">
          <h1 className="text-4xl sm:text-5xl font-extrabold mb-4">
            Plan your journey abroad with confidence
          </h1>
          <p className="text-lg sm:text-xl mb-8">
            Explore passports, visas, citizenship pathways, asylum options and country profiles – all in one place.
          </p>
          <div className="flex justify-center">
         
          </div>
        </div>
      </section>
      <section className="py-20 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          <h2 className="text-3xl font-bold mb-8 text-center">What you can explore</h2>
          <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
            <FeatureCard
              icon={<IdCard className="h-8 w-8 text-primary-dark" />} 
              title="Getting Started"
              description="Learn how to apply for passports, what documents you need and how long it will take."
              href="/getting-started"
            />
            <FeatureCard
              icon={<ClipboardList className="h-8 w-8 text-primary-dark" />} 
              title="Visas"
              description="Explore visa types, costs, requirements and timelines for every destination."
              href="/visas"
            />
            <FeatureCard
              icon={<UsersRound className="h-8 w-8 text-primary-dark" />} 
              title="Citizenship"
              description="Discover citizenship pathways for family heritage, marriage and more."
              href="/citizenship"
            />
            <FeatureCard
              icon={<Earth className="h-8 w-8 text-primary-dark" />} 
              title="Asylum"
              description="See which countries offer asylum, what groups are protected and how to apply."
              href="/asylum"
            />
            <FeatureCard
              icon={<GraduationCap className="h-8 w-8 text-primary-dark" />} 
              title="Country Profiles"
              description="Compare cost of living, job markets, property prices and quality of life around the world."
              href="/country-profiles"
            />
            <FeatureCard
              icon={<HandHeart className="h-8 w-8 text-primary-dark" />} 
              title="Donate & Apply"
              description="Support those who can’t afford to leave or apply for assistance yourself."
              href="/donate"
            />
          </div>
        </div>
      </section>
    </div>
  );
}

interface FeatureCardProps {
  icon: React.ReactNode;
  title: string;
  description: string;
  href: string;
}

function FeatureCard({ icon, title, description, href }: FeatureCardProps) {
  return (
    <Link
      href={href}
      className="flex flex-col items-start p-6 bg-white border border-gray-200 rounded-lg shadow-sm hover:shadow-md transition-shadow"
    >
      <div className="mb-4">
        {icon}
      </div>
      <h3 className="text-xl font-semibold mb-2 text-primary-dark">{title}</h3>
      <p className="text-gray-600 mb-4 flex-grow">{description}</p>
      <span className="text-sm text-primary-dark font-medium hover:underline">Learn more →</span>
    </Link>
  );
}