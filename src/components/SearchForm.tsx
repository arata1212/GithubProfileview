import { useState } from "react";


type Props = {
  onSearch: (username: string) => void;
  isLoading: boolean;
};

const SearchForm = ({ onSearch, isLoading }: Props) => {
  const [username, setUsername] = useState("");

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!username.trim()) return;
    onSearch(username);
  };

  return (
    <form
      onSubmit={handleSubmit}
      className="flex gap-2 w-full max-w-md"
    >
      <input
        type="text"
        placeholder="GitHub ユーザー名"
        value={username}
        onChange={(e) => setUsername(e.target.value)}
        className="flex-1 px-4 py-2 border rounded-md focus:outline-none focus:ring"
      />

      <button
        type="submit"
        disabled={isLoading}
        className="px-4 py-2 bg-black text-white rounded-md disabled:opacity-50"
      >
        検索
      </button>
    </form>
  );
};

export default SearchForm;
