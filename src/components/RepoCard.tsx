import type { GithubRepo } from "../types/github";

type Props = {
  repo: GithubRepo;
};

const RepoCard = ({ repo }: Props) => {
  return (
    <a
      href={repo.html_url}
      target="_blank"
      rel="noopener noreferrer"
      className="block border rounded-md p-4 hover:bg-gray-50"
    >
      <h3 className="font-semibold text-lg">
        {repo.name}
      </h3>

      {repo.description && (
        <p className="text-sm text-gray-600 mt-1">
          {repo.description}
        </p>
      )}

      <div className="flex gap-4 text-sm text-gray-500 mt-2">
        {repo.language && <span>{repo.language}</span>}
        <span>⭐ {repo.stargazers_count}</span>
      </div>
    </a>
  );
};

export default RepoCard;
