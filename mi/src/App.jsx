import { useState } from 'react';
import { Routes, Route, Link } from 'react-router-dom';

// 1. Counter Page 컴포넌트 (+1 증가 기능)
function CounterPage() {
  const [count, setCount] = useState(0);

  return (
    <div className="flex flex-col items-center justify-center min-h-screen gap-4">
      <h1 className="text-3xl font-bold">Counter Page</h1>
      <p className="text-2xl">현재 카운트: {count}</p>
      <button
        onClick={() => setCount(count + 1)}
        className="px-4 py-2 text-white bg-blue-500 rounded hover:bg-blue-600 cursor-pointer"
      >
        +1 증가
      </button>
    </div>
  );
}

// 2. 404 Page 컴포넌트 (Tailwind 스타일 적용)
function NotFoundPage() {
  return (
    <div className="flex flex-col items-center justify-center min-h-screen bg-gray-100 text-center px-4">
      <h1 className="text-7xl font-extrabold text-red-500">404</h1>
      <p className="mt-4 text-2xl font-semibold text-gray-800">
        페이지를 찾을 수 없습니다.
      </p>
      <p className="mt-2 text-gray-500">
        요청하신 주소가 올바르지 않거나 존재하지 않는 페이지입니다.
      </p>
      <Link
        to="/counter"
        className="mt-6 px-6 py-3 bg-gray-900 text-white font-medium rounded-lg hover:bg-gray-700 transition"
      >
        카운터 페이지로 이동
      </Link>
    </div>
  );
}

// 3. 메인 App 컴포넌트 (라우팅 처리)
function App() {
  return (
    <Routes>
      <Route path="/counter" element={<CounterPage />} />
      <Route path="*" element={<NotFoundPage />} />
    </Routes>
  );
}

export default App;
