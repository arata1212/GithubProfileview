import type { GithubUser, GithubRepo } from "../types/github";

const BASE_URL = "https://api.github.com";

export const fetchGithubUser = async (
  username: string
): Promise<GithubUser> => {
  const res = await fetch(`${BASE_URL}/users/${username}`);

  if (!res.ok) {
    throw new Error("ユーザーが見つかりません");
  }

  return res.json();
};

export const fetchGithubRepos = async (
  username: string
): Promise<GithubRepo[]> => {
  const res = await fetch(`${BASE_URL}/users/${username}/repos`);

  if (!res.ok) {
    throw new Error("リポジトリの取得に失敗しました");
  }

  return res.json();
};




