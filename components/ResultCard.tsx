interface ResultCardProps {
  title: string;
  description: string;
  url?: string;
}

export default function ResultCard({ title, description, url }: ResultCardProps) {
  return (
    <div className="bg-white shadow-sm border border-gray-200 rounded-lg p-4 flex flex-col gap-2 hover:shadow-md transition-shadow">
      <h3 className="text-lg font-semibold text-primary-dark">{title}</h3>
      <p className="text-sm text-gray-600 line-clamp-4">{description}</p>
      {url && (
        <a
          href={url}
          target="_blank"
          rel="noopener noreferrer"
          className="mt-auto text-primary-dark hover:underline text-sm"
        >
          Learn more
        </a>
      )}
    </div>
  );
}