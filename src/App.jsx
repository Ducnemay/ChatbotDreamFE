import { Routes, Route, Navigate } from 'react-router-dom';  // 👈 Không import BrowserRouter
import DreamOracle from './pages/DreamOracle';


function App() {
  return (
  
    <Routes>
    
   
        <Route path="dream" element={<DreamOracle />} />
      
     
      <Route path="*" element={<NotFound />} />
    </Routes>
  );
}

function NotFound() {
  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-100">
      <div className="text-center">
        <h1 className="text-4xl font-bold text-gray-800 mb-4">404</h1>
        <p className="text-gray-600 mb-4">Trang không tồn tại</p>
        <a href="/dream" className="text-blue-500 hover:text-blue-700">
          Quay về trang chính
        </a>
      </div>
    </div>
  );
}

export default App;