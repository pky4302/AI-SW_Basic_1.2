import { Link } from 'react-router-dom'

function NotFoundPage() {
  return (
    <div>
      <h1>404 - 페이지를 찾을 수 없습니다.</h1>
      <p>요청한 주소가 존재하지 않습니다.</p>
      <Link to="/">학습 기록 목록으로 돌아가기</Link>
    </div>
  )
}

export default NotFoundPage