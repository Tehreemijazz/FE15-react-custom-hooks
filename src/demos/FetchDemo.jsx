import { useState } from "react";
import Card from "./Card";
import { useFetch } from "../hooks";

const BASE = "https://jsonplaceholder.typicode.com/users";

export default function FetchDemo() {
  const [id, setId] = useState(1);
  const [broken, setBroken] = useState(false);
  const url = broken ? `${BASE}/9999` : `${BASE}/${id}`; // 9999 returns 404
  const { data, loading, error, refetch } = useFetch(url);

  return (
    <Card title="User profile loader" hook="useFetch">
      <div className="row">
        <button onClick={() => { setBroken(false); setId((i) => (i % 10) + 1); }}>Next user</button>
        <button className="ghost" onClick={() => setBroken(true)}>Trigger error</button>
        <button className="ghost" onClick={refetch}>Refetch</button>
      </div>
      {loading && <p className="muted">Loading…</p>}
      {error && <p className="error" role="alert">{error.message}</p>}
      {data && !loading && (
        <p><b>{data.name}</b><br />{data.email}<br />{data.company?.name}</p>
      )}
    </Card>
  );
}
