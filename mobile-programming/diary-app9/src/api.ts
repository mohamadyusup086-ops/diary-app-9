export type Diary = {
  id: number;
  title: string;
  diary_date: string;
  body: string;
  mood: string;
  created_at?: string;
  liked?: boolean;
};

const API_URL = process.env.EXPO_PUBLIC_API_URL;

function baseUrl() {
  if (!API_URL) {
    throw new Error("EXPO_PUBLIC_API_URL belum diatur");
  }
  return API_URL;
}

// MySQL mengirim BOOLEAN sebagai 0/1, ubah jadi true/false
function normalize(row: any): Diary {
  return { ...row, liked: Boolean(row.liked) };
}

export async function getDiaries(): Promise<Diary[]> {
  const response = await fetch(`${baseUrl()}/api/diaries`);
  if (!response.ok) {
    throw new Error("Gagal mengambil data");
  }
  const rows = await response.json();
  return rows.map(normalize);
}

export async function createDiary(data: Omit<Diary, "id">): Promise<Diary> {
  const response = await fetch(`${baseUrl()}/api/diaries`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(data),
  });
  if (!response.ok) {
    throw new Error("Gagal menambah diary");
  }
  return normalize(await response.json());
}

export async function updateDiary(
  id: number,
  data: Omit<Diary, "id">
): Promise<Diary> {
  const response = await fetch(`${baseUrl()}/api/diaries/${id}`, {
    method: "PUT",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(data),
  });
  if (!response.ok) {
    throw new Error("Gagal mengubah diary");
  }
  return normalize(await response.json());
}

export async function setLiked(id: number, liked: boolean): Promise<Diary> {
  const response = await fetch(`${baseUrl()}/api/diaries/${id}/liked`, {
    method: "PUT",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ liked }),
  });
  if (!response.ok) {
    throw new Error("Gagal mengubah favorit");
  }
  return normalize(await response.json());
}

export async function deleteDiary(id: number) {
  const response = await fetch(`${baseUrl()}/api/diaries/${id}`, {
    method: "DELETE",
  });
  if (!response.ok) {
    throw new Error("Gagal menghapus diary");
  }
}