import type { GithubRepo } from "../types/github";
import RepoCard from "./RepoCard";

type Props = {
  repos: GithubRepo[];
};

const RepoList = ({ repos }: Props) => {
  if (repos.length === 0) return null;

  return (
    <div className="mt-8 w-full max-w-3xl">
      <h2 className="text-xl font-bold mb-4">
        Repositories
      </h2>

      <div className="grid gap-4 sm:grid-cols-2">
        {repos.map((repo) => (
          <RepoCard key={repo.id} repo={repo} />
        ))}
      </div>
    </div>
  );
};

export default RepoList;
