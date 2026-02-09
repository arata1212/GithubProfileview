import { useState } from "react";
import { fetchGithubUser, fetchGithubRepos } from "./api/github";
import SearchForm from "./components/SearchForm";
import type { GithubUser } from "./types/github";
import type { GithubRepo } from "./types/github";
import RepoList from "./components/RepoList";


function App() {
  const [user, setUser] = useState<GithubUser | null>(null);
  const [loading, setLoading] = useState(false);
  const [repos, setRepos] = useState<GithubRepo[]>([]);
  const [error, setError] = useState<string | null>(null);



  // 🔽 SearchForm から username を受け取る
    const handleSearch = async (username: string) => {
    try {
    const userData = await fetchGithubUser(username);
    const repoData = await fetchGithubRepos(username);

    setUser(userData);
    setRepos(repoData);
  } catch (err) {
    setError("データの取得に失敗しました");
    setUser(null);
    setRepos([]);
  } finally {
    setLoading(false);
  }
};

  return (
    <div style={{ padding: 20 }}>
      <h1>GitHub API 接続テスト</h1>

      {/* 🔽 input / button は SearchForm に任せる */}
      <SearchForm onSearch={handleSearch} isLoading={loading} />

      {user && (
        <div>
          <img src={user.avatar_url} width={100} />
          <p>ユーザー名：{user.login}</p>
          <RepoList repos={repos} />
        </div>
      )}
      {error && (
        <p className="mt-4 text-red-500">
          {error}
        </p>
      )}
    </div>
  );
}

export default App;
