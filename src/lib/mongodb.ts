import { MongoClient } from "mongodb";

const uri = process.env.MONGODB_URI;
if (!uri) {
  throw new Error("MONGODB_URI 환경 변수가 설정되지 않았습니다 (.env.local 확인).");
}

// 개발 모드의 핫 리로드나 서버리스 재호출 때마다 새 연결을 만들지 않도록 전역에 캐시한다.
const globalForMongo = globalThis as typeof globalThis & {
  _mongoClientPromise?: Promise<MongoClient>;
};

const clientPromise =
  globalForMongo._mongoClientPromise ??
  (globalForMongo._mongoClientPromise = new MongoClient(uri).connect());

export async function getClicksCollection() {
  const client = await clientPromise;
  return client.db("linknamu").collection<{ _id: string; count: number }>("clicks");
}
